import { invoke } from "@tauri-apps/api/core";

// codEEnum Privacy PIN: boot lock gate + manage dialog. English only.
const css = `
.ce-pin-overlay{position:fixed;inset:0;z-index:2147483000;background:#0b0f14f2;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif}
.ce-pin-card{background:#151c24;color:#eef2f6;border:1px solid #2a3644;border-radius:16px;padding:28px;width:min(340px,90vw);text-align:center;box-shadow:0 20px 60px #000a}
.ce-pin-card h2{margin:0 0 6px;font-size:20px}.ce-pin-card p{margin:0 0 18px;color:#9fb0c0;font-size:13px}
.ce-pin-card input{width:100%;box-sizing:border-box;padding:12px;margin:0 0 10px;border-radius:10px;border:1px solid #334356;background:#0d1319;color:#fff;font-size:18px;text-align:center;letter-spacing:6px}
.ce-pin-card button{width:100%;padding:12px;margin-top:4px;border:0;border-radius:10px;background:#f97316;color:#fff;font-size:15px;font-weight:600;cursor:pointer}
.ce-pin-card button.ghost{background:transparent;color:#9fb0c0;border:1px solid #334356}
.ce-pin-err{color:#f87171;font-size:13px;min-height:18px;margin:6px 0}
#ce-pin-btn{position:fixed;left:10px;bottom:10px;z-index:2147482000;background:#151c24;color:#eef2f6;border:1px solid #2a3644;border-radius:999px;padding:7px 12px;font-size:12px;cursor:pointer;font-family:system-ui,sans-serif}`;

function overlay(html: string): HTMLDivElement {
  document.getElementById("ce-pin-style") ?? document.head.insertAdjacentHTML("beforeend", `<style id="ce-pin-style">${css}</style>`);
  const el = document.createElement("div");
  el.className = "ce-pin-overlay";
  el.innerHTML = `<div class="ce-pin-card">${html}</div>`;
  document.body.appendChild(el);
  return el;
}
const digits = (v: string) => v.replace(/\D/g, "").slice(0, 12);

/** Blocks until unlocked when a PIN is set. Call before loading app state. */
export async function privacyPinGate(): Promise<void> {
  let enabled = false;
  for (;;) {
    try { enabled = await invoke<boolean>("privacy_pin_status"); break; }
    catch (e) {
      // Fail closed: never open the app when PIN status cannot be verified.
      await new Promise<void>((resolve) => {
        const el = overlay(`<h2>Privacy Lock</h2><p>Could not verify Privacy PIN status. The app stays locked.</p><div class="ce-pin-err">${String(e)}</div><button id="ce-pin-retry">Retry</button>`);
        el.querySelector("#ce-pin-retry")!.addEventListener("click", () => { el.remove(); resolve(); });
      });
    }
  }
  if (!enabled) return;
  await new Promise<void>((resolve) => {
    const el = overlay(`<h2>codEEnum Multi Muse</h2><p>Enter your Privacy PIN to unlock</p>
      <input id="ce-pin-in" type="password" inputmode="numeric" autocomplete="off" placeholder="PIN" />
      <div class="ce-pin-err" id="ce-pin-err"></div><button id="ce-pin-go">Unlock</button>`);
    const input = el.querySelector<HTMLInputElement>("#ce-pin-in")!;
    const err = el.querySelector<HTMLElement>("#ce-pin-err")!;
    input.focus();
    const tryUnlock = async () => {
      try {
        if (await invoke<boolean>("privacy_pin_verify", { pin: digits(input.value) })) { el.remove(); resolve(); }
        else { err.textContent = "Incorrect PIN"; input.value = ""; input.focus(); }
      } catch (e) { err.textContent = String(e); }
    };
    el.querySelector("#ce-pin-go")!.addEventListener("click", tryUnlock);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") void tryUnlock(); });
    input.addEventListener("input", () => { input.value = digits(input.value); });
  });
}

export async function openPrivacyPinManage(): Promise<void> {
  const enabled = await invoke<boolean>("privacy_pin_status").catch(() => false);
  const el = overlay(`<h2>Privacy PIN</h2><p>${enabled ? "Change or remove your PIN (4-12 digits)" : "Set a PIN to lock the app on open (4-12 digits)"}</p>
    ${enabled ? `<input id="ce-cur" type="password" inputmode="numeric" placeholder="Current PIN" />` : ""}
    <input id="ce-new" type="password" inputmode="numeric" placeholder="New PIN" />
    <input id="ce-new2" type="password" inputmode="numeric" placeholder="Confirm new PIN" />
    <div class="ce-pin-err" id="ce-err"></div>
    <button id="ce-save">${enabled ? "Change PIN" : "Set PIN"}</button>
    ${enabled ? `<button id="ce-lock" class="ghost">Lock now</button><button id="ce-remove" class="ghost">Remove PIN</button>` : ""}
    <button id="ce-close" class="ghost">Close</button>`);
  const val = (id: string) => digits(el.querySelector<HTMLInputElement>(id)?.value ?? "");
  const err = el.querySelector<HTMLElement>("#ce-err")!;
  el.querySelectorAll("input").forEach((i) => i.addEventListener("input", () => { i.value = digits(i.value); }));
  el.querySelector("#ce-close")!.addEventListener("click", () => el.remove());
  el.querySelector("#ce-save")!.addEventListener("click", async () => {
    if (val("#ce-new").length < 4) { err.textContent = "PIN must be 4-12 digits"; return; }
    if (val("#ce-new") !== val("#ce-new2")) { err.textContent = "PINs do not match"; return; }
    try {
      await invoke("privacy_pin_set", { pin: val("#ce-new"), currentPin: enabled ? val("#ce-cur") : null });
      el.remove();
    } catch (e) { err.textContent = String(e); }
  });
  el.querySelector("#ce-remove")?.addEventListener("click", async () => {
    try { await invoke("privacy_pin_remove", { currentPin: val("#ce-cur") }); el.remove(); }
    catch (e) { err.textContent = String(e); }
  });
  el.querySelector("#ce-lock")?.addEventListener("click", async () => { el.remove(); await privacyPinGate(); });
}

/** Small entry button; call once after first render. */
export function mountPrivacyPinButton(): void {
  if (document.getElementById("ce-pin-btn")) return;
  document.getElementById("ce-pin-style") ?? document.head.insertAdjacentHTML("beforeend", `<style id="ce-pin-style">${css}</style>`);
  const b = document.createElement("button");
  b.id = "ce-pin-btn"; b.type = "button"; b.textContent = "Privacy PIN";
  b.addEventListener("click", () => void openPrivacyPinManage());
  document.body.appendChild(b);
}
