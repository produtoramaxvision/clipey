// Records the runner's real desktop with the installed app, draws with the real overlay, and measures the raw file.
import { spawn, spawnSync } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const win = process.platform === "win32", mac = process.platform === "darwin"; const OUT = path.resolve("cap-out"); fs.mkdirSync(OUT, { recursive: true });
const walk = (d, f, n = 7) => { let r = []; if (n < 0) return r; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) r = r.concat(walk(p, f, n - 1)); else if (f(e.name, p)) r.push(p); } return r; };
const ROOT = win ? path.join(process.env.LOCALAPPDATA, "Programs", "Clipey") : "/Applications/Clipey.app"; const EXE = win ? path.join(ROOT, "Clipey.exe") : path.join(ROOT, "Contents/MacOS/Clipey");
const say = (...a) => { const l = a.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).join(" "); console.log(l); fs.appendFileSync(path.join(OUT, "log.txt"), l + "\n"); };
const sl = (n) => new Promise((r) => setTimeout(r, n)); const PORT = 9335;
say("exe", fs.existsSync(EXE), "os", os.release(), process.arch);
say("licence file", walk(win ? path.join(ROOT, "resources") : path.join(ROOT, "Contents/Resources"), (n) => n === "LICENSE", 0).length);
const cli = walk(ROOT, (n) => /^clipey(\.cmd|\.exe|)$/.test(n) && n !== "Clipey.exe").filter((p) => p !== EXE); say("cli", cli.map((p) => path.relative(ROOT, p)));
const ff = walk(ROOT, (n) => n === (win ? "ffmpeg.exe" : "ffmpeg"))[0] ?? (process.env.FF_EXE || "ffmpeg"); say("ffmpeg", Boolean(ff));
const env = { ...process.env }; delete env.ELECTRON_RUN_AS_NODE;
const app = spawn(EXE, [`--remote-debugging-port=${PORT}`], { env, detached: !win, stdio: ["ignore", fs.openSync(path.join(OUT, "app.log"), "w"), fs.openSync(path.join(OUT, "app.err"), "w")] }); app.on("error", (e) => say("spawn", e.message)); app.on("exit", (c, sig) => say("APP EXIT code", c, "signal", sig, new Date().toISOString()));
const tool = (n, a = {}, t = 120000) => { const f = path.join(OUT, `a-${n}.json`); fs.writeFileSync(f, JSON.stringify(a)); const r = spawnSync(EXE, ["tool", n, "--args", `@${f}`, "--json"], { encoding: "utf8", timeout: t, env }); fs.appendFileSync(path.join(OUT, "tools.txt"), `## ${n} rc=${r.status}\n${r.stdout}\n${r.stderr}\n`); let j = null; try { j = JSON.parse(r.stdout.slice(r.stdout.indexOf("{"))); } catch {} return { rc: r.status, j, raw: (r.stdout + r.stderr).slice(0, 400) }; };
const targets = async () => { try { return await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); } catch { return []; } };
const cdp = async (sub, fn) => { const t = (await targets()).find((x) => x.url.includes(sub)); if (!t) return null; const ws = new WebSocket(t.webSocketDebuggerUrl); let id = 0; const pend = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); pend.get(d.id)?.(d.result); pend.delete(d.id); }; await new Promise((r, x) => ((ws.onopen = r), (ws.onerror = x))); const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); }); const v = await fn(send); ws.close(); return v; };
let up = 0; for (; up < 60 && !(await targets()).length; up++) await sl(1000); say("app windows after s", up, (await targets()).map((t) => (t.url.match(/windowType=[a-z-]+/) || ["main"])[0]));
await sl(4000); const src = tool("listSources"); say("listSources rc", src.rc, "displays", src.j?.displays?.length ?? src.j?.structuredContent?.displays?.length ?? src.raw);
const find = (o, k) => { if (!o || typeof o !== "object") return; if (typeof o[k] === "string") return o[k]; for (const v of Object.values(o)) { const f = typeof v === "string" && v.startsWith("{") ? (() => { try { return find(JSON.parse(v), k); } catch {} })() : find(v, k); if (f) return f; } };
const info = (file, tag) => { const e = spawnSync(ff, ["-hide_banner", "-i", file], { encoding: "utf8" }).stderr; say(tag, (e.match(/Duration: [^,]+/) || [""])[0], (e.match(/Video: .*/) || [""])[0].slice(0, 120)); };
const strip = (file, tag) => spawnSync(ff, ["-v", "error", "-y", "-i", file, "-vf", "fps=1,scale=420:-2,tile=5x4", "-frames:v", "1", path.join(OUT, `${tag}.png`)]);
// One wave of ink, its top at y (CSS pixels of the overlay). The page itself is the desktop.
const wave = (y, shot) => cdp("windowType=draw-overlay", async (send) => { const M = (type, x, yy, b) => send("Input.dispatchMouseEvent", { type, x, y: yy, button: "left", buttons: b, clickCount: 1 }); const box = await send("Runtime.evaluate", { expression: "JSON.stringify({w:innerWidth,h:innerHeight,x:screenX,y:screenY,sw:screen.width,sh:screen.height})", returnByValue: true }); say("overlay box", box.result.value); await M("mouseMoved", 300, y, 0); await M("mousePressed", 300, y, 1); for (let i = 0; i <= 60; i++) { await M("mouseMoved", 300 + i * 6, y + Math.round(40 * Math.sin(i / 6)), 1); await sl(12); } await M("mouseReleased", 660, y, 0); if (shot) { const r = await send("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(path.join(OUT, shot), Buffer.from(r.data, "base64")); } return true; });
const hud = (e) => cdp("windowType=hud-overlay", async (send) => (await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result?.value);
async function take(tag, live) {
  say("=====", tag);
  say("live mode", await hud(`window.electronAPI.overlays.setLiveMode(${live}).then((r) => JSON.stringify(r))`)); await sl(1500);
  if (live) { say("idle draw", await hud("window.electronAPI.drawOverlay.toggleDrawMode().then((r) => JSON.stringify(r))")); await sl(1500); say("ink before the take", await wave(560)); await sl(500); say("idle draw off", await hud("window.electronAPI.drawOverlay.toggleDrawMode().then((r) => JSON.stringify(r))")); }
  const st = tool("startRecording", { display: 0 }); say("startRecording rc", st.rc, st.rc ? st.raw : "ok"); await sl(3000);
  const m = tool("setInkMode", { drawing: true }); say("setInkMode rc", m.rc, m.rc ? m.raw : "ok"); await sl(2000);
  say("state", await hud("window.electronAPI.drawOverlay.getState().then((s) => JSON.stringify({ d: s.isDrawMode, m: s.inkCaptureMode, t: s.toolbarSplitActive }))"));
  say("windows", (await targets()).map((t) => (t.url.match(/windowType=[a-z-]+[^"]*/) || ["main"])[0]));
  say("drew", await wave(330, `${tag}-overlay.png`)); await sl(4000);
  const sp = tool("stopRecording", {}, 180000); say("stopRecording rc", sp.rc, sp.rc ? sp.raw : "ok");
  const video = find(sp.j, "videoPath"), pid = find(sp.j, "projectId"); const ok = Boolean(video && fs.existsSync(video)); say("video", ok, ok ? fs.statSync(video).size : 0);
  if (ok) { info(video, "raw"); strip(video, `${tag}-raw`); try { const d = JSON.parse(fs.readFileSync(`${video}.cursor.json`, "utf8")); say("sidecar", d.inkCapture ?? null, "strokes", d.drawings?.length ?? 0); } catch (e) { say("sidecar", e.message); } }
  if (pid) { const e = path.join(OUT, `${tag}.mp4`); const x = tool("exportVideo", { projectId: pid, path: e, quality: "medium", fps: 30 }, 600000); say("exportVideo rc", x.rc, x.rc ? x.raw : "ok"); if (fs.existsSync(e)) { info(e, "export"); strip(e, `${tag}-export`); } }
  await sl(3000); app.exitCode !== null && say("app exited", app.exitCode);
}
await take("live", true); await take("plain", false);
for (const f of ["app.log", "app.err"]) say(f, fs.readFileSync(path.join(OUT, f), "utf8").split("\n").filter((l) => /left out of the take|no capture id|refused|native-sck\] (windows|starting)|ERROR|Unhandled/i.test(l)).slice(0, 14).join("\n").slice(0, 2600));
if (mac) { await sl(6000); for (const d of [path.join(os.homedir(), "Library/Logs/DiagnosticReports"), "/Library/Logs/DiagnosticReports"]) { try { for (const f of fs.readdirSync(d)) if (/clipey|electron/i.test(f)) { fs.copyFileSync(path.join(d, f), path.join(OUT, f.replace(/[^\w.-]/g, "_"))); say("crash report", f); } } catch (e) { say("reports", d, e.message); } } }
if (win) spawnSync("taskkill", ["/IM", "Clipey.exe", "/T", "/F"]); else { try { process.kill(-app.pid, "SIGKILL"); } catch {} } process.exit(0);
