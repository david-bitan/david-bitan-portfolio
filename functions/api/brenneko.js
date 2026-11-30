/**
 * Brenneko: POST /api/brenneko
 * view     { request, lang, today, from, merchants: [...], prev?: spec, sel?: index } → { spec }
 * classify { mode: "classify", merchants: ["Nonna Ruche", ...] } → { map: { "Nonna Ruche": "dining", ... } }
 *          only merchant names the page's own rules did not recognise; never an amount, a date or an account number.
 *          The answer is cached in KV under a hash of the list, so the sample files cost nothing after the first time.
 * The model only describes WHICH screen to build (blocks, periods, filters). It never sees an amount and never writes one:
 * the page computes every number from the transactions and drops anything it does not understand. Nothing is stored.
 * Same Workers AI binding ("AI") as the other demos. Daily budget counted in the MARGIN_KV namespace, under its own key.
 */
import { fromSite } from "../_lib/budget.js"; // V19, S231
const MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const CORS = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type" };
const LANG = { en: "English", fr: "French", es: "Spanish", pt: "Portuguese", de: "German", it: "Italian", ru: "Russian", tr: "Turkish", id: "Indonesian", he: "Hebrew" };

/* Workers AI gives this account 10,000 free neurons a day, shared by every demo. Brenneko keeps under BRENNEKO_BUDGET (about 40 questions).
 * When it is spent, the page switches to its local reader, so the demo keeps working. */
const BRENNEKO_BUDGET = 1500, COST = 60;
const RATE_IN = 26668 / 1e6, RATE_OUT = 204805 / 1e6;
const dayKey = () => "brenneko:used:" + new Date().toISOString().slice(0, 10);
function nextReset() { const d = new Date(); d.setUTCHours(24, 0, 0, 0); return d.toISOString(); }
async function quota(env) {
	if (!env.MARGIN_KV) return null;
	let used = 0; try { used = +(await env.MARGIN_KV.get(dayKey())) || 0; } catch {}
	return { used: Math.round(used), limit: BRENNEKO_BUDGET, reset: nextReset() };
}
async function spend(env, n) {
	if (!env.MARGIN_KV || !(n > 0)) return;
	try { const k = dayKey(), used = +(await env.MARGIN_KV.get(k)) || 0; await env.MARGIN_KV.put(k, String(Math.round(used + n)), { expirationTtl: 172800 }); } catch {}
}

const PROMPT = `You design the screen of a personal finance app. The person asks something about their own current account in plain words; you answer with a SCREEN DESCRIPTION in JSON, never with prose and never with numbers. The app computes every number itself.

Data available: the bank transactions the person uploaded, from FROM to TODAY, in the currency given as CURRENCY. Each transaction has a date, a merchant, a category and an amount (spending or money in).
Categories (use these ids only): home (rent, energy, insurance), groceries, dining (restaurants, cafes), transport, subscriptions (streaming, phone, internet, gym), leisure (cinema, books, outings, holidays), health, shopping (clothes, electronics). Money in (salary, refunds) is not a category: use measure "income".

A screen is {"title": "...", "blocks": [block, ...]}, 1 to 6 blocks, the most useful first. A block:
{"kind": "kpi"|"bar"|"line"|"donut"|"table", "title": "...", "measure": "spend"|"income"|"net"|"count"|"avg"|"avg_month", "by": "none"|"category"|"merchant"|"month"|"week"|"weekday"|"day"|"transaction", "period": PERIOD, "filter": {"categories": [...], "merchants": [...], "min": number, "max": number}, "compare": true|false, "limit": number}
- kpi: one big number (by "none"). compare true adds the change against the previous period of the same length.
- line: change over time (by month, week or day). bar: compare groups (category, merchant, weekday) or months. donut: share of a whole, by category or merchant only. table: a ranked list; by "transaction" lists the individual transactions, largest first.
- measure: spend = money out; income = money in; net = in minus out; count = number of purchases; avg = average purchase; avg_month = average spending per month over the period.
- PERIOD: {"preset": "this_month"|"last_month"|"last_3_months"|"last_6_months"|"last_12_months"|"this_year"|"all"} or {"from": "YYYY-MM", "to": "YYYY-MM"} for exact months. Default this_month. A trend needs at least last_6_months.
- filter: only what the person names. merchants must be copied exactly from the MERCHANTS list. min/max: amount of one transaction in euros.
Good screens: a vague question gets 2 or 3 kpi then 1 to 3 charts; a precise question gets exactly what answers it. Never repeat the same block.
Titles: short (under 7 words), in the OUTPUT LANGUAGE, no numbers, no amounts, no dates, no dashes (— or –).
If PREVIOUS SCREEN is given and the request changes it ("as bars", "only restaurants", "since January", "remove the table", "add ..."), return the FULL modified screen and keep everything else the same. If SELECTED is given, a change of chart type applies to that block.
If the request has nothing to do with this account's money, return {"title": "", "blocks": []}.
Reply with ONE JSON object and nothing else. JSON keys and ids stay in English.`;

const bad = (status, msg, extra) => new Response(JSON.stringify({ error: msg, ...extra }), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS } });

