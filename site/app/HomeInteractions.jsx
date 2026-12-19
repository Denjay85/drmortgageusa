"use client";
import { useEffect } from "react";
import { submitLead } from "./lead-client";
export default function HomeInteractions() {
  useEffect(() => {
    const controller = new AbortController();
    const $ = (id) => document.getElementById(id),
      money = (n) =>
        n.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        });
    const types = [
      "Conventional 30-year",
      "VA 30-year",
      "FHA 30-year",
      "Conventional 15-year",
      "Jumbo 30-year",
    ];
    const asof = $("asof"),
      indices = $("indices");
    asof.textContent = "Checking national averages…";
    let loading = false;
    async function refreshMarket() {
      if (loading || document.hidden) return;
      loading = true;
      try {
        const response = await fetch("/api/rates", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Market data unavailable");
        const data = await response.json();
        if (
          !data.verified || data.status !== "verified" || !data.asOf ||
          !types.every((name) => /^\d{1,2}\.\d{2}%$/.test(data.rates?.[name]))
        ) throw new Error("Incomplete market data");
        if (controller.signal.aborted) return;

        const rows = types.map((name) => {
          const row = document.createElement("div");
          row.className = "indice";
          const label = document.createElement("span");
          label.textContent = name;
          const rate = document.createElement("strong");
          rate.textContent = data.rates[name];
          const move = document.createElement("small");
          const bp = data.changesBps?.[name];
          if (Number.isInteger(bp)) {
            move.className = "trend" + Math.sign(bp);
            move.textContent = bp === 0
              ? "Unchanged"
              : (bp > 0 ? "+" : "−") + Math.abs(bp) + (Math.abs(bp) === 1 ? " bp" : " bps");
          } else {
            move.textContent = "N/A";
          }
          row.append(label, rate, move);
          return row;
        });
        indices.replaceChildren(...rows);
        asof.textContent = "As of " + data.asOf;
      } catch {
        if (!controller.signal.aborted) {
          indices.replaceChildren();
          asof.textContent = "Averages unavailable. See Mortgage News Daily below.";
        }
      } finally {
        loading = false;
      }
    }
    refreshMarket();
    const timer = setInterval(refreshMarket, 15 * 60 * 1000);
    document.addEventListener("visibilitychange", refreshMarket, { signal: controller.signal });
    document
      .querySelectorAll(".close")
      .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
    $("alertLoan").innerHTML = types
      .map((x) => "<option>" + x + "</option>")
      .join("");
    function alertBox(i) {
      $("alerts").querySelector("form").reset();
      $("alertLoan").selectedIndex = i;
      $("notice").textContent = "";
      $("alerts").showModal();
    }
    $("watch").onclick = () => alertBox(0);
    const form = $("alerts").querySelector("form"),
      notice = $("notice"),
      submit = form.querySelector("button");
    form.onsubmit = async (event) => {
      event.preventDefault();
      if (submit.disabled) return;
      const fields = new FormData(form);
      submit.disabled = true;
      $("watch").disabled = true;
      notice.textContent = "Sending…";
      try {
        const result = await submitLead({
          segment: "Mortgage rate watch",
          source: "redesign-rate-watch",
          threshold:
            fields.get("index") +
            " at " +
            fields.get("threshold") +
            "% or lower",
          email: fields.get("email"),
          emailConsent: fields.has("emailConsent"),
        });
        notice.textContent = result.preview
          ? "Test complete. Nothing sent."
          : "Your rate watch request was received.";
        form.reset();
      } catch (error) {
        notice.textContent = error.message;
      } finally {
        submit.disabled = false;
        $("watch").disabled = false;
      }
    };
    const fields = {
      price: ["Home price", 400000, 1000000],
      down: ["Down payment (%)", 10, 99],
      rate: ["Your interest rate (%)", "", 100],
      apr: ["APR from your quote (%)", "", 100],
      term: ["Term (years)", 30, 40],
      tax: ["Taxes ($/mo)", 400],
      ins: ["Home insurance ($/mo)", 250],
      mi: ["Mortgage insurance ($/mo)", 150],
      hoa: ["HOA dues ($/mo)", 0],
      fee: ["Financed fees ($)", 0],
      balance: ["Loan balance ($)", 300000],
      current: ["Current principal & interest ($/mo)", 2200],
      cost: ["Net upfront costs ($)", 4500],
      value: ["Home value ($)", 500000],
      owed: ["Existing mortgage ($)", 260000],
      limit: ["Sample combined LTV (%)", 80, 100],
      draw: ["Planned draw ($)", 50000],
    };
    let mode = 0,
      summaryText = "",
      amount = 0;
    const modes = [...$("modes").children],
      saved = [],
      keys = [
        ["price", "down", "rate", "term", "fee", "tax", "ins", "mi", "hoa"],
        ["balance", "current", "rate", "term", "cost"],
        ["value", "owed", "limit", "draw", "rate"],
      ];
    function calculator(i, vals = {}) {
      mode = i;
      modes.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
      const group = keys[Math.max(0, i - 2)],
        defaults = [{}, { down: 0, mi: 0 }, { down: 3.5, mi: 170 }, {}, {}][i];
      function field(k) {
        const [name, v, max] = fields[k],
          n = vals[k] ?? defaults[k] ?? v;
        if (k === "rate")
          return (
            '<div class="quoteFields"><label>' +
            (mode === 4 ? "Your variable rate (%)" : name) +
            '<input id="rate" data-quote-rate type="number" inputmode="decimal" min="0.000001" max="100" required step="any" placeholder="Enter your rate" autocomplete="off" value="' +
            n +
            '"></label><label>APR from your quote (%)<input id="apr" type="number" inputmode="decimal" step="any" min="0" placeholder="Optional" autocomplete="off" value="' +
            (vals.apr ?? "") +
            '"></label><small>' +
            (mode === 4
              ? "Your HELOC payment can change. Enter the variable rate from your disclosure."
              : "Use the interest rate on page 1 of your Loan Estimate. The annual percentage rate (APR) on page 3 is for comparison only.") +
            "</small></div>"
          );
        return k === "price"
          ? '<div class="slider"><label for="price">Home price</label><output id="priceTag"></output></div><input id="price" type="range" value="' +
              n +
              '" min="50000" max="' +
              max +
              '" step="5000">'
          : "<label>" +
              name +
              '<input id="' +
              k +
              '" type="number" required min="' +
              (["term", "value", "balance"].includes(k) ? 1 : 0) +
              '" max="' +
              (max || 9999999) +
              '" step="' +
              (k === "term" ? "1" : "any") +
              '" value="' +
              n +
              '"></label>';
      }
      $("inputs").innerHTML =
        "<p>" +
        [
          "Start with a price and adjust the monthly costs.",
          "Try a VA scenario. Enter any financed funding fee that applies to you.",
          "Try an FHA scenario. Edit the sample mortgage insurance and any financed upfront premium.",
          "See how long monthly savings might take to cover your refinancing costs.",
          "Model a line of credit and the initial interest-only cost of a draw.",
        ][i] +
        "</p>" +
        (i < 3 ? field("price") : "") +
        '<div class="inputs">' +
        group
          .filter((k) => k !== "price")
          .map(field)
          .join("") +
        "</div>";
      $("inputs").oninput = compute;
      compute();
    }
    function values() {
      return Object.fromEntries(
        [...$("inputs").querySelectorAll("input")].map((e) => [
          e.id,
          e.value === "" ? "" : +e.value,
        ]),
      );
    }
    function compute() {
      const v = values();
      if (mode < 3) {
        $("priceTag").textContent = money(v.price);
        $("price").setAttribute("aria-valuetext", money(v.price));
      }
      const waiting = !$("rate").validity.valid || !$("apr").validity.valid;
      document.querySelector(".estimate").classList.toggle("awaiting", waiting);
      if (waiting) {
        $("metric").textContent = "Your estimate";
        $("total").textContent =
          v.rate === ""
            ? "Enter your rate to get started."
            : "Check your rate and APR.";
        $("review").disabled = $("keep").disabled = true;
        $("breakdown").replaceChildren();
        document.querySelector(".band").hidden = true;
        $("caution").textContent =
          "Use a rate from your own quote. If you don’t have one yet, I can help you compare your options.";
        summaryText = "";
        return;
      }
      const r = v.rate / 1200,
        payment = (p) =>
          r
            ? (p * r) / -Math.expm1(-12 * v.term * Math.log1p(r))
            : p / (12 * v.term),
        colors = ["#ffc460", "#63dfc0", "#85bafa", "#dc9dfb", "#e6eeff"];
      let parts = [],
        note = "",
        result = "",
        caption = "",
        band = [];
      let error = [...$("inputs").querySelectorAll("input")].some(
        (x) => !x.validity.valid,
      )
        ? "Check the highlighted inputs and enter values within their ranges."
        : "";
      if (mode < 3) {
        $("priceTag").textContent = money(v.price);
        $("price").setAttribute("aria-valuetext", money(v.price));
        const pi = payment(v.price * (1 - v.down / 100) + v.fee);
        parts = [
          ["Principal & interest", pi],
          ["Taxes", v.tax],
          ["Home insurance", v.ins],
          ["Mortgage insurance", v.mi],
          ["HOA dues", v.hoa],
        ];
        band = parts.map((x) => x[1]);
        amount = band.reduce((a, b) => a + b, 0);
        result = money(amount);
        caption = "Estimated monthly cost";
        note =
          "Down payment " +
          money((v.price * v.down) / 100) +
          ". Fixed rate example. Costs and fees are editable placeholders. Excludes closing costs, maintenance and flood coverage.";
      } else if (mode === 3) {
        const pi = payment(v.balance),
          diff = v.current - pi;
        result =
          diff > 0 ? Math.ceil(v.cost / diff) + " months" : "No break-even";
        caption = "Simple break-even estimate";
        parts = [
          ["New principal & interest", pi],
          ["Monthly change", pi - v.current],
          ["Net upfront costs", v.cost],
        ];
        note =
          "Assumes the same balance and constant savings. Compare total interest and term too. Excludes changes in escrow, insurance and financed costs.";
      } else {
        const room = Math.max(0, (v.value * v.limit) / 100 - v.owed);
        caption = "Illustrative equity available";
        result = money(room);
        parts = [
          ["Existing mortgage", v.owed],
          ["Planned draw", v.draw],
          ["Interest only per month", v.draw * r],
        ];
        note =
          "Based on your assumed combined loan-to-value limit. Actual limits and rates vary. Repayment can include principal and fees.";
        if (v.draw > room)
          error =
            "The planned draw exceeds the modeled line of " +
            money(room) +
            ". Reduce the draw to see a scenario.";
      }
      $("metric").textContent = caption;
      $("total").textContent = error ? "Check your inputs" : result;
      $("review").disabled = $("keep").disabled = !!error;
      $("caution").textContent =
        note + " Educational only. No quote or approval.";
      $("breakdown").innerHTML = error
        ? '<div role="alert">' + error + "</div>"
        : parts
            .map(
              ([label, n], i) =>
                '<div style="--dot:' +
                colors[i] +
                '"><dt>' +
                label +
                "</dt><dd>" +
                money(n) +
                "</dd></div>",
            )
            .join("");
      const el = document.querySelector(".band");
      el.hidden = !band.length || !!error;
      if (band.length) {
        if (el.children.length !== band.length)
          el.innerHTML = band.map(() => "<i></i>").join("");
        band.forEach((n, i) => {
          el.children[i].style.background = colors[i];
          el.children[i].style.width = (100 * n) / amount + "%";
        });
      }
      summaryText =
        modes[mode].textContent +
        " · " +
        result +
        (mode < 3
          ? " / month"
          : mode === 3
            ? " to break even"
            : " modeled line");
    }
    modes.forEach((b, i) => (b.onclick = () => calculator(i)));
    calculator(0);
    $("keep").onclick = () => {
      saved.unshift({ i: mode, v: values(), label: summaryText });
      saved.splice(3);
      $("scenarios").innerHTML =
        '<p class="fine">Last three scenarios in this tab. Select one to restore it.</p>' +
        saved.map((x) => "<button>" + x.label + "</button>").join("");
      $("scenarios")
        .querySelectorAll("button")
        .forEach(
          (b, j) =>
            (b.onclick = () => {
              calculator(saved[j].i, saved[j].v);
              $("numbers").scrollIntoView();
            }),
        );
    };
    const programs = [
      [
        "Florida Housing Homebuyer Program",
        "Ask how a participating lender pairs a first mortgage with a second loan for down payment or closing costs. Check repayment terms and income limits.",
        "https://floridahousing.org/programs/homebuyer-overview-page",
      ],
      [
        "City of Orlando assistance",
        "Verify the property is within city limits and check the city’s application status before you make an offer.",
        "https://www.orlando.gov/Building-Development/Housing-and-Development-Grants-Incentives-and-Assistance/Housing-Assistance-Programs/Request-Down-Payment-Assistance",
      ],
      [
        "Seminole County Purchase Assistance",
        "Check the first-time buyer definition, household income limits and whether applications are open before making an offer.",
        "https://www.seminolecountyfl.gov/departments-services/community-services/community-development/community-development-programs/",
      ],
      [
        "Osceola County SHIP",
        "Review the county’s purchase assistance and homebuyer education resources. Ask about available funds and eligible addresses.",
        "https://www.osceola.org/Services/Housing-Programs",
      ],
      [
        "Start with the property address",
        "Confirm the county and city first. Dennis can help compare local funding, statewide options and how a second lien might affect your payment.",
        "/dpa",
      ],
    ];
    $("place").onchange = () => {
      const [name, body, url] = programs[$("place").selectedIndex];
      $("program").innerHTML =
        "<h3>" +
        name +
        "</h3><p>" +
        body +
        '</p><a href="' +
        url +
        '">Check program details ↗</a>';
    };
    $("place").onchange();
    const g = $("gallery");
    function move(step) {
      const end = g.scrollWidth - g.clientWidth;
      g.scrollTo({
        left:
          step > 0 && g.scrollLeft >= end - 2
            ? 0
            : step < 0 && g.scrollLeft < 2
              ? end
              : g.scrollLeft + step * (g.firstElementChild.offsetWidth + 12),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
    $("next").onclick = () => move(1);
    $("prev").onclick = () => move(-1);

    const photoViewer = $("photoViewer"),
      closingPhotos = [...g.querySelectorAll("img")];
    let photoIndex = 0;
    function displayClosing(index) {
      photoIndex = (index + closingPhotos.length) % closingPhotos.length;
      const source = closingPhotos[photoIndex],
        image = new Image();
      image.alt = source.alt;
      image.src = source.src;
      $("photoFrame").replaceChildren(image);
      $("photoCount").textContent =
        photoIndex + 1 + " / " + closingPhotos.length;
      if (!photoViewer.open) photoViewer.showModal();
    }
    closingPhotos.forEach(
      (img, i) => (img.parentElement.onclick = () => displayClosing(i)),
    );
    $("photoBack").onclick = () => displayClosing(photoIndex - 1);
    $("photoForward").onclick = () => displayClosing(photoIndex + 1);
    photoViewer.onkeydown = (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        displayClosing(photoIndex + (e.key === "ArrowRight" ? 1 : -1));
      }
    };
    photoViewer.onclick = (e) => {
      if (e.target === photoViewer) photoViewer.close();
    };

    $("review").onclick = () => {
      try {
        sessionStorage.setItem("reviewScenario", summaryText);
      } catch {}
      location.href = "/contact?scenario=1";
    };
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, []);
  return null;
}
