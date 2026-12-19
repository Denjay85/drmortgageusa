import json
import os
import unittest
from html.parser import HTMLParser
from pathlib import Path
from unittest.mock import patch

os.environ['ENABLE_RATE_UPDATER'] = '0'

import app as production_app
from scripts.generate_service_pages import PAGES, RELATED_GUIDES, render_page, page_json, faq_json


class Elements(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.tags = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))


class ServiceFormTests(unittest.TestCase):
    def setUp(self):
        self.client = production_app.app.test_client()
        self.payload = {
            'firstName': 'Local Test', 'email': 'local@example.test',
            'source': 'service-page-va-loans-orlando', 'segment': 'veteran',
            'emailConsent': 'on',
        }

    def test_generated_pages_have_accessible_independent_post_forms(self):
        for page in PAGES:
            with self.subTest(page=page['slug']):
                path = Path(production_app.BASE_DIR) / (page['slug'] + '.html')
                html = path.read_text(encoding='utf-8')
                self.assertEqual(html, render_page(page))
                tags = Elements(html).tags
                forms = [attrs for tag, attrs in tags if tag == 'form']
                self.assertEqual(len(forms), 1)
                self.assertEqual(forms[0]['method'], 'post')
                self.assertEqual(forms[0]['action'], '/request-review')
                self.assertEqual(forms[0]['data-lead-handler'], 'standalone')
                self.assertGreaterEqual(sum(tag == 'label' for tag, _ in tags), 7)
                checkboxes = {attrs['name']: attrs for tag, attrs in tags
                              if tag == 'input' and attrs.get('type') == 'checkbox'}
                self.assertIn('required', checkboxes['emailConsent'])
                for name in ('callConsent', 'smsConsent'):
                    self.assertNotIn('required', checkboxes[name])
                    self.assertNotIn('checked', checkboxes[name])
                self.assertIn('/assets/lead-forms.js?v=20261008-2', html)
                self.assertIn('/assets/lead-context.js?v=20261008-1', html)
                self.assertIn('href="#request-review"', html)
                self.assertIn('href="/privacy"', html)
                self.assertNotIn('href="#request-review" data-track="apply"', html)

    def test_native_post_redirect_has_no_contact_details_and_no_external_calls_in_preview(self):
        with patch.object(production_app, 'PREVIEW_MODE', True), \
             patch.object(production_app, 'get_db_connection') as database, \
             patch.object(production_app, 'forward_to_zapier') as zapier, \
             patch.object(production_app, 'track_meta_server_event') as meta:
            response = self.client.post('/request-review', data=self.payload)
            self.assertEqual(response.status_code, 303)
            self.assertEqual(response.headers['Location'], '/request-received?preview=1')
            self.assertEqual(response.headers['Cache-Control'], 'no-store')
            page = self.client.get(response.headers['Location'])
            self.assertIn('No lead was saved or sent', page.get_data(as_text=True))
            self.assertNotIn('local@example.test', page.get_data(as_text=True))
            database.assert_not_called()
            zapier.assert_not_called()
            meta.assert_not_called()

    def test_va_redesign_shares_content_and_preserves_native_form_contract(self):
        page = next(page for page in PAGES if page['slug'] == 'va-loans-orlando')
        content = json.loads((Path(production_app.BASE_DIR) /
                             'site/app/va-loans-orlando/content.json').read_text())
        self.assertEqual(content, json.loads(json.dumps({
            'page': page, 'schema': json.loads(page_json(page)),
            'faqSchema': json.loads(faq_json(page)),
        })))
        with self.client.get('/va-loans-orlando') as response:
            self.assertEqual(response.status_code, 200)
            html = response.get_data(as_text=True)
        self.assertIn('class="site-header"', html)
        self.assertIn('class="site-footer"', html)
        self.assertIn('form-card va-review-card', html)
        self.assertNotIn('assets/lead-forms.js', html)
        tags = Elements(html).tags
        forms = [attrs for tag, attrs in tags if tag == 'form']
        self.assertEqual(len(forms), 1)
        self.assertEqual(forms[0]['action'], '/request-review')
        self.assertEqual(forms[0]['method'], 'post')
        self.assertNotIn('data-lead-form', forms[0])  # React owns this submission.
        fields = {attrs['name']: attrs for tag, attrs in tags
                  if tag in ('input', 'select') and 'name' in attrs}
        self.assertEqual(fields['source']['value'], self.payload['source'])
        self.assertEqual(fields['segment']['value'], 'veteran')
        for name in ('firstName', 'email', 'emailConsent'):
            self.assertIn('required', fields[name])
        for name in ('phone', 'timeline', 'callConsent', 'smsConsent'):
            self.assertNotIn('required', fields[name])
        for name in ('emailConsent', 'callConsent', 'smsConsent'):
            self.assertNotIn('checked', fields[name])
        self.assertIn('href="#request-review"', html)

    def test_va_keeps_legacy_fallback_if_frontend_export_is_missing(self):
        with patch.object(production_app, 'send_redesign_page', return_value=None):
            with self.client.get('/va-loans-orlando') as response:
                self.assertEqual(response.status_code, 200)
                self.assertIn('data-lead-handler="standalone"', response.get_data(as_text=True))

    def test_va_offer_review_matches_fallback_and_preserves_optional_intent(self):
        page = next(p for p in PAGES if p['slug'] == 'va-loans-orlando')
        with self.client.get('/va-loans-orlando') as response:
            rendered = response.get_data(as_text=True)
        for html in (render_page(page), rendered):
            self.assertIn('single-family home in Greater Orlando', html)
            self.assertIn('/blog/va-appraisal-repairs-florida-2026', html)
            self.assertNotIn('va-approved-condos', html)
            fields = [a for tag, a in Elements(html).tags
                      if tag == 'input' and a.get('name') == 'propertyType']
            self.assertEqual(len(fields), 1)
            self.assertEqual(fields[0]['type'], 'checkbox')
            self.assertEqual(fields[0]['value'], 'single-family')
            for flag in ('required', 'checked'):
                self.assertNotIn(flag, fields[0])

    def test_va_showing_link_reaches_four_questions_and_returns_to_review(self):
        page = next(p for p in PAGES if p['slug'] == 'va-loans-orlando')
        with self.client.get('/va-loans-orlando') as response:
            rendered = response.get_data(as_text=True)
        for version, html in [('fallback', render_page(page)), ('export', rendered)]:
            with self.subTest(version=version):
                target = 'id="va-showing-checklist"'
                self.assertEqual(html.count(target), 1)
                self.assertEqual(html.count('id="request-review"'), 1)
                card = html.split(target, 1)[1].split('</article>', 1)[0]
                self.assertIn('tabindex="-1"', card.split('>', 1)[0].lower())
                self.assertIn('Four questions to ask at the showing', card)
                self.assertEqual(card.count('<li>'), 4)
                self.assertIn('href="#request-review"', card.split('</ul>', 1)[1])

    def test_va_service_area_is_visible_in_both_versions_and_manifest(self):
        page = next(p for p in PAGES if p['slug'] == 'va-loans-orlando')
        with self.client.get('/va-loans-orlando') as response:
            rendered = response.get_data(as_text=True)
        with self.client.get('/llms.txt') as response:
            manifest = response.get_data(as_text=True)
        for html in (render_page(page), rendered):
            area = html.split('id="greater-orlando-va-service-area"', 1)[1].split('</section>', 1)[0]
            for name in ('Greater Orlando', 'Orlando', 'Lake Mary', 'Sanford', 'Winter Park',
                         'Oviedo', 'Altamonte Springs', 'Kissimmee', 'Lake Nona'):
                self.assertIn(name, area)
                self.assertIn(name, manifest)
            for link in ('https://taxestimator.ocpafl.org/Search.aspx',
                         'https://search.property-appraiser.org/TaxEstimator',
                         'https://taxestimator.scpafl.org/'):
                self.assertIn(f'href="{link}"', area)

    def test_related_guides_and_search_entry_review_links_resolve(self):
        for links in RELATED_GUIDES.values():
            for _, href in links:
                with self.subTest(href=href), self.client.get(href) as response:
                    self.assertEqual(response.status_code, 200)
        targets = {
            'florida-condo-questionnaire-mortgage-buyers': 'orlando-mortgage-broker',
            'va-approved-condos-florida-check-project': 'va-loans-orlando',
            'va-termite-inspection-requirements-florida-2026': 'va-loans-orlando',
            'va-appraisal-repairs-florida-2026': 'va-loans-orlando',
            'va-loan-seller-concessions-florida': 'va-loans-orlando',
            'how-seller-concessions-work-florida': 'first-time-homebuyer-orlando',
        }
        for article, service in targets.items():
            with self.client.get('/blog/' + article) as response:
                self.assertIn('href="/' + service + '#request-review"', response.get_data(as_text=True))
            with self.client.get('/' + service) as response:
                self.assertIn('id="request-review"', response.get_data(as_text=True))

    def test_service_requests_require_email_permission_on_both_paths(self):
        for endpoint in ('/api/quiz-submit', '/request-review'):
            for fields in ({'emailConsent': ''}, {'firstName': ''},
                           {'email': ''}, {'phone': '', 'smsConsent': 'on'}):
                with self.subTest(endpoint=endpoint, fields=fields), \
                     patch.object(production_app, 'get_db_connection') as database:
                    payload = {**self.payload, **fields}
                    response = self.client.post(endpoint, data=payload)
                    self.assertEqual(response.status_code, 400)
                    database.assert_not_called()

    def test_native_post_only_confirms_a_successful_saved_lead(self):
        with patch.object(production_app, 'quiz_submit', return_value=(
                {'success': True, 'lead_id': 123}, 200)):
            response = self.client.post('/request-review', data=self.payload)
        self.assertEqual(response.status_code, 303)
        self.assertEqual(response.headers['Location'], '/request-received')

        for result in ({'success': False}, {'success': True, 'lead_id': None}):
            with patch.object(production_app, 'quiz_submit', return_value=(result, 200)):
                response = self.client.post('/request-review', data=self.payload)
            self.assertEqual(response.status_code, 503)
            self.assertIn('could not confirm delivery', response.get_data(as_text=True))

    def test_errors_do_not_expose_backend_details_or_contact_data(self):
        with patch.object(production_app, 'quiz_submit', return_value=(
                {'success': False, 'error': 'private database password'}, 500)):
            response = self.client.post('/request-review', data=self.payload)
        self.assertEqual(response.status_code, 503)
        self.assertNotIn('private database', response.get_data(as_text=True))
        self.assertNotIn(self.payload['email'], response.get_data(as_text=True))
        self.assertIn('noindex', response.headers['X-Robots-Tag'])
        self.assertEqual(response.headers['Cache-Control'], 'no-store')

    def test_unknown_source_cannot_become_a_redirect_or_submit(self):
        with patch.object(production_app, 'quiz_submit') as submit:
            response = self.client.post('/request-review', data={
                **self.payload, 'source': 'https://example.test/redirect',
            })
        self.assertEqual(response.status_code, 400)
        self.assertNotIn('example.test/redirect', response.get_data(as_text=True))
        submit.assert_not_called()

    def test_confirmation_and_method_errors_are_not_indexable_or_cached(self):
        for path, status in (('/request-review', 405), ('/request-received', 200)):
            response = self.client.get(path)
            self.assertEqual(response.status_code, status)
            self.assertIn('noindex', response.headers['X-Robots-Tag'])
            self.assertEqual(response.headers['Cache-Control'], 'no-store')
            self.assertNotIn('site-tracking.js', response.get_data(as_text=True))


if __name__ == '__main__':
    unittest.main()