function parse(raw) {
	if (raw && typeof raw === "object") return raw;
	const txt = String(raw ?? "").replace(/```(?:json)?/gi, ""), a = txt.indexOf("{"), b = txt.lastIndexOf("}");
	if (a < 0 || b < a) return null;
	try { return JSON.parse(txt.slice(a, b + 1)); } catch { return null; }
}

const CATS = ["home", "groceries", "dining", "transport", "subscriptions", "leisure", "health", "shopping"];
const CLASSIFY = `You sort merchant names from a bank statement into spending categories. For each name, pick the most likely category id:
home (rent, energy, water, home insurance, furniture, DIY), groceries (supermarkets, food shops, bakeries), dining (restaurants, cafes, bars, takeaway), transport (public transport, taxi, fuel, parking, trains, flights), subscriptions (streaming, music, phone, internet, gym, cloud storage, software), leisure (cinema, books, concerts, museums, games, hotels, holidays), health (pharmacy, doctors, dentist, optician), shopping (clothes, electronics, home goods, department stores, online shops).
Use the words of the name (in any language) and what such a business usually is. If you really cannot tell, use "other".
Reply with ONE JSON object mapping each name exactly as given to its id, for example {"Nonna Ruche": "dining"}, and nothing else.`;
async function hash(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join(""); }

async function classify(body, env) {
	const names = [...new Set((Array.isArray(body.merchants) ? body.merchants : []).map((m) => String(m).replace(/\d{4,}/g, "").trim().slice(0, 48)).filter(Boolean))].slice(0, 120);
	if (!names.length) return Response.json({ map: {} }, { headers: CORS });
	const ck = "brenneko:cls:" + (await hash(names.slice().sort().join("|")));
	if (env.MARGIN_KV) { try { const hit = await env.MARGIN_KV.get(ck); if (hit) return new Response(JSON.stringify({ map: JSON.parse(hit), cached: true }), { headers: { "content-type": "application/json", ...CORS } }); } catch {} }
	const q = await quota(env), cost = 40 + names.length * 4;
	if (q && q.used + cost > q.limit) return bad(429, "daily_limit", { quota: q });
	let r;
	try { r = await env.AI.run(MODEL, { messages: [{ role: "system", content: CLASSIFY }, { role: "user", content: JSON.stringify(names) }], max_tokens: Math.min(2500, 60 + names.length * 18), temperature: 0 }); }
	catch (e) { return bad(502, "ai_error", { detail: String(e?.message || e).slice(0, 200) }); }
	const u = r?.usage || {}, n = (+u.prompt_tokens || (CLASSIFY.length + names.join().length) / 3.5) * RATE_IN + (+u.completion_tokens || String(r?.response ?? "").length / 3.5) * RATE_OUT;
	await spend(env, n);
	const raw = parse(r?.response) || {}, map = {};
	for (const nm of names) { const v = String(raw[nm] ?? "").toLowerCase(); if (CATS.includes(v)) map[nm] = v; }
	if (env.MARGIN_KV && Object.keys(map).length) { try { await env.MARGIN_KV.put(ck, JSON.stringify(map), { expirationTtl: 60 * 86400 }); } catch {} }
	return new Response(JSON.stringify({ map, quota: q ? { ...q, used: Math.min(q.limit, Math.round(q.used + n)) } : null }), { headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS } });
}

export async function onRequestPost({ request, env }) {
	if (!fromSite(request)) return bad(403, "forbidden_origin"); // V19, S231: only the site may spend the AI budget
	if (!env.AI) return bad(503, "ai_not_configured");
	let body; try { body = await request.json(); } catch { return bad(400, "bad_json"); }
	if (body?.mode === "classify") return classify(body, env);
	const req = String(body?.request || "").slice(0, 300).trim();
	if (!req) return bad(400, "empty");
	const q = await quota(env);
	if (q && q.used + COST > q.limit) return bad(429, "daily_limit", { quota: q });
	const merchants = (Array.isArray(body.merchants) ? body.merchants : []).slice(0, 60).map((m) => String(m).slice(0, 40));
	const prev = body.prev && typeof body.prev === "object" ? JSON.stringify(body.prev).slice(0, 3500) : "";
	const user = [
		`TODAY: ${String(body.today || "").slice(0, 10)}   FROM: ${String(body.from || "").slice(0, 10)}`,
		`OUTPUT LANGUAGE: ${LANG[body.lang] || "English"}`, `CURRENCY: ${String(body.currency || "EUR").slice(0, 3)}`,
		`MERCHANTS: ${merchants.join(" | ")}`,
		prev ? `PREVIOUS SCREEN: ${prev}` : "",
		prev && Number.isInteger(body.sel) ? `SELECTED: block ${body.sel} (0 = first)` : "",
		`REQUEST: ${req}`,
	].filter(Boolean).join("\n");
	let r;
	try { r = await env.AI.run(MODEL, { messages: [{ role: "system", content: PROMPT }, { role: "user", content: user }], max_tokens: 900, temperature: 0.2 }); }
	catch (e) { return bad(502, "ai_error", { detail: String(e?.message || e).slice(0, 200) }); }
	const u = r?.usage || {}, n = (+u.prompt_tokens || (PROMPT.length + user.length) / 3.5) * RATE_IN + (+u.completion_tokens || String(r?.response ?? "").length / 3.5) * RATE_OUT;
	await spend(env, n);
	const spec = parse(r?.response);
	if (!spec) return bad(502, "unreadable");
	return new Response(JSON.stringify({ spec, model: MODEL, quota: q ? { ...q, used: Math.min(q.limit, Math.round(q.used + n)) } : null }), { headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS } });
}
export async function onRequestGet({ env }) {
	return new Response(JSON.stringify({ ok: true, ai: Boolean(env.AI), model: MODEL, quota: await quota(env) }), { headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS } });
}
export function onRequestOptions() { return new Response(null, { headers: CORS }); }
