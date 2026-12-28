#!/usr/bin/env node
/** Xgo Market Day Planner v1000.0 — new-specifications tests (28 Dec 2026). Run: node test.js */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require("jsdom")); }
catch (e) { try { ({ JSDOM, VirtualConsole } = require("/tmp/node_modules/jsdom")); }
  catch (e2) { ({ JSDOM, VirtualConsole } = require(path.join(os.homedir(), "workspace/test-v130/node_modules/jsdom"))); } }
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(__dirname, "README.md"), "utf8");
let pass = 0, fail = 0;
function check(name, cond) { if (cond) { pass++; console.log("PASS", name); } else { fail++; console.log("FAIL", name); } }
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", e => { const m = String((e && e.message) || e);
  if (/scrollTo|scrollIntoView|canvas|getContext|navigation|not implemented/i.test(m)) return; errors.push(m); });
const dom = new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true, url: "http://localhost/", virtualConsole: vc });
const { window } = dom, d = window.document;
setTimeout(() => {
  try {
    check("doctype html", /^\s*<!doctype html/i.test(html));
    const vp = d.querySelector('meta[name="viewport"]');
    check("viewport meta phone-first", !!vp && /width=device-width/.test(vp.getAttribute("content") || ""));
    check("title shows v1000.0", d.title.includes("v1000.0"));
    const banner = d.getElementById("xgo-spec-limits");
    check("visible v1000.0 limits banner", !!banner && banner.textContent.includes("v1000.0"));
    check("honest demo limits stated", !!banner && /Honest demo limits:/.test(banner.textContent) && banner.textContent.includes("not live market"));
    check("local/privacy note stated", !!banner && /Local \/ privacy:/.test(banner.textContent) && /this device/.test(banner.textContent));
    check("no fake live-tracking claim in banner", !!banner && !/live tracking (is )?(on|enabled|guaranteed)|track anyone in real time/i.test(banner.textContent));
    const rail = d.querySelector(".xgo-spec-rail");
    const btns = rail ? Array.from(rail.querySelectorAll("button")) : [];
    check("left icon rail present with >=5 buttons", !!rail && btns.length >= 5);
    check("every rail button labelled (aria + small text)", btns.every(b => b.getAttribute("aria-label") && b.querySelector("small") && b.querySelector("small").textContent.trim()));
    check("rail has Top first and Help last", btns[0].getAttribute("aria-label") === "Top" && btns[btns.length-1].getAttribute("aria-label") === "Help");
    check("every rail target exists (empty = top)", btns.every(b => { const t = b.getAttribute("data-target"); return !t || !!d.getElementById(t); }));
    check("Help button targets limits banner", btns[btns.length-1].getAttribute("data-target") === "xgo-spec-limits");
    check("rail CSS: fixed left, scrolling", /\.xgo-spec-rail\{[^}]*position:fixed;left:0/.test(html) && /\.xgo-spec-rail\{[^}]*overflow-y:auto/.test(html));
    check("body padding-left clears rail", /body\{padding-left:56px!important\}/.test(html));
    check("390px overflow guards (overflow-x + max-width)", /html,body\{overflow-x:hidden/.test(html) && /img,svg,canvas,video,iframe\{max-width:100%\}/.test(html) && /input,select,textarea,button\{max-width:100%\}/.test(html));
    check("print hides rail and resets padding", /@media print\{\.xgo-spec-rail\{display:none!important\}body\{padding-left:0!important\}/.test(html));
    let clicksOk = true;
    btns.forEach(b => { b.click();
      if (!b.classList.contains("on") || b.getAttribute("aria-current") !== "true") clicksOk = false;
      if (btns.filter(x => x.classList.contains("on")).length !== 1) clicksOk = false; });
    check("every rail button works and becomes the only active one", clicksOk);
    btns[0].click();
    check("Top button reactivates", btns[0].classList.contains("on"));
    check("core section still present (#checklist)", !!d.getElementById("checklist"));
    const ids = Array.from(d.querySelectorAll("[id]")).map(e => e.id);
    check("no duplicate ids", new Set(ids).size === ids.length);
    check("README new-specs section", readme.includes("## New specifications (28 Dec 2026) — v1000.0"));
    check("README honest limits + privacy", /Honest demo limits:/.test(readme) && /Local \/ privacy:/.test(readme));
    check("README licence + permission rules", /All Rights Reserved/.test(readme) && /moelzy merges/.test(readme));
    check("README guide/promo reference + how to use", /guide\.png/.test(readme) && /promo\.mp4/.test(readme) && /How to use:/.test(readme));
    check("no JS errors on load/clicks", errors.length === 0);
    if (errors.length) console.log("JS errors:", errors);
  } catch (e) { fail++; console.log("FAIL exception", e && e.stack || e); }
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}, 400);
