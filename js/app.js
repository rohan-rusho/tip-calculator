"use strict";

/* Tip Calculator — live updates, no calculate button needed. */

var els = {};
["bill-input", "tip-range", "tip-value", "tip-display",
"people-input", "people-minus", "people-plus", "people-number", "people-word",
"result-tip", "result-tip-per-person", "result-total", "result-per-person", "breakdown",
"reset-btn", "nav-toggle", "mobile-menu", "site-header", "toast", "year"
].forEach(function (id) { els[id] = document.getElementById(id); });

var state = { bill: 100, tipPct: 15, people: 2 };
var MAX_PEOPLE = 20;

function money(value) {
  return "$" + value.toFixed(2);
}

/* Pure calculation — also exercised by the node smoke test. */
function calculate(bill, tipPct, people) {
  var safeBill = Math.max(0, isNaN(bill) ? 0 : bill);
  var safePeople = Math.max(1, Math.floor(people) || 1);
  var tip = safeBill * tipPct / 100;
  var total = safeBill + tip;
  return {
    tip: tip,
    total: total,
    perPerson: total / safePeople,
    tipPerPerson: tip / safePeople
  };
}

function render() {
  var result = calculate(state.bill, state.tipPct, state.people);
  els["result-tip"].textContent = money(result.tip);
  els["result-tip-per-person"].textContent = money(result.tipPerPerson);
  els["result-total"].textContent = money(result.total);
  els["result-per-person"].textContent = money(result.perPerson);
  els["people-number"].textContent = state.people;
  if (document.activeElement !== els["people-input"]) {
    els["people-input"].value = state.people;
  }
  els["people-word"].textContent = state.people === 1 ? "person" : "people";
  els["people-minus"].disabled = state.people <= 1;
  els["people-plus"].disabled = state.people >= MAX_PEOPLE;
  els["tip-value"].textContent = state.tipPct + "%";
  els["tip-display"].textContent = state.tipPct;
  els["breakdown"].innerHTML = "";
  var parts = [];
  parts.push("<strong>" + money(state.bill) + "</strong> bill");
  parts.push("<strong>" + state.tipPct + "%</strong> tip (" + money(result.tip) + ")");
  if (state.people > 1) {
    parts.push("split <strong>" + state.people + " ways</strong> — " + money(result.tipPerPerson) + " tip each");
  }
  els["breakdown"].innerHTML = parts.join(" · ");
  syncPresetButtons();
}

function syncPresetButtons() {
  document.querySelectorAll("[data-tip]").forEach(function (btn) {
    var active = parseInt(btn.getAttribute("data-tip"), 10) === state.tipPct;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

/* ---- toast ---- */
var toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { els.toast.classList.remove("show"); }, 2400);
}

/* ---- wiring ---- */
els["bill-input"].addEventListener("input", function () {
  state.bill = parseFloat(els["bill-input"].value);
  render();
});
els["tip-range"].addEventListener("input", function () {
  state.tipPct = parseInt(els["tip-range"].value, 10);
  render();
});
document.querySelectorAll("[data-tip]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    state.tipPct = parseInt(btn.getAttribute("data-tip"), 10);
    els["tip-range"].value = state.tipPct;
    render();
  });
});
els["people-minus"].addEventListener("click", function () {
  if (state.people > 1) { state.people--; render(); }
});
els["people-plus"].addEventListener("click", function () {
  if (state.people < MAX_PEOPLE) { state.people++; render(); }
});
els["people-input"].addEventListener("input", function () {
  var value = parseInt(els["people-input"].value, 10);
  if (isNaN(value)) { return; }
  state.people = Math.min(MAX_PEOPLE, Math.max(1, value));
  render();
  if (state.people !== value) { els["people-input"].value = state.people; }
});
els["reset-btn"].addEventListener("click", function () {
  state.bill = 100;
  state.tipPct = 15;
  state.people = 2;
  els["bill-input"].value = "100";
  els["tip-range"].value = "15";
  render();
  showToast("Reset to $100 · 15% · 2 people");
});

/* Header + nav */
window.addEventListener("scroll", function () {
  els["site-header"].classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });
els["nav-toggle"].addEventListener("click", function () {
  var open = els["mobile-menu"].classList.toggle("open");
  els["nav-toggle"].setAttribute("aria-expanded", String(open));
});
els["mobile-menu"].querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () {
    els["mobile-menu"].classList.remove("open");
    els["nav-toggle"].setAttribute("aria-expanded", "false");
  });
});

/* Reveal on scroll */
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(function (el) { revealObserver.observe(el); });

els.year.textContent = new Date().getFullYear();

render();

if (typeof module !== "undefined" && module.exports) module.exports = { calculate: calculate };
