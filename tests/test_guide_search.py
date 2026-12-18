import json
import os
from pathlib import Path
import shutil
import subprocess
import unittest

os.environ['ENABLE_RATE_UPDATER'] = '0'
import app
from site_presentation import Document, passage_links

ROOT = Path(app.BASE_DIR)


class GuideSearchTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = app.app.test_client()
        cls.posts = cls.client.get('/api/blog?passages=1').get_json()['posts']

    def test_every_passage_has_one_destination_in_the_public_article(self):
        expected = {'/blog/' + f.stem for f in (ROOT / 'blog_posts').glob('*.html')
                    if f.name != 'index.html'}
        self.assertEqual(expected, {p['url'] for p in self.posts})
        for post in self.posts:
            with self.subTest(url=post['url']):
                self.assertTrue(post['passages'])
                with self.client.get(post['url']) as response:
                    self.assertEqual(response.status_code, 200)
                    doc = Document(response.get_data(as_text=True))
                ids = [n.attrs['id'] for n in doc.elements if 'id' in n.attrs]
                for passage in post['passages']:
                    self.assertEqual(ids.count(passage['id']), 1)
                    self.assertNotIn('NMLS', passage['text'])

    def test_small_feed_unchanged_and_apostrophes_intact(self):
        small = self.client.get('/api/blog').get_json()['posts']
        self.assertEqual(small, [{k:v for k,v in p.items() if k != 'passages'} for p in self.posts])
        self.assertEqual(app._meta_content("""<meta content="You'll see" name="description">""",
                                           'description'), "You'll see")

    def test_fragments_are_stable_and_preserve_original_ids(self):
        html = '<h2>Test</h2><p>One &amp; two</p><p>One &amp; two</p><p id="keep">More text</p>'
        first = passage_links(html)[1]
        second = passage_links('<p>Inserted later</p>' + html)[1]
        self.assertEqual(first, second[1:])
        self.assertNotEqual(first[0]['id'],first[1]['id'])
        self.assertEqual(first[0]['text'], 'One & two')
        self.assertEqual(first[2]['id'], 'keep')

    @unittest.skipUnless(shutil.which('node'), 'Node needed for browser search')
    def test_search_real_feed(self):
        subprocess.run(['node', '--experimental-strip-types', 'site/tests/guide-search.mjs'],
                       input=json.dumps(self.posts), text=True, cwd=ROOT, check=True)
