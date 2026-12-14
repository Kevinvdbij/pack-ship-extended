// ==UserScript==
// @name         Pack&Ship Extended
// @namespace    npm/vite-plugin-monkey
// @version      1.1.10
// @description  Extension for the RetailVista Pack&Ship application with plenty of QOL improvements.
// @license      MIT
// @icon         https://www.kampeerhalroden.nl/media/e9/9d/08/1703346720/favicon.ico
// @match        https://retailvista.net/outdoor/packship*
// @connect      update.greasyfork.org
// @connect      127.0.0.1
// @connect      localhost
// @connect      dashboard.kampeerhalroden.nl
// @grant        GM.openInTab
// @grant        GM_addStyle
// @grant        GM_addValueChangeListener
// @grant        GM_deleteValue
// @grant        GM_deleteValues
// @grant        GM_getValue
// @grant        GM_listValues
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @run-at       document-start
// ==/UserScript==

(function() {
	"use strict";
	var s = new Set();
	var _css = async (t) => {
		if (s.has(t)) return;
		s.add(t);
		((c) => {
			if (typeof GM_addStyle === "function") GM_addStyle(c);
			else (document.head || document.documentElement).appendChild(document.createElement("style")).append(c);
		})(t);
	};
	_css(" .pse-toasts[data-v-67a06e3f]{top:calc(env(titlebar-area-height,0px) + 18px);z-index:2100;pointer-events:none;flex-direction:column;gap:10px;width:360px;max-width:calc(100vw - 36px);display:flex;position:fixed;right:18px}.pse-toast[data-v-67a06e3f]{--pse-toast-accent:var(--pse-brand-ink);--pse-toast-soft:var(--pse-brand-soft);--pse-toast-life:5s;box-sizing:border-box;border:1px solid var(--pse-line);text-align:left;width:100%;color:var(--pse-ink);pointer-events:auto;background-color:#fff;border-radius:14px;align-items:flex-start;gap:12px;padding:13px 12px 14px 14px;display:flex;position:relative;overflow:hidden;box-shadow:0 1px 2px #1430210f,0 18px 40px -22px #0b1a1280}.pse-toast.is-success[data-v-67a06e3f]{--pse-toast-life:4s}.pse-toast.is-error[data-v-67a06e3f]{--pse-toast-accent:var(--pse-alert);--pse-toast-soft:var(--pse-alert-soft);--pse-toast-life:8s}.pse-toast.is-info[data-v-67a06e3f],.pse-toast.is-pending[data-v-67a06e3f]{--pse-toast-accent:var(--pse-ink-soft);--pse-toast-soft:var(--pse-well)}.pse-toast-mark[data-v-67a06e3f]{background-color:var(--pse-toast-soft);width:28px;height:28px;color:var(--pse-toast-accent);border-radius:9px;flex:none;justify-content:center;align-items:center;display:flex}.pse-toast-spinner[data-v-67a06e3f]{box-sizing:border-box;border:2.5px solid var(--pse-brand-ring);border-top-color:var(--pse-brand);border-radius:50%;width:16px;height:16px;animation:.7s linear infinite pse-toast-spin-67a06e3f}@keyframes pse-toast-spin-67a06e3f{to{transform:rotate(360deg)}}.pse-toast-text[data-v-67a06e3f]{overflow-wrap:anywhere;flex:1;min-width:0;margin:0;padding-top:4px;font-size:13.5px;font-weight:550;line-height:1.45}.pse-toast-close[data-v-67a06e3f]{width:26px;height:26px;color:var(--pse-ink-faint);cursor:pointer;background-color:#0000;border:0;border-radius:8px;flex:none;justify-content:center;align-items:center;margin-top:1px;padding:0;transition:background-color .15s,color .15s;display:flex}.pse-toast-close[data-v-67a06e3f]:hover{background-color:var(--pse-well);color:var(--pse-ink)}.pse-toast-close[data-v-67a06e3f]:focus{outline:none}.pse-toast-close[data-v-67a06e3f]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-toast-clock[data-v-67a06e3f]{background-color:var(--pse-toast-accent);opacity:.45;transform-origin:0;width:100%;height:3px;animation:pse-toast-clock-67a06e3f var(--pse-toast-life) linear forwards;position:absolute;bottom:0;left:0}.pse-toast:hover .pse-toast-clock[data-v-67a06e3f]{animation:none}@keyframes pse-toast-clock-67a06e3f{to{transform:scaleX(0)}}.pse-toast-enter-active[data-v-67a06e3f],.pse-toast-leave-active[data-v-67a06e3f],.pse-toast-move[data-v-67a06e3f]{transition:opacity .2s,transform .25s cubic-bezier(.2,.9,.3,1)}.pse-toast-enter-from[data-v-67a06e3f],.pse-toast-leave-to[data-v-67a06e3f]{opacity:0;transform:translate(24px)}.pse-toast-leave-active[data-v-67a06e3f]{position:absolute}@media (prefers-reduced-motion:reduce){.pse-toast-enter-active[data-v-67a06e3f],.pse-toast-leave-active[data-v-67a06e3f],.pse-toast-move[data-v-67a06e3f]{transition:opacity .2s}.pse-toast-enter-from[data-v-67a06e3f],.pse-toast-leave-to[data-v-67a06e3f]{transform:none}.pse-toast-spinner[data-v-67a06e3f]{animation-duration:1.6s}.pse-toast-clock[data-v-67a06e3f]{display:none}}@media (width<=640px){.pse-toasts[data-v-67a06e3f]{max-width:calc(100vw - 24px);top:12px;right:12px}}.pse-modal[data-v-0dcd5e50]{z-index:100;background-color:var(--pse-scrim);-webkit-backdrop-filter:blur(3px);text-align:left;color:var(--pse-ink);justify-content:center;align-items:center;padding:28px 20px;display:flex;position:fixed;inset:0}.pse-modal[data-v-0dcd5e50] *{box-sizing:border-box}.is-elevated[data-v-0dcd5e50]{z-index:200}.pse-modal-panel[data-v-0dcd5e50]{box-sizing:border-box;border-radius:var(--pse-dialog-radius);width:100%;max-height:100%;box-shadow:var(--pse-dialog-shadow);background-color:#fff;flex-direction:column;display:flex}.is-bare[data-v-0dcd5e50]{background-color:#0000;overflow:hidden}.is-sm[data-v-0dcd5e50]{max-width:420px}.is-md[data-v-0dcd5e50]{max-width:560px}.is-lg[data-v-0dcd5e50]{max-width:780px}.is-xl[data-v-0dcd5e50]{max-width:1000px}.pse-modal-head[data-v-0dcd5e50]{border-bottom:1px solid var(--pse-line);flex:none;align-items:center;gap:16px;padding:17px 20px;display:flex}.pse-modal-title[data-v-0dcd5e50]{min-width:0;color:var(--pse-ink);flex:1;margin:0;font-size:16px;font-weight:650;line-height:1.3}.pse-modal-close[data-v-0dcd5e50]{width:32px;height:32px;color:var(--pse-ink-faint);cursor:pointer;background-color:#0000;border:0;border-radius:9px;flex:none;justify-content:center;align-items:center;padding:0;transition:background-color .15s,color .15s;display:flex}.pse-modal-close[data-v-0dcd5e50]:hover{background-color:var(--pse-well);color:var(--pse-ink)}.pse-modal-close[data-v-0dcd5e50]:focus{outline:none}.pse-modal-close[data-v-0dcd5e50]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-modal-body[data-v-0dcd5e50]{flex:1;min-height:0;padding:20px;font-size:14px;line-height:1.5;overflow-y:auto}.pse-modal-foot[data-v-0dcd5e50]{border-top:1px solid var(--pse-line);flex:none;justify-content:flex-end;align-items:center;gap:9px;padding:15px 20px;display:flex}@media (width<=640px){.pse-modal[data-v-0dcd5e50]{padding:16px 12px}.pse-modal-head[data-v-0dcd5e50],.pse-modal-body[data-v-0dcd5e50],.pse-modal-foot[data-v-0dcd5e50]{padding-left:16px;padding-right:16px}}.pse-note[data-v-ab3fbaa7]{text-align:left}.pse-note-alert[data-v-ab3fbaa7]{color:#8a5a10;background-color:#e2a02e1c;border:1px solid #b4761452;border-left-width:3px;border-radius:12px;align-items:flex-start;gap:9px;margin:0 0 12px;padding:11px 13px;font-size:13px;font-weight:600;line-height:1.4;animation:2.4s ease-in-out infinite pse-note-breathe-ab3fbaa7;display:flex}.pse-note-alert-icon[data-v-ab3fbaa7]{flex:none;font-size:18px;line-height:1.2}@keyframes pse-note-breathe-ab3fbaa7{50%{background-color:#e2a02e3d;border-color:#b47614bf}}.pse-note-card[data-v-ab3fbaa7]{border:1px solid var(--pse-line);background-color:#fff;border-radius:14px;overflow:hidden;box-shadow:0 1px 2px #1430210a}.pse-note-head[data-v-ab3fbaa7]{border:0;border-bottom:1px solid var(--pse-line);background-color:var(--pse-well);width:100%;font:inherit;text-align:left;cursor:pointer;align-items:center;gap:9px;padding:10px 14px;transition:background-color .15s,border-color .15s;display:flex}.pse-note-head[aria-expanded=false][data-v-ab3fbaa7]{border-bottom-color:#0000}.pse-note-head[data-v-ab3fbaa7]:hover{background-color:var(--pse-brand-soft)}.pse-note-head[data-v-ab3fbaa7]:focus{outline:none}.pse-note-head[data-v-ab3fbaa7]:focus-visible{box-shadow:inset 0 0 0 2px var(--pse-brand-ring);outline:none}.pse-note-title[data-v-ab3fbaa7]{flex:1;min-width:0}.pse-note-empty[data-v-ab3fbaa7]{color:var(--pse-ink-faint);flex:none;font-size:11.5px;font-weight:550}.pse-note-spinner[data-v-ab3fbaa7]{border:2px solid var(--pse-line);border-top-color:var(--pse-brand);border-radius:50%;flex:none;width:13px;height:13px;animation:.7s linear infinite pse-note-spin-ab3fbaa7}@keyframes pse-note-spin-ab3fbaa7{to{transform:rotate(360deg)}}.pse-note-chevron[data-v-ab3fbaa7]{color:var(--pse-ink-faint);flex:none;font-size:19px;transition:transform .28s}.pse-note-chevron.is-open[data-v-ab3fbaa7]{transform:rotate(180deg)}.pse-note-collapse[data-v-ab3fbaa7]{grid-template-rows:0fr;transition:grid-template-rows .28s cubic-bezier(.33,1,.68,1);display:grid}.pse-note-collapse.is-open[data-v-ab3fbaa7]{grid-template-rows:1fr}.pse-note-collapse-inner[data-v-ab3fbaa7]{opacity:0;min-height:0;transition:opacity .2s;overflow:hidden}.pse-note-collapse.is-open .pse-note-collapse-inner[data-v-ab3fbaa7]{opacity:1;transition-delay:60ms}.pse-note-logo[data-v-ab3fbaa7]{filter:grayscale()brightness(.72);flex:none;width:18px;height:18px}.pse-note-title[data-v-ab3fbaa7]{letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);margin:0;font-size:10.5px;font-weight:650;line-height:1.6}.pse-note-body[data-v-ab3fbaa7]{padding:12px 14px 14px}.pse-note-field[data-v-ab3fbaa7]{box-sizing:border-box;border:1px solid var(--pse-line);background-color:var(--pse-well);field-sizing:content;width:100%;min-height:76px;max-height:260px;font:inherit;color:var(--pse-ink);resize:vertical;border-radius:10px;margin:0;padding:9px 11px;font-size:14px;line-height:1.45;transition:border-color .15s,background-color .15s,box-shadow .15s;display:block}.pse-note-field[data-v-ab3fbaa7]::placeholder{color:var(--pse-ink-faint)}.pse-note-field[data-v-ab3fbaa7]:focus{border-color:var(--pse-brand);box-shadow:0 0 0 3px var(--pse-brand-ring);background-color:#fff;outline:none}.pse-note-field[data-v-ab3fbaa7]:disabled{color:var(--pse-ink-soft);cursor:default}.pse-note-field-waiting[data-v-ab3fbaa7]{resize:none;flex-direction:column;justify-content:center;gap:9px;display:flex}.pse-note-shimmer[data-v-ab3fbaa7]{background-color:var(--pse-line);border-radius:5px;height:10px;animation:1.4s ease-in-out infinite pse-note-pulse-ab3fbaa7}.pse-note-shimmer-short[data-v-ab3fbaa7]{width:62%;animation-delay:.2s}@keyframes pse-note-pulse-ab3fbaa7{50%{opacity:.45}}.pse-note-actions[data-v-ab3fbaa7]{gap:8px;margin-top:10px;display:flex}.pse-note-btn[data-v-ab3fbaa7]{background-color:var(--pse-brand-ink);min-width:0;height:36px;font:inherit;color:#fff;white-space:nowrap;text-overflow:ellipsis;cursor:pointer;border:1px solid #0000;border-radius:10px;flex:1;padding:0 12px;font-size:13px;font-weight:650;transition:background-color .15s,border-color .15s,color .15s;overflow:hidden}.pse-note-btn[data-v-ab3fbaa7]:hover:not(:disabled){background-color:var(--pse-brand-ink-strong)}.pse-note-btn[data-v-ab3fbaa7]:focus{outline:none}.pse-note-btn[data-v-ab3fbaa7]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-note-btn[data-v-ab3fbaa7]:disabled{color:#fff;cursor:not-allowed;background-color:#dfe6e2}.pse-note-btn-quiet[data-v-ab3fbaa7]{border-color:var(--pse-line);color:var(--pse-ink-soft);background-color:#fff}.pse-note-btn-quiet[data-v-ab3fbaa7]:hover:not(:disabled){border-color:var(--pse-brand);background-color:var(--pse-brand-soft);color:var(--pse-brand-ink)}.pse-note-btn-quiet[data-v-ab3fbaa7]:disabled{border-color:var(--pse-line);color:var(--pse-ink-faint);background-color:#fff}@media (prefers-reduced-motion:reduce){.pse-note-collapse[data-v-ab3fbaa7],.pse-note-collapse-inner[data-v-ab3fbaa7],.pse-note-chevron[data-v-ab3fbaa7]{transition:none}.pse-note-spinner[data-v-ab3fbaa7]{animation:1.4s ease-in-out infinite pse-note-pulse-ab3fbaa7}.pse-note-alert[data-v-ab3fbaa7]{background-color:#e2a02e3d;border-color:#b47614bf;animation:none}.pse-note-shimmer[data-v-ab3fbaa7]{animation:none}}.pse-rack-lead[data-v-76779723]{color:var(--pse-ink-soft);margin:0 0 16px;font-size:13px;line-height:1.45}.pse-rack[data-v-76779723]{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;display:grid}.pse-rack-column[data-v-76779723]{flex-direction:column;gap:7px;min-width:0;display:flex}.pse-rack-letter[data-v-76779723]{letter-spacing:.1em;text-align:center;color:var(--pse-ink-faint);font-size:11px;font-weight:700}.pse-rack-bays[data-v-76779723]{border:1px solid var(--pse-line);background-color:var(--pse-well);border-radius:14px;grid-template-rows:repeat(2,1fr);grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;height:232px;padding:7px;display:grid}.pse-rack-bays.is-rows-1 .pse-rack-bay[data-v-76779723]{grid-row:span 2}.pse-rack-bay[data-v-76779723]{border:1px solid var(--pse-line);min-width:0;font:inherit;color:var(--pse-ink-soft);cursor:pointer;background-color:#fff;border-radius:10px;flex-direction:column;justify-content:center;align-items:center;gap:3px;padding:4px;transition:border-color .15s,background-color .15s,color .15s,box-shadow .15s;display:flex}.pse-rack-bay[data-v-76779723]:hover{border-color:var(--pse-brand);background-color:var(--pse-brand-soft);color:var(--pse-brand-ink)}.pse-rack-bay[data-v-76779723]:focus{outline:none}.pse-rack-bay[data-v-76779723]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-rack-bay-label[data-v-76779723]{font-variant-numeric:tabular-nums;font-size:15px;font-weight:700;line-height:1.1}.pse-rack-bay-note[data-v-76779723]{text-align:center;opacity:.8;font-size:10px;font-weight:600;line-height:1.2}.pse-rack-bay.is-taken[data-v-76779723]{border-color:var(--pse-attention-line-soft);background-color:var(--pse-attention-soft);color:var(--pse-attention-ink)}.pse-rack-bay.is-current[data-v-76779723]{border-color:var(--pse-brand-ink);background-color:var(--pse-brand-ink);color:#fff}.pse-rack-bay.is-current[data-v-76779723]:hover{background-color:var(--pse-brand-ink-strong);color:#fff}@media (width<=720px){.pse-rack[data-v-76779723]{grid-template-columns:repeat(2,minmax(0,1fr))}}.pse-slotpanel[data-v-025f11c3]{text-align:left}.pse-slotpanel-card[data-v-025f11c3]{border:1px solid var(--pse-line);background-color:#fff;border-radius:14px;overflow:hidden;box-shadow:0 1px 2px #1430210a}.pse-slotpanel-head[data-v-025f11c3]{border:0;border-bottom:1px solid var(--pse-line);background-color:var(--pse-well);width:100%;min-height:42px;font:inherit;text-align:left;cursor:pointer;align-items:center;gap:9px;padding:7px 14px;transition:background-color .15s,border-color .15s;display:flex}.pse-slotpanel-head[aria-expanded=false][data-v-025f11c3],.pse-slotpanel-head.is-plain[data-v-025f11c3]{border-bottom-color:#0000}.pse-slotpanel-head.is-plain[data-v-025f11c3]{cursor:default}.pse-slotpanel-head[data-v-025f11c3]:not(.is-plain):hover{background-color:var(--pse-brand-soft)}.pse-slotpanel-head[data-v-025f11c3]:focus{outline:none}.pse-slotpanel-head[data-v-025f11c3]:focus-visible{box-shadow:inset 0 0 0 2px var(--pse-brand-ring);outline:none}.pse-slotpanel-icon[data-v-025f11c3]{color:var(--pse-ink-faint);flex:none;font-size:18px}.pse-slotpanel-title[data-v-025f11c3]{letter-spacing:.06em;text-transform:uppercase;min-width:0;color:var(--pse-ink-faint);flex:1;margin:0;font-size:10.5px;font-weight:650;line-height:1.6}.pse-slotpanel-summary[data-v-025f11c3]{flex-wrap:wrap;flex:none;justify-content:flex-end;gap:5px;display:flex}.pse-slotpanel-empty[data-v-025f11c3]{color:var(--pse-ink-faint);flex:none;font-size:11.5px;font-weight:550}.pse-slotpanel-spinner[data-v-025f11c3]{border:2px solid var(--pse-line);border-top-color:var(--pse-brand);border-radius:50%;flex:none;width:13px;height:13px;animation:.7s linear infinite pse-slotpanel-spin-025f11c3}@keyframes pse-slotpanel-spin-025f11c3{to{transform:rotate(360deg)}}.pse-slotpanel-chevron[data-v-025f11c3]{color:var(--pse-ink-faint);flex:none;font-size:19px;transition:transform .28s}.pse-slotpanel-chevron.is-open[data-v-025f11c3]{transform:rotate(180deg)}.pse-slotpanel-collapse[data-v-025f11c3]{grid-template-rows:0fr;transition:grid-template-rows .28s cubic-bezier(.33,1,.68,1);display:grid}.pse-slotpanel-collapse.is-open[data-v-025f11c3]{grid-template-rows:1fr}.pse-slotpanel-collapse-inner[data-v-025f11c3]{opacity:0;min-height:0;transition:opacity .2s;overflow:hidden}.pse-slotpanel-collapse.is-open .pse-slotpanel-collapse-inner[data-v-025f11c3]{opacity:1;transition-delay:60ms}.pse-slotpanel-body[data-v-025f11c3]{flex-direction:column;gap:12px;padding:12px 14px 14px;display:flex}.pse-slotpanel-block[data-v-025f11c3]{flex-direction:column;align-items:flex-start;gap:6px;display:flex}.pse-slotpanel-caption[data-v-025f11c3]{letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);font-size:10.5px;font-weight:650}.pse-slotpanel-lines[data-v-025f11c3]{flex-direction:column;gap:6px;width:100%;margin:0;padding:0;list-style:none;display:flex}.pse-slotpanel-line[data-v-025f11c3]{align-items:center;gap:12px;display:flex}.pse-slotpanel-line-name[data-v-025f11c3]{white-space:nowrap;text-overflow:ellipsis;min-width:0;color:var(--pse-ink);flex:1;font-size:13px;overflow:hidden}.pse-slotpanel-hint[data-v-025f11c3]{color:var(--pse-ink-soft);margin:0;font-size:12px;line-height:1.45}@media (prefers-reduced-motion:reduce){.pse-slotpanel-collapse[data-v-025f11c3],.pse-slotpanel-collapse-inner[data-v-025f11c3],.pse-slotpanel-chevron[data-v-025f11c3]{transition:none}.pse-slotpanel-spinner[data-v-025f11c3]{animation:none}}.pse-rescard[data-v-b187fc81]{border:1px solid var(--pse-line);background-color:#fff;border-radius:16px;transition:border-color .15s,box-shadow .15s;overflow:hidden}.pse-rescard+.pse-rescard[data-v-b187fc81]{margin-top:10px}.pse-rescard[data-v-b187fc81]:not(.is-incomplete):hover{border-color:var(--pse-brand);box-shadow:0 1px 2px #1430210a,0 14px 30px -24px #14302180}.pse-rescard-head[data-v-b187fc81]{background-color:var(--pse-well);border-bottom:1px solid var(--pse-line);align-items:center;gap:20px;padding:13px 16px;display:flex}.pse-rescard-id[data-v-b187fc81]{flex:none;min-width:108px}.pse-rescard-number[data-v-b187fc81]{font-variant-numeric:tabular-nums;color:var(--pse-ink);font-size:17px;font-weight:700;line-height:1.2;display:block}.pse-rescard-reference[data-v-b187fc81]{font-variant-numeric:tabular-nums;color:var(--pse-ink-soft);margin-top:1px;font-size:12px;display:block}.pse-rescard-facts[data-v-b187fc81]{flex:1;gap:26px;min-width:0;margin:0;display:flex}.pse-rescard-fact[data-v-b187fc81]{min-width:0}.pse-rescard-fact dt[data-v-b187fc81]{letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);margin:0;font-size:10.5px;font-weight:650}.pse-rescard-fact dd[data-v-b187fc81]{white-space:nowrap;text-overflow:ellipsis;color:var(--pse-ink);margin:2px 0 0;font-size:13.5px;font-weight:600;overflow:hidden}.pse-rescard-open[data-v-b187fc81]{background-color:var(--pse-brand-ink);height:36px;font:inherit;color:#fff;cursor:pointer;border:0;border-radius:10px;flex:none;align-items:center;gap:2px;padding:0 10px 0 15px;font-size:13.5px;font-weight:650;transition:background-color .15s;display:inline-flex}.pse-rescard-open[data-v-b187fc81]:hover{background-color:var(--pse-brand-ink-strong)}.pse-rescard-open[data-v-b187fc81]:focus{outline:none}.pse-rescard-open[data-v-b187fc81]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-rescard-open-icon[data-v-b187fc81]{font-size:18px}.pse-rescard-products[data-v-b187fc81]{overflow-x:auto}.pse-rescard-amount[data-v-b187fc81]{font-variant-numeric:tabular-nums;white-space:nowrap;border-radius:8px;padding:2px 9px;font-size:13px;font-weight:600;display:inline-block}.pse-table tbody tr.is-short td[data-v-b187fc81]{background-color:var(--pse-attention-wash-strong);border-top-color:var(--pse-attention-line-soft)}.pse-table tbody tr.is-short .pse-rescard-amount[data-v-b187fc81]{color:var(--pse-attention-ink);font-weight:700}.pse-rescard-aside[data-v-b187fc81]{border-top:1px solid var(--pse-line);flex-direction:column;gap:10px;padding:14px 16px;display:flex}@media (width<=720px){.pse-rescard-head[data-v-b187fc81]{flex-wrap:wrap;gap:12px 20px}.pse-rescard-facts[data-v-b187fc81]{flex-basis:100%;order:1;gap:18px}.pse-rescard-open[data-v-b187fc81]{margin-left:auto}}.pse-row[data-v-31ebb75c]{border-top:1px solid var(--pse-line);grid-template-columns:auto minmax(0,1.4fr) minmax(0,1fr) auto;align-items:center;gap:16px;padding:11px 16px;font-size:14px;transition:background-color .15s;display:grid}.pse-row[data-v-31ebb75c]:first-child{border-top:0}.pse-row[data-v-31ebb75c]:hover{background-color:var(--pse-well)}.pse-row-number[data-v-31ebb75c]{font-variant-numeric:tabular-nums;color:var(--pse-ink);font-weight:650}.pse-row-customer[data-v-31ebb75c],.pse-row-reference-text[data-v-31ebb75c]{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.pse-row-customer[data-v-31ebb75c]{color:var(--pse-ink)}.pse-row-reference[data-v-31ebb75c]{font-variant-numeric:tabular-nums;color:var(--pse-ink-soft);align-items:center;gap:8px;font-size:13px;display:flex}.pse-row-tag[data-v-31ebb75c]{background-color:var(--pse-attention-soft);font-variant-numeric:normal;white-space:nowrap;color:var(--pse-attention-ink);border-radius:999px;flex:none;padding:2px 8px;font-size:11.5px;font-weight:650}.pse-row-open[data-v-31ebb75c]{border:1px solid var(--pse-line);height:32px;font:inherit;color:var(--pse-ink-soft);cursor:pointer;background-color:#fff;border-radius:9px;align-items:center;gap:2px;padding:0 8px 0 12px;font-size:13px;font-weight:650;transition:border-color .15s,background-color .15s,color .15s;display:inline-flex}.pse-row:hover .pse-row-open[data-v-31ebb75c]{border-color:var(--pse-brand);background-color:var(--pse-brand-soft);color:var(--pse-brand-ink)}.pse-row-open[data-v-31ebb75c]:focus{outline:none}.pse-row-open[data-v-31ebb75c]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-row-open-icon[data-v-31ebb75c]{font-size:18px}.pse-row-state[data-v-31ebb75c]{white-space:nowrap;border-radius:999px;align-items:center;gap:7px;padding:4px 11px;font-size:12.5px;font-weight:650;display:inline-flex}.pse-row-mark[data-v-31ebb75c]{background-color:currentColor;border-radius:50%;flex:none;width:7px;height:7px}.pse-row-state.is-queued[data-v-31ebb75c]{background-color:var(--pse-well);color:var(--pse-ink-faint)}.pse-row-state.is-stopped[data-v-31ebb75c]{background-color:var(--pse-well);color:var(--pse-ink-soft)}.pse-row-state.is-busy[data-v-31ebb75c]{color:#8a5a10;background-color:#e2a02e29}.pse-row-state.is-busy .pse-row-mark[data-v-31ebb75c]{animation:1.6s ease-in-out infinite pse-row-pulse-31ebb75c}@keyframes pse-row-pulse-31ebb75c{50%{opacity:.3}}.pse-row-state.is-done[data-v-31ebb75c]{background-color:var(--pse-brand-soft);color:var(--pse-brand-ink)}.pse-row-state.is-failed[data-v-31ebb75c]{background-color:var(--pse-alert-soft);color:var(--pse-alert-ink)}.pse-row.is-failed[data-v-31ebb75c]{background-color:var(--pse-alert-wash)}@media (prefers-reduced-motion:reduce){.pse-row-state.is-busy .pse-row-mark[data-v-31ebb75c]{animation:none}}@media (width<=720px){.pse-row[data-v-31ebb75c]{grid-template-columns:auto minmax(0,1fr) auto;gap:12px}.pse-row-reference[data-v-31ebb75c]{display:none}}.pse-mc[data-v-61d631cb]{border:1px solid var(--pse-line);background-color:var(--pse-well);border-radius:14px;margin-bottom:12px;padding:15px 17px;transition:border-color .2s,background-color .2s}.pse-mc.is-running[data-v-61d631cb]{background-color:#e2a02e12;border-color:#e2a02e66}.pse-mc.is-done[data-v-61d631cb]{border-color:var(--pse-brand);background-color:var(--pse-brand-soft)}.pse-mc.is-stopped[data-v-61d631cb]{border-color:var(--pse-alert-soft);background-color:var(--pse-alert-wash)}.pse-mc.is-stopped .pse-mc-icon[data-v-61d631cb]{border-color:var(--pse-alert-soft);color:var(--pse-alert-ink)}.pse-mc.is-stopped .pse-mc-progress-fill[data-v-61d631cb]{background-color:var(--pse-alert)}.pse-mc-head[data-v-61d631cb]{align-items:center;gap:13px;display:flex}.pse-mc-icon[data-v-61d631cb]{border:1px solid var(--pse-line);width:36px;height:36px;color:var(--pse-brand-ink);background-color:#fff;border-radius:11px;flex:none;justify-content:center;align-items:center;display:flex}.pse-mc.is-running .pse-mc-icon[data-v-61d631cb]{color:#8a5a10;border-color:#e2a02e66}.pse-mc-titles[data-v-61d631cb]{flex:1;min-width:0}.pse-mc-title[data-v-61d631cb]{color:var(--pse-ink);margin:0;font-size:14.5px;font-weight:650;line-height:1.3}.pse-mc-subtitle[data-v-61d631cb]{color:var(--pse-ink-soft);margin:3px 0 0;font-size:12.5px;line-height:1.4}.pse-mc-controls[data-v-61d631cb]{flex:none;align-items:center;gap:10px;display:flex}.pse-mc-stepper[data-v-61d631cb]{border:1px solid var(--pse-line);background-color:#fff;border-radius:11px;align-items:center;height:40px;display:flex;overflow:hidden}.pse-mc-step[data-v-61d631cb]{width:34px;height:100%;font:inherit;color:var(--pse-ink-soft);cursor:pointer;background-color:#0000;border:0;padding:0;font-size:17px;line-height:1;transition:background-color .15s,color .15s}.pse-mc-step[data-v-61d631cb]:hover:not(:disabled){background-color:var(--pse-brand-soft);color:var(--pse-brand-ink)}.pse-mc-step[data-v-61d631cb]:disabled{color:var(--pse-line);cursor:not-allowed}.pse-mc-step[data-v-61d631cb]:focus{outline:none}.pse-mc-step[data-v-61d631cb]:focus-visible{box-shadow:inset 0 0 0 2px var(--pse-brand-ring);outline:none}.pse-mc-amount[data-v-61d631cb]{border:0;border-left:1px solid var(--pse-line);border-right:1px solid var(--pse-line);width:46px;height:100%;font:inherit;font-variant-numeric:tabular-nums;text-align:center;color:var(--pse-ink);background-color:#0000;padding:0;font-size:15px;font-weight:650}.pse-mc-amount[data-v-61d631cb]:focus{background-color:var(--pse-brand-soft);outline:none}.pse-mc-amount[data-v-61d631cb]::-webkit-inner-spin-button{appearance:none;margin:0}.pse-mc-amount[data-v-61d631cb]::-webkit-outer-spin-button{appearance:none;margin:0}.pse-mc-start[data-v-61d631cb]{flex:none}.pse-mc-tally[data-v-61d631cb]{flex:none;align-items:baseline;gap:6px;display:flex}.pse-mc-tally-count[data-v-61d631cb]{font-variant-numeric:tabular-nums;color:var(--pse-ink);font-size:20px;font-weight:700;line-height:1}.pse-mc-tally-of[data-v-61d631cb]{color:var(--pse-ink-faint);font-size:14px;font-weight:650}.pse-mc-tally-label[data-v-61d631cb]{color:var(--pse-ink-soft);font-size:12px}.pse-mc-progress[data-v-61d631cb]{background-color:#142b2214;border-radius:999px;height:6px;margin-top:13px;overflow:hidden}.pse-mc-progress-fill[data-v-61d631cb]{background-color:var(--pse-brand);border-radius:999px;height:100%;transition:width .4s cubic-bezier(.2,.9,.3,1)}@media (width<=720px){.pse-mc.is-stopped[data-v-61d631cb]{border-color:var(--pse-alert-soft);background-color:var(--pse-alert-wash)}.pse-mc.is-stopped .pse-mc-icon[data-v-61d631cb]{border-color:var(--pse-alert-soft);color:var(--pse-alert-ink)}.pse-mc.is-stopped .pse-mc-progress-fill[data-v-61d631cb]{background-color:var(--pse-alert)}.pse-mc-head[data-v-61d631cb]{flex-wrap:wrap}.pse-mc-titles[data-v-61d631cb]{flex-basis:100%;order:-1}.pse-mc-controls[data-v-61d631cb],.pse-mc-tally[data-v-61d631cb]{margin-left:auto}}.pse-found[data-v-120793a6]{border:1px solid var(--pse-line);background-color:var(--pse-well);border-radius:14px;align-items:center;gap:16px;margin-bottom:20px;padding:14px 16px;display:flex}.pse-found-image[data-v-120793a6]{border:1px solid var(--pse-line);background-color:#fff;border-radius:11px;flex:none;justify-content:center;align-items:center;width:58px;height:58px;display:flex;overflow:hidden}.pse-found-image img[data-v-120793a6]{object-fit:contain;max-width:100%;max-height:100%}.pse-found-text[data-v-120793a6]{flex:1;min-width:0}.pse-found-name[data-v-120793a6]{color:var(--pse-ink);margin:0;font-size:15.5px;font-weight:650;line-height:1.3}.pse-found-barcode[data-v-120793a6]{font-variant-numeric:tabular-nums;color:var(--pse-ink-soft);margin:3px 0 0;font-size:13px}.pse-found-count[data-v-120793a6]{flex:none;align-items:baseline;gap:6px;display:flex}.pse-found-count-number[data-v-120793a6]{font-variant-numeric:tabular-nums;color:var(--pse-brand-ink);font-size:22px;font-weight:700;line-height:1}.pse-found-count-label[data-v-120793a6]{color:var(--pse-ink-soft);font-size:12.5px}.pse-countdown[data-v-120793a6]{border:1px solid var(--pse-brand);background-color:var(--pse-brand-soft);color:var(--pse-brand-ink);border-radius:12px;align-items:center;gap:9px;margin:0 0 20px;padding:11px 14px;font-size:13.5px;font-weight:600;display:flex}.pse-countdown-mark[data-v-120793a6]{background-color:var(--pse-brand);border-radius:50%;flex:none;width:8px;height:8px;animation:1s ease-in-out infinite pse-countdown-tick-120793a6}@keyframes pse-countdown-tick-120793a6{50%{opacity:.25}}@media (prefers-reduced-motion:reduce){.pse-countdown-mark[data-v-120793a6]{animation:none}}.pse-group+.pse-group[data-v-120793a6]{margin-top:26px}.pse-group-head[data-v-120793a6]{margin-bottom:10px}.pse-group-title[data-v-120793a6]{letter-spacing:.02em;color:var(--pse-ink);align-items:center;gap:8px;margin:0;font-size:14px;font-weight:650;display:flex}.pse-group-count[data-v-120793a6]{background-color:var(--pse-brand-soft);font-variant-numeric:tabular-nums;min-width:22px;height:20px;color:var(--pse-brand-ink);border-radius:999px;justify-content:center;align-items:center;padding:0 7px;font-size:12px;font-weight:700;display:inline-flex}.pse-group-note[data-v-120793a6]{color:var(--pse-ink-soft);margin:4px 0 0;font-size:12.5px;line-height:1.45}.pse-rows[data-v-120793a6]{border:1px solid var(--pse-line);background-color:#fff;border-radius:14px;overflow:hidden}.pse-panel[data-v-2ad9890a]{flex-direction:column;gap:18px;min-width:0;display:flex}.pse-panel-head[data-v-2ad9890a]{align-items:center;gap:12px;display:flex}.pse-panel-icon[data-v-2ad9890a]{background-color:var(--pse-brand-soft);width:38px;height:38px;color:var(--pse-brand-ink);border-radius:11px;flex:none;justify-content:center;align-items:center;display:flex}.pse-panel-text[data-v-2ad9890a]{min-width:0}.pse-panel-title[data-v-2ad9890a]{color:var(--pse-ink);margin:0;font-size:16px;font-weight:650;line-height:1.3}.pse-panel-subtitle[data-v-2ad9890a]{color:var(--pse-ink-soft);margin:2px 0 0;font-size:12.5px;line-height:1.4}.pse-field[data-v-e35ea7a8]{cursor:text;margin:0;display:block}.pse-field-label[data-v-e35ea7a8]{letter-spacing:.07em;text-transform:uppercase;color:var(--pse-ink-soft);margin-bottom:7px;font-size:11px;font-weight:650;display:block}.pse-field-shell[data-v-e35ea7a8]{display:block}.pse-field-shell[data-v-e35ea7a8] .pse-input{box-sizing:border-box;border:1px solid var(--pse-line);background-color:var(--pse-well);width:100%;height:48px;font:inherit;color:var(--pse-ink);border-radius:12px;margin:0;padding:0 15px;font-size:15px;transition:border-color .15s,background-color .15s,box-shadow .15s;display:block}.pse-field-shell[data-v-e35ea7a8] .pse-input::placeholder{color:var(--pse-ink-faint)}.pse-field-shell[data-v-e35ea7a8] .pse-input:-webkit-autofill{-webkit-text-fill-color:var(--pse-ink);box-shadow:0 0 0 100px var(--pse-well) inset}.pse-field-shell[data-v-e35ea7a8] .pse-input:-webkit-autofill:hover{-webkit-text-fill-color:var(--pse-ink);box-shadow:0 0 0 100px var(--pse-well) inset}.pse-field-shell[data-v-e35ea7a8] .pse-input:focus{border-color:var(--pse-brand);box-shadow:0 0 0 3px var(--pse-brand-ring);background-color:#fff;outline:none}.pse-field-shell[data-v-e35ea7a8] .pse-input:-webkit-autofill:focus{box-shadow:0 0 0 100px #fff inset, 0 0 0 3px var(--pse-brand-ring)}.pse-notice[data-v-0438713d]{border:1px solid var(--pse-line);text-align:left;background-color:#fff;border-radius:14px;align-items:flex-start;gap:12px;padding:14px 16px;display:flex;box-shadow:0 1px 2px #1430210a,0 14px 30px -26px #14302173}.pse-notice-icon[data-v-0438713d]{border-radius:10px;flex:none;justify-content:center;align-items:center;width:32px;height:32px;display:flex}.pse-notice.is-notice .pse-notice-icon[data-v-0438713d]{background-color:var(--pse-attention-soft);color:var(--pse-attention-ink)}.pse-notice.is-alert .pse-notice-icon[data-v-0438713d]{background-color:var(--pse-alert-soft);color:var(--pse-alert-ink)}.pse-notice-text[data-v-0438713d]{min-width:0;padding-top:4px;display:block}.pse-notice-title[data-v-0438713d]{color:var(--pse-ink);font-size:14px;font-weight:650;line-height:1.35;display:block}.pse-notice-detail[data-v-0438713d]{color:var(--pse-ink-soft);margin-top:2px;font-size:12.5px;line-height:1.45;display:block}.pse-notice-close[data-v-0438713d]{width:28px;height:28px;color:var(--pse-ink-faint);cursor:pointer;background:0 0;border:0;border-radius:8px;flex:none;justify-content:center;align-items:center;margin-left:auto;padding:0;transition:background-color .15s,color .15s;display:flex}.pse-notice-close[data-v-0438713d]:hover{background-color:var(--pse-well);color:var(--pse-ink)}.pse-notice-close[data-v-0438713d]:focus{outline:none}.pse-notice-close[data-v-0438713d]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-resume[data-v-ead5c402]{border:1px solid var(--pse-line);width:100%;font:inherit;text-align:left;color:var(--pse-ink);cursor:pointer;background-color:#fff;border-radius:14px;align-items:center;gap:13px;margin:0;padding:13px 16px;transition:border-color .15s,box-shadow .15s,transform .15s;display:flex}.pse-resume[data-v-ead5c402]:hover:not(:disabled){border-color:var(--pse-brand);transform:translateY(-1px);box-shadow:0 6px 18px -12px #14302180}.pse-resume[data-v-ead5c402]:focus{outline:none}.pse-resume[data-v-ead5c402]:focus-visible{border-color:var(--pse-brand);box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-resume[data-v-ead5c402]:disabled{background-color:var(--pse-well);color:var(--pse-ink-faint);cursor:not-allowed}.pse-resume-icon[data-v-ead5c402]{background-color:var(--pse-brand-soft);width:34px;height:34px;color:var(--pse-brand-ink);border-radius:10px;flex:none;justify-content:center;align-items:center;display:flex}.pse-resume:disabled .pse-resume-icon[data-v-ead5c402]{color:var(--pse-ink-faint);background-color:#1430210d}.pse-resume-text[data-v-ead5c402]{flex-direction:column;gap:2px;min-width:0;margin-right:auto;display:flex}.pse-resume-label[data-v-ead5c402]{font-size:13px;font-weight:600;line-height:1.3}.pse-resume-number[data-v-ead5c402]{color:var(--pse-ink-soft);font-variant-numeric:tabular-nums;font-size:12px;line-height:1.3}.pse-resume:disabled .pse-resume-number[data-v-ead5c402]{color:var(--pse-ink-faint)}.pse-resume-chevron[data-v-ead5c402]{color:var(--pse-ink-faint);flex:none;transition:transform .15s,color .15s}.pse-resume:hover:not(:disabled) .pse-resume-chevron[data-v-ead5c402]{color:var(--pse-brand-ink);transform:translate(2px)}.pse-picker-intro[data-v-585a06fb]{color:var(--pse-ink-soft);margin:0 0 16px;font-size:13.5px;line-height:1.45}.pse-picker-list[data-v-585a06fb]{flex-direction:column;gap:8px;margin:0;padding:0;list-style:none;display:flex}.pse-picker-row[data-v-585a06fb]{border:1px solid var(--pse-line);width:100%;font:inherit;text-align:left;color:var(--pse-ink);cursor:pointer;background-color:#fff;border-radius:12px;align-items:center;gap:12px;padding:11px 13px;transition:border-color .15s,background-color .15s;display:flex}.pse-picker-row[data-v-585a06fb]:hover:not(:disabled){border-color:var(--pse-brand);background-color:var(--pse-well)}.pse-picker-row[data-v-585a06fb]:disabled{opacity:.55;cursor:default}.pse-picker-row[data-v-585a06fb]:focus{outline:none}.pse-picker-row[data-v-585a06fb]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-picker-what[data-v-585a06fb]{flex-direction:column;flex:auto;gap:2px;min-width:0;display:flex}.pse-picker-barcode[data-v-585a06fb]{font-variant-numeric:tabular-nums;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:650;overflow:hidden}.pse-picker-carrier[data-v-585a06fb]{color:var(--pse-ink-faint);font-size:12px}.pse-picker-icon[data-v-585a06fb]{color:var(--pse-brand-ink);flex:none;font-size:18px}.pse-picker-spinner[data-v-585a06fb]{border:2px solid var(--pse-line);border-top-color:var(--pse-brand);border-radius:50%;flex:none;width:14px;height:14px;animation:.7s linear infinite pse-picker-spin-585a06fb}@keyframes pse-picker-spin-585a06fb{to{transform:rotate(360deg)}}.pse-history[data-v-0f4a5614]{border:1px solid var(--pse-line);background-color:var(--pse-well);border-radius:20px;flex-direction:column;align-self:start;min-width:0;max-height:460px;padding:18px 8px 8px 18px;display:flex}.pse-history-head[data-v-0f4a5614]{align-items:flex-start;gap:11px;margin-bottom:14px;padding-right:10px;display:flex}.pse-history-icon[data-v-0f4a5614]{background-color:var(--pse-brand-soft);width:32px;height:32px;color:var(--pse-brand-ink);border-radius:10px;flex:none;justify-content:center;align-items:center;display:flex}.pse-history-text[data-v-0f4a5614]{min-width:0;margin-right:auto}.pse-history-title[data-v-0f4a5614]{color:var(--pse-ink);margin:0;font-size:15px;font-weight:650;line-height:1.3}.pse-history-subtitle[data-v-0f4a5614]{color:var(--pse-ink-soft);margin:1px 0 0;font-size:12px;line-height:1.4}.pse-history-clear[data-v-0f4a5614]{font:inherit;color:var(--pse-ink-faint);cursor:pointer;background:0 0;border:0;border-radius:8px;flex:none;margin:0;padding:5px 9px;font-size:12px;font-weight:600;transition:background-color .15s,color .15s}.pse-history-clear[data-v-0f4a5614]:hover{color:var(--pse-ink-soft);background-color:#1430210d}.pse-history-clear[data-v-0f4a5614]:focus{outline:none}.pse-history-clear[data-v-0f4a5614]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-history-list[data-v-0f4a5614]{scrollbar-width:thin;scrollbar-color:var(--pse-line) transparent;flex-direction:column;gap:6px;min-height:0;margin:0;padding:4px 8px 10px 0;list-style:none;display:flex;overflow-y:auto;-webkit-mask-image:linear-gradient(#000 calc(100% - 18px),#0000);mask-image:linear-gradient(#000 calc(100% - 18px),#0000)}.pse-history-item[data-v-0f4a5614]{align-items:stretch;gap:6px;display:flex}.pse-history-print[data-v-0f4a5614]{width:38px;color:var(--pse-ink-faint);cursor:pointer;opacity:.7;background-color:#fff;border:1px solid #0000;border-radius:12px;flex:none;justify-content:center;align-items:center;transition:border-color .15s,color .15s,opacity .15s;display:flex}.pse-history-item:hover .pse-history-print[data-v-0f4a5614]{opacity:1}.pse-history-print[data-v-0f4a5614]:hover:not(:disabled){border-color:var(--pse-brand);color:var(--pse-brand-ink)}.pse-history-print[data-v-0f4a5614]:disabled{opacity:.4;cursor:default}.pse-history-print-icon[data-v-0f4a5614]{font-size:17px}.pse-history-spinner[data-v-0f4a5614]{border:2px solid var(--pse-line);border-top-color:var(--pse-brand);border-radius:50%;width:13px;height:13px;animation:.7s linear infinite pse-history-spin-0f4a5614}@keyframes pse-history-spin-0f4a5614{to{transform:rotate(360deg)}}.pse-history-row[data-v-0f4a5614]{width:100%;font:inherit;text-align:left;color:var(--pse-ink);cursor:pointer;background-color:#fff;border:1px solid #0000;border-radius:12px;align-items:center;gap:11px;margin:0;padding:9px 11px;transition:border-color .15s,box-shadow .15s,transform .15s;display:flex}.pse-history-row[data-v-0f4a5614]:hover{border-color:var(--pse-brand);transform:translateY(-1px);box-shadow:0 6px 16px -12px #14302180}.pse-history-row[data-v-0f4a5614]:focus{outline:none}.pse-history-row[data-v-0f4a5614]:focus-visible{border-color:var(--pse-brand);box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-history-marker[data-v-0f4a5614]{background-color:var(--pse-brand);border-radius:2px;flex:none;align-self:stretch;width:3px}.pse-history-row-failed .pse-history-marker[data-v-0f4a5614]{background-color:var(--pse-alert)}.pse-history-body[data-v-0f4a5614]{flex-direction:column;gap:2px;min-width:0;margin-right:auto;display:flex}.pse-history-number[data-v-0f4a5614]{font-variant-numeric:tabular-nums;font-size:13.5px;font-weight:600;line-height:1.3}.pse-history-customer[data-v-0f4a5614]{color:var(--pse-ink);white-space:nowrap;text-overflow:ellipsis;font-size:12.5px;line-height:1.35;overflow:hidden}.pse-history-meta[data-v-0f4a5614]{color:var(--pse-ink-soft);align-items:center;gap:5px;font-size:11.5px;line-height:1.4;display:flex}.pse-history-dot[data-v-0f4a5614]{color:var(--pse-ink-faint)}.pse-history-badge[data-v-0f4a5614]{background-color:var(--pse-alert-soft);letter-spacing:.01em;color:var(--pse-alert-ink);border-radius:999px;padding:1px 6px;font-size:10.5px;font-weight:650}.pse-history-add[data-v-0f4a5614]{color:var(--pse-ink-faint);opacity:.7;flex:none;transition:color .15s,opacity .15s}.pse-history-row:hover .pse-history-add[data-v-0f4a5614]{color:var(--pse-brand-ink);opacity:1}@media (width<=1120px){.pse-history[data-v-0f4a5614]{max-height:300px}}.pse-search[data-v-149f9886]{box-sizing:border-box;width:100%;color:var(--pse-ink);text-align:left;margin:28px auto 56px;padding:0 24px}.pse-search[data-v-149f9886] *{box-sizing:border-box}.pse-messages[data-v-149f9886]:empty{display:none}.pse-search[data-v-149f9886] .pse-notice{margin-bottom:18px}.pse-layout[data-v-149f9886]{max-width:980px;margin:0 auto;display:grid}.pse-layout-history[data-v-149f9886]{grid-template-columns:minmax(0,1fr) 322px;gap:20px;max-width:1300px}.pse-main[data-v-149f9886]{min-width:0}.pse-card[data-v-149f9886]{border:1px solid var(--pse-line);background-color:#fff;border-radius:20px;grid-template-columns:1fr auto 1fr;gap:34px;padding:30px 34px;display:grid;box-shadow:0 1px 2px #1430210a,0 18px 40px -28px #14302173}.pse-card-split[data-v-149f9886]{background-color:var(--pse-line);width:1px}.pse-form[data-v-149f9886]{flex-direction:column;flex:1;gap:18px;margin:0;display:flex}.pse-submit[data-v-149f9886]{background-color:var(--pse-brand-ink);width:100%;height:48px;font:inherit;color:#fff;cursor:pointer;border:0;border-radius:12px;justify-content:center;align-items:center;gap:9px;margin:0;padding:0 18px;font-size:14.5px;font-weight:650;transition:background-color .15s,box-shadow .15s,transform .15s;display:flex}.pse-submit-end[data-v-149f9886]{margin-top:auto}.pse-submit[data-v-149f9886]:hover:not(:disabled){background-color:var(--pse-brand-ink-strong);transform:translateY(-1px);box-shadow:0 10px 22px -14px #143021cc}.pse-submit[data-v-149f9886]:active:not(:disabled){box-shadow:none;transform:translateY(0)}.pse-submit[data-v-149f9886]:focus{outline:none}.pse-submit[data-v-149f9886]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-submit[data-v-149f9886]:disabled{color:#fff;cursor:not-allowed;background-color:#cfdbd4}.pse-spinner[data-v-149f9886]{border:2px solid #fff6;border-top-color:#fff;border-radius:50%;flex:none;width:15px;height:15px;animation:.7s linear infinite pse-spin-149f9886}@keyframes pse-spin-149f9886{to{transform:rotate(360deg)}}.pse-resume-row[data-v-149f9886]{grid-template-columns:1fr 1fr;gap:14px;margin-top:18px;display:grid}@media (width<=1120px){.pse-layout-history[data-v-149f9886]{grid-template-columns:minmax(0,1fr);max-width:980px}}@media (width<=860px){.pse-search[data-v-149f9886]{padding:0 16px}.pse-card[data-v-149f9886]{grid-template-columns:1fr;gap:26px;padding:26px 22px}.pse-card-split[data-v-149f9886]{width:auto;height:1px}.pse-submit-end[data-v-149f9886]{margin-top:0}.pse-resume-row[data-v-149f9886]{grid-template-columns:1fr}}.pse-loading[data-v-38d33d98]{box-sizing:border-box;min-height:calc(100vh - 200px);color:var(--pse-ink);text-align:left;justify-content:center;align-items:center;padding:48px 24px;display:flex}.pse-loading-card[data-v-38d33d98]{border:1px solid var(--pse-line);background-color:#fff;border-radius:20px;align-items:center;gap:16px;width:100%;max-width:420px;padding:24px 26px;display:flex;box-shadow:0 1px 2px #1430210a,0 18px 40px -28px #14302173}.pse-loading-spinner[data-v-38d33d98]{border:3px solid var(--pse-brand-ring);border-top-color:var(--pse-brand);border-radius:50%;flex:none;width:28px;height:28px;animation:.7s linear infinite pse-loading-spin-38d33d98}@keyframes pse-loading-spin-38d33d98{to{transform:rotate(360deg)}}.pse-loading-text[data-v-38d33d98]{min-width:0}.pse-loading-title[data-v-38d33d98]{color:var(--pse-ink);margin:0;font-size:16px;font-weight:650;line-height:1.3}.pse-loading-subtitle[data-v-38d33d98]{color:var(--pse-ink-soft);margin:3px 0 0;font-size:12.5px;line-height:1.4}@media (prefers-reduced-motion:reduce){.pse-loading-spinner[data-v-38d33d98]{animation-duration:1.6s}}@media (width<=860px){.pse-loading[data-v-38d33d98]{padding:32px 16px}}.pse-slotcard[data-v-7e6e3d84]{border:1px solid var(--pse-line);text-align:left;background-color:#fff;border-radius:14px;overflow:hidden;box-shadow:0 1px 2px #1430210a}.pse-slotcard-head[data-v-7e6e3d84]{border-bottom:1px solid var(--pse-line);background-color:var(--pse-well);align-items:center;gap:9px;padding:10px 14px;display:flex}.pse-slotcard-spinner[data-v-7e6e3d84]{border:2px solid var(--pse-line);border-top-color:var(--pse-brand);border-radius:50%;flex:none;width:13px;height:13px;margin-left:auto;animation:.7s linear infinite pse-slotcard-spin-7e6e3d84}@keyframes pse-slotcard-spin-7e6e3d84{to{transform:rotate(360deg)}}.pse-slot-chip .pse-slot-chip-empty[data-v-7e6e3d84]:only-child{opacity:.75}.pse-slotcard-icon[data-v-7e6e3d84]{color:var(--pse-ink-faint);flex:none;font-size:18px}.pse-slotcard-title[data-v-7e6e3d84]{letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);margin:0;font-size:10.5px;font-weight:650;line-height:1.6}.pse-slotcard-body[data-v-7e6e3d84]{padding:12px 14px 14px}.pse-slotcard-caption[data-v-7e6e3d84]{letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);margin-bottom:6px;font-size:10.5px;font-weight:650;line-height:1.6;display:block}.pse-slotcard-caption.is-spaced[data-v-7e6e3d84]{border-top:1px solid var(--pse-line);margin-top:14px;padding-top:12px}.pse-slotcard-list[data-v-7e6e3d84]{flex-wrap:wrap;gap:6px;display:flex}.pse-slotcard-hint[data-v-7e6e3d84]{color:var(--pse-ink-faint);margin:9px 0 0;font-size:12px;line-height:1.4}.pse-raaplijst[data-v-b128cb53]{border:1px solid var(--pse-line);width:100%;font:inherit;color:var(--pse-ink);cursor:pointer;background-color:#fff;border-radius:10px;justify-content:center;align-items:center;gap:7px;margin-top:13px;padding:9px 12px;font-size:13px;font-weight:600;line-height:1.2;transition:background-color .15s,border-color .15s;display:flex}.pse-raaplijst[data-v-b128cb53]:hover:not(:disabled){border-color:var(--pse-brand);background-color:var(--pse-well)}.pse-raaplijst[data-v-b128cb53]:disabled{opacity:.55;cursor:default}.pse-raaplijst[data-v-b128cb53]:focus{outline:none}.pse-raaplijst[data-v-b128cb53]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-raaplijst-icon[data-v-b128cb53]{color:var(--pse-brand-ink);font-size:17px}.pse-raaplijst-spinner[data-v-b128cb53]{border:2px solid var(--pse-line);border-top-color:var(--pse-brand);border-radius:50%;flex:none;width:13px;height:13px;animation:.7s linear infinite pse-raaplijst-spin-b128cb53}@keyframes pse-raaplijst-spin-b128cb53{to{transform:rotate(360deg)}}.pse-sidebar[data-v-c2a51d0e]{box-sizing:border-box;text-align:left;color:var(--pse-ink);flex-direction:column;gap:14px;display:flex}.pse-sidebar[data-v-c2a51d0e] *{box-sizing:border-box}.pse-sidebar-card[data-v-c2a51d0e]{border:1px solid var(--pse-line);background-color:#fff;border-radius:16px;padding:18px 18px 20px;box-shadow:0 1px 2px #1430210a,0 18px 40px -30px #14302173}.pse-sidebar-head[data-v-c2a51d0e]{border-bottom:1px solid var(--pse-line);margin-bottom:14px;padding-bottom:14px}.pse-sidebar-heading-row[data-v-c2a51d0e]{align-items:center;gap:4px;display:flex}.pse-sidebar-heading[data-v-c2a51d0e]{min-width:0;color:var(--pse-ink);margin:0;font-size:19px;font-weight:700;line-height:1.25}.pse-sidebar-chips[data-v-c2a51d0e]{flex-wrap:wrap;gap:6px;margin-top:10px;display:flex}.pse-sidebar-chip[data-v-c2a51d0e]{border:1px solid var(--pse-brand-ring);background-color:var(--pse-brand-soft);color:var(--pse-brand-ink);border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:650;line-height:1.5}.pse-sidebar-rows[data-v-c2a51d0e]{grid-template-columns:minmax(0,1fr);margin:0;display:grid}.pse-sidebar-label[data-v-c2a51d0e]{letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);margin:0;font-size:10.5px;font-weight:650;line-height:1.6}.pse-sidebar-value[data-v-c2a51d0e]{color:var(--pse-ink);overflow-wrap:anywhere;align-items:baseline;gap:6px;margin:2px 0 11px;font-size:13.5px;font-weight:550;line-height:1.35;display:flex}.pse-sidebar-value[data-v-c2a51d0e]:last-child{margin-bottom:0}.pse-sidebar-value-text[data-v-c2a51d0e]{overflow-wrap:anywhere;min-width:0}.pse-sidebar-address[data-v-c2a51d0e]{border-top:1px solid var(--pse-line);margin-top:16px;padding-top:14px}.pse-sidebar-address-body[data-v-c2a51d0e]{color:var(--pse-ink);flex-direction:column;margin:7px 0 0;font-size:13.5px;font-weight:550;line-height:1.45;display:flex}.pse-advice-banner[data-v-efedbac6]{border:1px solid var(--pse-attention-line-soft);background-color:var(--pse-attention-soft);text-align:left;color:var(--pse-attention-ink);border-radius:14px;align-items:flex-start;gap:12px;margin:0 0 14px;padding:12px 16px;display:flex}.pse-advice-banner-icon[data-v-efedbac6]{flex:none;margin-top:1px;font-size:22px}.pse-advice-banner-text[data-v-efedbac6]{min-width:0}.pse-advice-banner-title[data-v-efedbac6]{flex-wrap:wrap;align-items:baseline;gap:2px 10px;margin:0;font-size:15px;font-weight:700;line-height:1.35;display:flex}.pse-advice-banner-against[data-v-efedbac6]{opacity:.85;font-size:12.5px;font-weight:600}.pse-advice-banner-detail[data-v-efedbac6]{overflow-wrap:anywhere;margin:3px 0 0;font-size:13px;font-weight:500;line-height:1.45}.pse-advice-banner-flag[data-v-efedbac6]{align-items:flex-start;gap:5px;margin-top:6px;font-weight:650;display:flex}.pse-advice-banner-flag-icon[data-v-efedbac6]{flex:none;font-size:16px}.pse-advice-quiet[data-v-efedbac6]{text-align:left;color:var(--pse-ink-faint);align-items:center;gap:6px;margin:0 0 12px;font-size:12px;line-height:1.4;display:flex}.pse-advice-quiet-icon[data-v-efedbac6]{flex:none;font-size:15px}.pse-pickup-point-warning[data-v-27e8848c]{border:1px solid var(--pse-alert);background-color:var(--pse-alert-soft);text-align:left;color:var(--pse-alert-ink);border-radius:14px;align-items:flex-start;gap:12px;margin:0 0 14px;padding:12px 16px;display:flex}.pse-pickup-point-warning-icon[data-v-27e8848c]{flex:none;margin-top:1px;font-size:22px}.pse-pickup-point-warning-title[data-v-27e8848c]{margin:0;font-size:15px;font-weight:700;line-height:1.35}.pse-pickup-point-warning-detail[data-v-27e8848c]{overflow-wrap:anywhere;margin:3px 0 0;font-size:13px;font-weight:500;line-height:1.45}.pse-image[data-v-367f2428]{border:1px solid var(--pse-line);background-color:#fff;border-radius:14px;justify-content:center;align-items:center;padding:24px;display:flex}.pse-image-photo[data-v-367f2428]{object-fit:contain;width:100%;max-width:460px;height:46vh;min-height:260px;display:block}.pse-products[data-v-5bb4d57c]{box-sizing:border-box;color:var(--pse-ink);text-align:left;margin-bottom:26px}.pse-products[data-v-5bb4d57c] *{box-sizing:border-box}.pse-count[data-v-5bb4d57c]{font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--pse-ink);border-radius:8px;padding:3px 9px;font-size:13px;font-weight:600;display:inline-block}.pse-count-warn[data-v-5bb4d57c],.pse-count-alert[data-v-5bb4d57c]{animation:2.4s ease-in-out infinite pse-count-breathe-5bb4d57c}.pse-count-warn[data-v-5bb4d57c]{color:#8a5a10;background-color:#e2a02e2e}.pse-count-alert[data-v-5bb4d57c]{color:#a3372c;background-color:#b03a2e1f}@keyframes pse-count-breathe-5bb4d57c{50%{background-color:#e2a02e6b}}.pse-count-alert[data-v-5bb4d57c]{animation-name:pse-count-breathe-alert-5bb4d57c}@keyframes pse-count-breathe-alert-5bb4d57c{50%{background-color:#b03a2e4d}}.pse-count-resolved[data-v-5bb4d57c]{background-color:var(--pse-brand-soft);color:var(--pse-brand-ink)}.pse-mark[data-v-5bb4d57c]{vertical-align:middle;font-size:21px}.pse-mark-done[data-v-5bb4d57c]{color:var(--pse-brand)}.pse-mark-open[data-v-5bb4d57c]{color:var(--pse-ink-faint)}.pse-skeleton-row td[data-v-5bb4d57c]{height:58px}.pse-skeleton-cell[data-v-5bb4d57c]{background-color:var(--pse-line);border-radius:6px;height:12px;animation:1.4s ease-in-out infinite pse-products-pulse-5bb4d57c;display:block}@keyframes pse-products-pulse-5bb4d57c{50%{opacity:.45}}.pse-products-hint[data-v-5bb4d57c]{border:1px solid var(--pse-brand-ring);background-color:var(--pse-brand-soft);color:var(--pse-brand-ink);border-radius:12px;align-items:center;gap:8px;margin:12px 0 0;padding:10px 13px;font-size:13px;font-weight:550;line-height:1.4;display:flex}.pse-products-hint-icon[data-v-5bb4d57c]{flex:none;font-size:18px}@media (prefers-reduced-motion:reduce){.pse-skeleton-cell[data-v-5bb4d57c],.pse-count-warn[data-v-5bb4d57c],.pse-count-alert[data-v-5bb4d57c]{animation:none}}.pse-pickup-lead[data-v-095d747a]{text-align:left;margin:0 0 .9rem;font-size:1rem;line-height:1.45}.pse-pickup-facts[data-v-095d747a]{text-align:left;grid-template-columns:auto minmax(0,1fr);gap:.25rem .9rem;margin:0;font-size:.9rem;display:grid}.pse-pickup-facts dt[data-v-095d747a]{color:var(--pse-ink-soft)}.pse-pickup-facts dd[data-v-095d747a]{margin:0;font-weight:600}.pse-bin-labels[data-v-d83aa205]{text-align:left;width:100%;margin:18px 0 4px}.pse-bin-labels-title[data-v-d83aa205]{letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);margin:0 0 8px;font-size:11px;font-weight:650}.pse-bin-labels-list[data-v-d83aa205]{margin:0 0 14px;padding:0;list-style:none}.pse-bin-labels-line[data-v-d83aa205]{border-top:1px solid var(--pse-line);align-items:flex-start;gap:10px;padding:9px 0;display:flex}.pse-bin-labels-icon[data-v-d83aa205]{color:var(--pse-ink-faint);flex:none;font-size:20px}.pse-bin-labels-line.is-done .pse-bin-labels-icon[data-v-d83aa205]{color:var(--pse-brand)}.pse-bin-labels-line.is-failed .pse-bin-labels-icon[data-v-d83aa205],.pse-bin-labels-line.is-failed .pse-bin-labels-status[data-v-d83aa205]{color:var(--pse-alert-ink)}.pse-bin-labels-text[data-v-d83aa205]{flex-direction:column;gap:1px;min-width:0;display:flex}.pse-bin-labels-name[data-v-d83aa205]{color:var(--pse-ink);font-size:14px;font-weight:650}.pse-bin-labels-status[data-v-d83aa205]{color:var(--pse-ink-soft);font-size:12.5px;line-height:1.4}.pse-done[data-v-2834e9d3]{box-sizing:border-box;min-height:calc(100vh - 260px);color:var(--pse-ink);text-align:left;justify-content:center;align-items:center;padding:48px 24px;display:flex}.pse-done[data-v-2834e9d3] *{box-sizing:border-box}.pse-done-card[data-v-2834e9d3]{border:1px solid var(--pse-line);text-align:center;background-color:#fff;border-radius:20px;flex-direction:column;align-items:center;width:100%;max-width:460px;padding:34px 34px 30px;display:flex;box-shadow:0 1px 2px #1430210a,0 18px 40px -28px #14302173}.pse-done-mark[data-v-2834e9d3]{background-color:var(--pse-brand-soft);width:62px;height:62px;color:var(--pse-brand-ink);border-radius:50%;justify-content:center;align-items:center;margin-bottom:18px;display:flex}.pse-done.is-detailed[data-v-2834e9d3]{align-items:flex-start;min-height:0;padding-top:32px}.pse-done-layout[data-v-2834e9d3]{justify-content:center;align-items:flex-start;gap:20px;width:100%;display:flex}.pse-done-side[data-v-2834e9d3],.pse-done-parcels-column[data-v-2834e9d3]{text-align:left;flex-direction:column;flex:0 340px;gap:14px;min-width:0;display:flex}.pse-done-layout>.pse-done-card[data-v-2834e9d3]{flex:460px}.pse-done-side[data-v-2834e9d3] .pse-sidebar{width:100%}.pse-done-parcels[data-v-2834e9d3]{border:1px solid var(--pse-line);background-color:#fff;border-radius:20px;padding:18px 20px 20px;box-shadow:0 1px 2px #1430210a,0 18px 40px -28px #14302173}.pse-done-parcels-title[data-v-2834e9d3]{letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-soft);margin:0 0 12px;font-size:12px;font-weight:700}.pse-done-parcel+.pse-done-parcel[data-v-2834e9d3]{border-top:1px solid var(--pse-line);margin-top:14px;padding-top:14px}.pse-done-parcel-name[data-v-2834e9d3]{color:var(--pse-ink);margin:0;font-size:14.5px;font-weight:700}.pse-done-parcel-fields[data-v-2834e9d3]{grid-template-columns:auto minmax(0,1fr);gap:2px 10px;margin:10px 0 0;font-size:12.5px;line-height:1.45;display:grid}.pse-done-parcel-fields dt[data-v-2834e9d3]{color:var(--pse-ink-faint)}.pse-done-parcel-fields dd[data-v-2834e9d3]{color:var(--pse-ink);overflow-wrap:anywhere;margin:0}.pse-done-parcel-lines[data-v-2834e9d3]{margin:12px 0 0;padding:0;list-style:none}.pse-done-parcel-lines li[data-v-2834e9d3]{background-color:var(--pse-well);border-radius:10px;gap:10px;padding:8px 10px;font-size:12.5px;line-height:1.4;display:flex}.pse-done-parcel-lines li+li[data-v-2834e9d3]{margin-top:6px}.pse-done-parcel-amount[data-v-2834e9d3]{font-variant-numeric:tabular-nums;color:var(--pse-brand-ink);flex:none;font-weight:700}.pse-done-parcel-product[data-v-2834e9d3]{flex-direction:column;min-width:0;display:flex}.pse-done-parcel-product-name[data-v-2834e9d3]{color:var(--pse-ink);overflow-wrap:anywhere}.pse-done-parcel-barcode[data-v-2834e9d3]{font-variant-numeric:tabular-nums;color:var(--pse-ink-faint);font-size:12px}.pse-done-card.is-failed[data-v-2834e9d3]{border-color:var(--pse-alert-soft)}.pse-done-mark.is-failed[data-v-2834e9d3]{background-color:var(--pse-alert-soft);color:var(--pse-alert-ink)}.pse-done-card.is-failed[data-v-2834e9d3]{max-width:560px}.pse-done-card.is-failed .pse-done-number[data-v-2834e9d3]{color:var(--pse-alert-ink)}.pse-done-card.is-failed .pse-done-text[data-v-2834e9d3]{max-width:46ch}.pse-done-failures[data-v-2834e9d3]{text-align:left;width:100%;margin:18px 0 0;padding:0;list-style:none}.pse-done-failure[data-v-2834e9d3]{border:1px solid var(--pse-alert-soft);border-left:3px solid var(--pse-alert);background-color:var(--pse-alert-wash);border-radius:12px;padding:12px 14px}.pse-done-failure+.pse-done-failure[data-v-2834e9d3]{margin-top:8px}.pse-done-failure-step[data-v-2834e9d3]{color:var(--pse-alert-ink);font-size:13.5px;font-weight:650;line-height:1.35;display:block}.pse-done-failure-detail[data-v-2834e9d3]{color:var(--pse-ink-soft);overflow-wrap:anywhere;margin-top:4px;font-size:13px;line-height:1.5;display:block}.pse-done-actions[data-v-2834e9d3]{gap:10px;width:100%;margin-top:22px;display:flex}.pse-done-actions .pse-done-button[data-v-2834e9d3]{margin-top:0}.pse-done-button.is-quiet[data-v-2834e9d3]{border:1px solid var(--pse-line);color:var(--pse-ink-soft);background-color:#fff}.pse-done-button.is-quiet[data-v-2834e9d3]:hover{border-color:var(--pse-ink-faint);background-color:var(--pse-well);color:var(--pse-ink);box-shadow:none}.pse-done-mark.is-working[data-v-2834e9d3]{background-color:var(--pse-well)}.pse-done-spinner[data-v-2834e9d3]{border:3px solid var(--pse-brand-ring);border-top-color:var(--pse-brand);border-radius:50%;width:26px;height:26px;animation:.7s linear infinite pse-done-spin-2834e9d3}@keyframes pse-done-spin-2834e9d3{to{transform:rotate(360deg)}}.pse-done-title[data-v-2834e9d3]{color:var(--pse-ink);margin:0;font-size:20px;font-weight:700;line-height:1.25}.pse-done-number[data-v-2834e9d3]{font-variant-numeric:tabular-nums;letter-spacing:.01em;color:var(--pse-brand-ink);justify-content:center;margin:8px 0 0;font-size:26px;font-weight:700;line-height:1.1}.pse-done-text[data-v-2834e9d3]{max-width:34ch;color:var(--pse-ink-soft);margin:12px 0 0;font-size:13.5px;line-height:1.5}.pse-done-flyer[data-v-2834e9d3]{background-color:var(--pse-attention-soft);text-align:center;color:var(--pse-attention-ink);border-radius:12px;margin:16px 0 0;padding:11px 14px;font-size:14.5px;font-weight:650;line-height:1.4}.pse-done-button[data-v-2834e9d3]{background-color:var(--pse-brand-ink);width:100%;height:48px;font:inherit;color:#fff;cursor:pointer;border:0;border-radius:12px;margin-top:22px;padding:0 18px;font-size:14.5px;font-weight:650;transition:background-color .15s,box-shadow .15s,transform .15s}.pse-done-button[data-v-2834e9d3]:hover{background-color:var(--pse-brand-ink-strong);transform:translateY(-1px);box-shadow:0 10px 22px -14px #143021cc}.pse-done-button[data-v-2834e9d3]:active{box-shadow:none;transform:translateY(0)}.pse-done-button[data-v-2834e9d3]:focus{outline:none}.pse-done-button[data-v-2834e9d3]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}@media (prefers-reduced-motion:reduce){.pse-done-spinner[data-v-2834e9d3]{animation-duration:1.6s}}@media (width<=1200px){.pse-done-layout[data-v-2834e9d3]{flex-direction:column;align-items:center}.pse-done-layout>.pse-done-card[data-v-2834e9d3]{flex:none;order:-1;width:100%}.pse-done-side[data-v-2834e9d3],.pse-done-parcels-column[data-v-2834e9d3]{flex:none;width:100%;max-width:560px}}@media (width<=860px){.pse-done[data-v-2834e9d3]{padding:32px 16px}.pse-done-actions[data-v-2834e9d3]{flex-direction:column}.pse-done-card[data-v-2834e9d3]{padding:28px 22px 24px}}.pse-products[data-v-77facacc]{box-sizing:border-box;color:var(--pse-ink);text-align:left;margin-bottom:26px}.pse-products[data-v-77facacc] *{box-sizing:border-box}.pse-products-note[data-v-77facacc]{color:var(--pse-ink-faint);flex:none;font-size:12px}.pse-cell-quantity[data-v-77facacc]{font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:600}.pse-back-row[data-v-29aa4ab2]{text-align:left;justify-content:flex-end;margin-bottom:10px;display:flex}.pse-reprint[data-v-7ce2449e]{border:1px solid var(--pse-line);font:inherit;color:var(--pse-ink);cursor:pointer;background-color:#fff;border-radius:9px;align-items:center;gap:6px;padding:5px 11px;font-size:12.5px;font-weight:600;line-height:1.2;transition:background-color .15s,border-color .15s;display:inline-flex}.pse-reprint[data-v-7ce2449e]:hover:not(:disabled){border-color:var(--pse-brand);background-color:var(--pse-well)}.pse-reprint[data-v-7ce2449e]:disabled{opacity:.55;cursor:default}.pse-reprint[data-v-7ce2449e]:focus{outline:none}.pse-reprint[data-v-7ce2449e]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-reprint-icon[data-v-7ce2449e]{color:var(--pse-brand-ink);font-size:16px}.pse-reprint-spinner[data-v-7ce2449e]{border:2px solid var(--pse-line);border-top-color:var(--pse-brand);border-radius:50%;flex:none;width:12px;height:12px;animation:.7s linear infinite pse-reprint-spin-7ce2449e}@keyframes pse-reprint-spin-7ce2449e{to{transform:rotate(360deg)}}.pse-header[data-v-895c5c8c]{box-sizing:border-box;text-align:left;border-bottom:1px solid var(--pse-line);background-color:#fff;width:100%}@media (display-mode:window-controls-overlay){.pse-header[data-v-895c5c8c]{-webkit-app-region:drag;app-region:drag}.pse-header-inner[data-v-895c5c8c]{min-height:env(titlebar-area-height,0px);padding-top:4px;padding-bottom:4px}.pse-header-logo[data-v-895c5c8c]{height:24px}.pse-header-link[data-v-895c5c8c],.pse-header-logo[data-v-895c5c8c]{-webkit-app-region:no-drag;app-region:no-drag}}.pse-header-inner[data-v-895c5c8c]{box-sizing:border-box;align-items:center;max-width:980px;margin:0 auto;padding:16px 24px;display:flex}.pse-header-link[data-v-895c5c8c]{border-radius:10px;margin:-6px -8px;padding:6px 8px;display:inline-flex}.pse-header-link[data-v-895c5c8c]:focus{outline:none}.pse-header-link[data-v-895c5c8c]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-header-logo[data-v-895c5c8c]{width:auto;height:34px;display:block}@media (width<=860px){.pse-header-inner[data-v-895c5c8c]{padding:14px 16px}.pse-header-logo[data-v-895c5c8c]{height:28px}}.pse-settings-update[data-v-fa2143bc],.pse-settings-update[data-v-fa2143bc]:hover,.pse-settings-update[data-v-fa2143bc]:focus,.pse-settings-update[data-v-fa2143bc]:active,.pse-settings-update[data-v-fa2143bc]:visited{color:#fff;align-items:center;gap:8px;margin-bottom:9px;text-decoration:none;display:inline-flex}.pse-settings-update-icon[data-v-fa2143bc]{font-size:18px}.pse-settings-update-status[data-v-fa2143bc]{color:var(--pse-ink);margin-top:7px;font-weight:600;display:block}.pse-settings-switch[data-v-fa2143bc]{border:1px solid var(--pse-line);background-color:var(--pse-well);cursor:pointer;border-radius:13px;align-items:flex-start;gap:11px;padding:13px 14px;display:flex;margin:0 0 34px!important}.pse-settings-checkbox[data-v-fa2143bc]{width:17px;height:17px;accent-color:var(--pse-brand-ink);cursor:pointer;flex:none;margin:1px 0 0}.pse-settings-switch-text[data-v-fa2143bc]{min-width:0}.pse-settings-switch-title[data-v-fa2143bc]{color:var(--pse-ink);font-size:14px;font-weight:650;line-height:1.3;display:block}.pse-settings-sound[data-v-fa2143bc]{align-items:stretch;gap:8px;margin-bottom:8px;display:flex}.pse-settings-sound[data-v-fa2143bc]:last-child{margin-bottom:0}.pse-settings-switch-compact[data-v-fa2143bc]{flex:auto;min-width:0;margin:0!important}.pse-settings-listen[data-v-fa2143bc]{border-radius:13px;flex:none;align-items:center;gap:6px;min-width:0;height:auto;padding:0 14px;display:inline-flex}.pse-settings-listen-icon[data-v-fa2143bc]{font-size:18px}.pse-settings-field[data-v-fa2143bc]{margin-bottom:16px}.pse-settings-field[data-v-fa2143bc]:last-child{margin-bottom:0}.pse-settings-group[data-v-fa2143bc]{border-top:1px solid var(--pse-line);margin-top:20px;padding-top:18px}.pse-settings-group-title[data-v-fa2143bc]{color:var(--pse-ink);margin:0 0 14px;font-size:13px;font-weight:650}.pse-settings-masked[data-v-fa2143bc]{-webkit-text-security:disc;text-security:disc}.pse-credentials-intro[data-v-a3fdb084]{align-items:flex-start;gap:13px;margin-bottom:20px;display:flex}.pse-credentials-logo[data-v-a3fdb084]{flex:none;margin-top:1px}.pse-credentials-subtitle[data-v-a3fdb084]{color:var(--pse-ink-soft);margin:0;font-size:13.5px;line-height:1.45}.pse-credentials-field[data-v-a3fdb084]{margin-bottom:16px}.pse-credentials-error[data-v-a3fdb084]{color:#a3372c;background-color:#b03a2e0f;border:1px solid #b03a2e47;border-radius:12px;margin:0 0 14px;padding:11px 13px;font-size:13px;line-height:1.45}.pse-credentials-error-enter-active[data-v-a3fdb084],.pse-credentials-error-leave-active[data-v-a3fdb084]{transition:opacity .15s}.pse-credentials-error-enter-from[data-v-a3fdb084],.pse-credentials-error-leave-to[data-v-a3fdb084]{opacity:0}.pse-credentials-footnote[data-v-a3fdb084]{color:var(--pse-ink-faint);margin:0;font-size:12.5px;line-height:1.4}.pse-credentials-masked[data-v-a3fdb084]{-webkit-text-security:disc;text-security:disc}.pse-credentials-spinner[data-v-a3fdb084]{border:2px solid #fff6;border-top-color:#fff;border-radius:50%;flex:none;width:14px;height:14px;animation:.7s linear infinite pse-credentials-spin-a3fdb084}@keyframes pse-credentials-spin-a3fdb084{to{transform:rotate(360deg)}}.pse-erp-subtitle[data-v-ebdfaa5a]{color:var(--pse-ink-soft);margin:0 0 20px;font-size:13.5px;line-height:1.45}.pse-erp-field[data-v-ebdfaa5a]{margin-bottom:16px}.pse-erp-error[data-v-ebdfaa5a]{color:#a3372c;background-color:#b03a2e0f;border:1px solid #b03a2e47;border-radius:12px;margin:0 0 14px;padding:11px 13px;font-size:13px;line-height:1.45}.pse-erp-error-enter-active[data-v-ebdfaa5a],.pse-erp-error-leave-active[data-v-ebdfaa5a]{transition:opacity .15s}.pse-erp-error-enter-from[data-v-ebdfaa5a],.pse-erp-error-leave-to[data-v-ebdfaa5a]{opacity:0}.pse-erp-spinner[data-v-ebdfaa5a]{border:2px solid #fff6;border-top-color:#fff;border-radius:50%;flex:none;width:14px;height:14px;animation:.7s linear infinite pse-erp-spin-ebdfaa5a}@keyframes pse-erp-spin-ebdfaa5a{to{transform:rotate(360deg)}}.pse-sheet[data-v-7a94320f]{background-color:#1a5c32;flex-direction:column;min-height:0;display:flex;position:relative}.pse-sheet-leaves[data-v-7a94320f]{pointer-events:none;position:absolute;inset:0;overflow:hidden}.pse-sheet-leaf[data-v-7a94320f]{height:auto;display:block;position:absolute}.pse-sheet-leaf.is-frond[data-v-7a94320f]{width:50%}.pse-sheet-leaf.is-fan[data-v-7a94320f]{width:60%}.pse-sheet-leaf.is-frond.is-top[data-v-7a94320f]{top:-12px;left:-22px}.pse-sheet-leaf.is-fan.is-top[data-v-7a94320f]{top:0;right:0;transform:rotate(180deg)}.pse-sheet-leaf.is-fan.is-bottom[data-v-7a94320f]{bottom:0;left:0}.pse-sheet-leaf.is-frond.is-bottom[data-v-7a94320f]{bottom:-12px;right:-22px;transform:rotate(180deg)}.pse-sheet-scroll[data-v-7a94320f]{flex:1;min-height:0;padding:38px 36px;position:relative;overflow-y:auto}.pse-sheet-card[data-v-7a94320f]{text-align:left;color:#26402d;background-color:#ffffffdb;border-radius:22px;padding:34px 32px 24px;position:relative}.pse-sheet-close[data-v-7a94320f]{color:#5b7262;cursor:pointer;background-color:#0000;border:0;border-radius:9px;justify-content:center;align-items:center;width:32px;height:32px;padding:0;transition:background-color .15s,color .15s;display:flex;position:absolute;top:12px;right:12px}.pse-sheet-close[data-v-7a94320f]:hover{color:#26402d;background-color:#1a5c321a}.pse-sheet-close[data-v-7a94320f]:focus{outline:none}.pse-sheet-close[data-v-7a94320f]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-sheet-title[data-v-7a94320f]{letter-spacing:.01em;text-align:center;color:#2f5a36;background-color:#edf6ee;width:fit-content;max-width:100%;margin:0 auto 28px;padding:13px 34px;font-size:25px;font-weight:700;line-height:1.2;box-shadow:4px 4px #2f4a36}.pse-instructions[data-v-7a94320f]{flex-direction:column;gap:17px;margin:0;padding:0;list-style:none;display:flex}.pse-instruction[data-v-7a94320f]{align-items:flex-start;gap:14px;display:flex}.pse-instruction-mark[data-v-7a94320f]{background-color:var(--pse-brand);color:#fff;border-radius:4px;flex:none;justify-content:center;align-items:center;width:34px;height:34px;display:flex}.pse-instruction-text[data-v-7a94320f]{margin:0;padding-top:6px;font-size:14.5px;line-height:1.5}.pse-instruction-title[data-v-7a94320f]{font-weight:700;display:block}.pse-sheet-foot[data-v-7a94320f]{border-top:1px solid #1a5c3229;justify-content:space-between;align-items:center;gap:16px;margin-top:28px;padding-top:20px;display:flex}.pse-sheet-logo[data-v-7a94320f]{width:auto;height:34px;display:block}@media (width<=640px){.pse-sheet-scroll[data-v-7a94320f]{padding:20px 16px}.pse-sheet-card[data-v-7a94320f]{padding:30px 20px 20px}.pse-sheet-title[data-v-7a94320f]{padding:11px 22px;font-size:21px}.pse-sheet-logo[data-v-7a94320f]{height:28px}}.pse-bar[data-v-13beeac1]{--pse-on:#a8dcab;--pse-off:#f5bd74;--pse-ink:#ffffffb8;--pse-ink-strong:#fff;--pse-ink-soft:#ffffff73;--pse-well:#ffffff14;background-color:var(--pse-well);color:var(--pse-ink);white-space:nowrap;vertical-align:middle;border-radius:999px;align-items:center;gap:2px;margin-top:-5px;margin-bottom:-5px;padding:2px;font-family:inherit;font-size:12.5px;line-height:1;display:inline-flex}.pse-bar.is-minimal[data-v-13beeac1]{background-color:#0000;margin:0;padding:0}.pse-bar[data-v-13beeac1],.pse-bar[data-v-13beeac1] *{box-sizing:border-box;line-height:1}.pse-pill[data-v-13beeac1]{font:inherit;color:inherit;cursor:pointer;background-color:#0000;border:0;border-radius:999px;align-items:center;gap:7px;margin:0;padding:5px 11px;font-weight:600;transition:background-color .15s,color .15s;display:inline-flex}.pse-toggle-label[data-v-13beeac1]{text-align:left;min-width:74px;display:inline-block}.pse-pill[data-v-13beeac1]:focus,.pse-pill[data-v-13beeac1]:active{box-shadow:none;outline:none}.pse-pill[data-v-13beeac1]:focus-visible{outline-offset:2px;outline:2px solid}.pse-icon[data-v-13beeac1]{flex:none;width:15px;height:15px}.pse-toggle.is-on[data-v-13beeac1]{color:var(--pse-on);background-color:#a8dcab29}.pse-toggle.is-on[data-v-13beeac1]:hover{background-color:#a8dcab47}.pse-toggle.is-on .pse-icon[data-v-13beeac1]{filter:brightness(0)invert(88%)sepia(19%)saturate(505%)hue-rotate(72deg)brightness(97%)contrast(90%)}.pse-toggle.is-off[data-v-13beeac1]{color:var(--pse-off);background-color:#f5bd7429}.pse-toggle.is-off[data-v-13beeac1]:hover{background-color:#f5bd7447}.pse-toggle.is-off .pse-icon[data-v-13beeac1]{filter:brightness(0)invert(84%)sepia(29%)saturate(958%)hue-rotate(324deg)brightness(101%)contrast(92%)}.pse-install[data-v-13beeac1]{color:var(--pse-ink-strong);background-color:#ffffff24}.pse-install[data-v-13beeac1]:hover{background-color:#ffffff3d}.pse-install .pse-icon[data-v-13beeac1]{filter:brightness(0)invert()}.pse-help[data-v-13beeac1],.pse-settings[data-v-13beeac1]{color:var(--pse-ink)}.pse-help[data-v-13beeac1]:hover,.pse-settings[data-v-13beeac1]:hover{color:var(--pse-ink-strong);background-color:#ffffff24}.pse-help .pse-icon[data-v-13beeac1],.pse-settings .pse-icon[data-v-13beeac1]{filter:brightness(0)invert();opacity:.72;transition:transform .3s,opacity .15s}.pse-help:hover .pse-icon[data-v-13beeac1],.pse-settings:hover .pse-icon[data-v-13beeac1]{opacity:1}.pse-settings:hover .pse-icon[data-v-13beeac1]{transform:rotate(60deg)}.pse-divider[data-v-13beeac1]{opacity:.18;background-color:currentColor;width:1px;height:15px;margin:0 4px}.pse-user[data-v-13beeac1]{align-items:center;gap:6px;padding:0 6px;display:inline-flex}.pse-user-name[data-v-13beeac1]{color:var(--pse-ink-strong);font-weight:600}.pse-dot[data-v-13beeac1]{background-color:var(--pse-on);border-radius:50%;flex:none;width:6px;height:6px;animation:2.6s ease-out infinite pse-dot-pulse-13beeac1}@keyframes pse-dot-pulse-13beeac1{0%{box-shadow:0 0 #a8dcab80}70%{box-shadow:0 0 0 7px #a8dcab00}to{box-shadow:0 0 #a8dcab00}}@media (prefers-reduced-motion:reduce){.pse-dot[data-v-13beeac1]{animation:none;box-shadow:0 0 0 3px #a8dcab33}}.pse-version[data-v-13beeac1]{color:var(--pse-ink-soft);letter-spacing:.04em;text-transform:uppercase;align-items:baseline;gap:5px;padding:0 6px;font-size:10.5px;display:inline-flex}.pse-bar.is-minimal .pse-version[data-v-13beeac1]{padding-left:0}.pse-version-number[data-v-13beeac1]{font-variant-numeric:tabular-nums;letter-spacing:.02em}.pse-update[data-v-13beeac1]{letter-spacing:.04em;color:var(--pse-off);white-space:nowrap;background-color:#f5bd742e;border-radius:999px;align-self:center;align-items:center;gap:5px;padding:2px 8px;font-size:10px;font-weight:700;text-decoration:none;transition:background-color .15s,color .15s;display:inline-flex}.pse-update[data-v-13beeac1]:hover{color:#ffe1bb;background-color:#f5bd744d}.pse-update[data-v-13beeac1]:focus{outline:none}.pse-update[data-v-13beeac1]:focus-visible{outline:none;box-shadow:0 0 0 2px #f5bd7499}.pse-update-dot[data-v-13beeac1]{background-color:currentColor;border-radius:50%;flex:none;width:5px;height:5px}@media (width<=991px){.pse-bar:not(.is-minimal) .pse-brand[data-v-13beeac1]{display:none}}@media (width<=767px){.pse-help-label[data-v-13beeac1],.pse-settings-label[data-v-13beeac1]{display:none}.pse-install-label[data-v-13beeac1]{font-size:0}.pse-install-label[data-v-13beeac1]:after{content:\"App\";font-size:12.5px}}.pse-login[data-v-9fa45462]{box-sizing:border-box;min-height:calc(100vh - 200px);color:var(--pse-ink);text-align:left;justify-content:center;align-items:center;padding:48px 24px;display:flex}.pse-login[data-v-9fa45462] *{box-sizing:border-box}.pse-login-card[data-v-9fa45462]{border:1px solid var(--pse-line);background-color:#fff;border-radius:20px;width:100%;max-width:420px;padding:30px 34px;box-shadow:0 1px 2px #1430210a,0 18px 40px -28px #14302173}.pse-login-errors[data-v-9fa45462]:not(:has(.validation-summary-errors)){display:none}.pse-login-errors[data-v-9fa45462] ul{color:#a3372c;background-color:#b03a2e0f;border:1px solid #b03a2e47;border-radius:12px;margin:0;padding:12px 14px;font-size:13px;line-height:1.45;list-style:none}.pse-login[data-v-9fa45462] input[type=number]{appearance:textfield}.pse-login[data-v-9fa45462] input[type=number]::-webkit-outer-spin-button{appearance:none;margin:0}.pse-login[data-v-9fa45462] input[type=number]::-webkit-inner-spin-button{appearance:none;margin:0}.pse-submit[data-v-9fa45462]{background-color:var(--pse-brand-ink);width:100%;height:48px;font:inherit;color:#fff;cursor:pointer;border:0;border-radius:12px;justify-content:center;align-items:center;margin:4px 0 0;padding:0 18px;font-size:14.5px;font-weight:650;transition:background-color .15s,box-shadow .15s,transform .15s;display:flex}.pse-submit[data-v-9fa45462]:hover{background-color:var(--pse-brand-ink-strong);transform:translateY(-1px);box-shadow:0 10px 22px -14px #143021cc}.pse-submit[data-v-9fa45462]:active{box-shadow:none;transform:translateY(0)}.pse-submit[data-v-9fa45462]:focus{outline:none}.pse-submit[data-v-9fa45462]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}@media (width<=860px){.pse-login[data-v-9fa45462]{padding:32px 16px}.pse-login-card[data-v-9fa45462]{padding:26px 22px}}.pse-cvp-status[data-v-c2a17cf7]{--tone:var(--pse-ink-faint);--tone-wash:var(--pse-well);border:1px solid var(--pse-line);text-align:left;background-color:#fff;border-radius:18px;padding:18px 20px}.pse-cvp-status.is-ok[data-v-c2a17cf7]{--tone:var(--pse-brand);--tone-wash:var(--pse-brand-soft)}.pse-cvp-status.is-wait[data-v-c2a17cf7]{--tone:#d99a2b;--tone-wash:var(--pse-attention-soft)}.pse-cvp-status.is-bad[data-v-c2a17cf7]{--tone:var(--pse-alert);--tone-wash:var(--pse-alert-soft)}.pse-cvp-status-head[data-v-c2a17cf7]{background-color:var(--tone-wash);border-radius:13px;align-items:center;gap:12px;padding:12px 14px;display:flex}.pse-cvp-status-dot[data-v-c2a17cf7]{background-color:var(--tone);border-radius:50%;flex:none;width:14px;height:14px;box-shadow:0 0 0 4px #fff}.pse-cvp-status-titles[data-v-c2a17cf7]{flex-direction:column;min-width:0;display:flex}.pse-cvp-status-kicker[data-v-c2a17cf7]{letter-spacing:.07em;text-transform:uppercase;color:var(--pse-ink-soft);font-size:11px;font-weight:650}.pse-cvp-status-machine[data-v-c2a17cf7]{color:var(--pse-ink);font-size:19px;font-weight:700;line-height:1.25}.pse-cvp-status-note[data-v-c2a17cf7]{color:var(--pse-alert-ink);margin:12px 0 0;font-size:13px;line-height:1.45}.pse-cvp-status-rows[data-v-c2a17cf7]{grid-template-columns:auto 1fr;gap:9px 14px;margin:16px 0 0;font-size:13.5px;display:grid}.pse-cvp-status-rows dt[data-v-c2a17cf7]{color:var(--pse-ink-soft);font-weight:500}.pse-cvp-status-rows dd[data-v-c2a17cf7]{text-align:right;color:var(--pse-ink);margin:0;font-weight:600}.pse-cvp-status-rows dd.is-wait[data-v-c2a17cf7]{color:var(--pse-attention-ink)}.pse-cvp-status-rows dd.is-bad[data-v-c2a17cf7]{color:var(--pse-alert-ink)}.pse-cvp-status-foot[data-v-c2a17cf7]{border-top:1px solid var(--pse-line);color:var(--pse-ink-faint);justify-content:space-between;gap:10px;margin-top:16px;padding-top:12px;font-size:11.5px;display:flex}.pse-cvp[data-v-a40f30ab]{box-sizing:border-box;width:100%;color:var(--pse-ink);text-align:left;margin:28px auto 56px;padding:0 24px}.pse-cvp[data-v-a40f30ab] *{box-sizing:border-box}.pse-cvp-layout[data-v-a40f30ab]{grid-template-columns:minmax(0,1fr) 300px;align-items:start;gap:20px;max-width:1180px;margin:0 auto;display:grid}.pse-cvp-main[data-v-a40f30ab]{flex-direction:column;gap:16px;min-width:0;display:flex}.pse-cvp-card[data-v-a40f30ab]{border:1px solid var(--pse-line);background-color:#fff;border-radius:20px;padding:28px 30px;box-shadow:0 1px 2px #1430210a,0 18px 40px -28px #14302173}.pse-cvp-head[data-v-a40f30ab]{align-items:center;gap:14px;margin-bottom:22px;display:flex}.pse-cvp-icon[data-v-a40f30ab]{background-color:var(--pse-brand-soft);width:44px;height:44px;color:var(--pse-brand-ink);border-radius:13px;flex:none;justify-content:center;align-items:center;display:flex}.pse-cvp-title[data-v-a40f30ab]{color:var(--pse-ink);margin:0;font-size:20px;font-weight:700;line-height:1.25}.pse-cvp-subtitle[data-v-a40f30ab]{color:var(--pse-ink-soft);margin:3px 0 0;font-size:13.5px;line-height:1.45}.pse-cvp-field[data-v-a40f30ab]{cursor:text;margin:0;display:block}.pse-cvp-field-label[data-v-a40f30ab]{letter-spacing:.07em;text-transform:uppercase;color:var(--pse-ink-soft);margin-bottom:8px;font-size:11px;font-weight:650;display:block}.pse-cvp-input[data-v-a40f30ab]{border:1px solid var(--pse-line);background-color:var(--pse-well);width:100%;height:64px;font:inherit;letter-spacing:.02em;color:var(--pse-ink);border-radius:14px;margin:0;padding:0 20px;font-size:22px;font-weight:600;transition:border-color .15s,background-color .15s,box-shadow .15s;display:block}.pse-cvp-input[data-v-a40f30ab]::placeholder{color:var(--pse-ink-faint);font-weight:500}.pse-cvp-input[data-v-a40f30ab]:focus{border-color:var(--pse-brand);box-shadow:0 0 0 4px var(--pse-brand-ring);background-color:#fff;outline:none}.pse-cvp-input[data-v-a40f30ab]:disabled{opacity:.55;cursor:not-allowed}.pse-cvp-queue[data-v-a40f30ab]{color:var(--pse-attention-ink);margin:12px 0 0;font-size:13px}.pse-cvp-result[data-v-a40f30ab]{--tone:var(--pse-ink-faint);--tone-wash:var(--pse-well);--tone-ink:var(--pse-ink);border:1px solid var(--pse-line);border-left:6px solid var(--tone);background-color:#fff;border-radius:18px;padding:22px 26px}.pse-cvp-result.is-busy[data-v-a40f30ab]{--tone:#d99a2b;--tone-ink:var(--pse-attention-ink)}.pse-cvp-result.is-ok[data-v-a40f30ab]{--tone:var(--pse-brand);--tone-wash:var(--pse-brand-soft);--tone-ink:var(--pse-brand-ink-strong);background-color:var(--pse-brand-soft)}.pse-cvp-result.is-wait[data-v-a40f30ab]{--tone:#d99a2b;--tone-ink:var(--pse-attention-ink);background-color:var(--pse-attention-soft)}.pse-cvp-result.is-bad[data-v-a40f30ab]{--tone:var(--pse-alert);--tone-ink:var(--pse-alert-ink);background-color:var(--pse-alert-wash)}.pse-cvp-result-head[data-v-a40f30ab]{letter-spacing:.04em;text-transform:uppercase;color:var(--pse-ink-soft);justify-content:space-between;gap:12px;font-size:12px;font-weight:600;display:flex}.pse-cvp-result-title[data-v-a40f30ab]{color:var(--tone-ink);align-items:center;gap:12px;margin:8px 0 0;font-size:26px;font-weight:700;line-height:1.25;display:flex}.pse-cvp-spinner[data-v-a40f30ab]{border:3px solid #d99a2b4d;border-top-color:#d99a2b;border-radius:50%;flex:none;width:22px;height:22px;animation:.7s linear infinite pse-cvp-spin-a40f30ab}@keyframes pse-cvp-spin-a40f30ab{to{transform:rotate(360deg)}}.pse-cvp-steps[data-v-a40f30ab]{gap:6px;margin:18px 0 0;padding:0;list-style:none;display:flex}.pse-cvp-steps li[data-v-a40f30ab]{border-top:4px solid var(--pse-line);color:var(--pse-ink-faint);flex:1;padding-top:9px;font-size:12px;font-weight:600}.pse-cvp-steps li.is-done[data-v-a40f30ab]{border-top-color:var(--pse-brand);color:var(--pse-brand-ink)}.pse-cvp-steps li.is-active[data-v-a40f30ab]{color:var(--pse-attention-ink);border-top-color:#d99a2b}.pse-cvp-facts[data-v-a40f30ab]{grid-template-columns:auto 1fr;gap:7px 18px;margin:18px 0 0;font-size:15px;display:grid}.pse-cvp-facts dt[data-v-a40f30ab]{color:var(--pse-ink-soft);font-weight:500}.pse-cvp-facts dd[data-v-a40f30ab]{color:var(--pse-ink);overflow-wrap:anywhere;margin:0;font-weight:600}.pse-cvp-mono[data-v-a40f30ab]{font-variant-numeric:tabular-nums;letter-spacing:.03em}.pse-cvp-label[data-v-a40f30ab]{color:var(--pse-attention-ink);background-color:#fff;border-radius:12px;align-items:center;gap:10px;margin:18px 0 0;padding:11px 14px;font-size:15px;font-weight:650;display:flex}.pse-cvp-label.is-ok[data-v-a40f30ab]{color:var(--pse-brand-ink-strong)}.pse-cvp-label.is-bad[data-v-a40f30ab]{color:var(--pse-alert-ink)}.pse-cvp-label-dot[data-v-a40f30ab]{background-color:currentColor;border-radius:50%;flex:none;width:10px;height:10px}.pse-cvp-detail[data-v-a40f30ab]{color:var(--tone-ink);margin:14px 0 0;font-size:15px;font-weight:600}.pse-cvp-held[data-v-a40f30ab]{border:1px solid var(--pse-line);background-color:#fff;border-radius:14px;margin-top:18px;padding:16px 18px}.pse-cvp-held-title[data-v-a40f30ab]{letter-spacing:.04em;text-transform:uppercase;color:var(--pse-ink-soft);margin:0 0 10px;font-size:13px;font-weight:650}.pse-cvp-held-note[data-v-a40f30ab]{color:var(--pse-ink-soft);margin:0;font-size:14px}.pse-cvp-held-list[data-v-a40f30ab]{margin:0;padding:0;list-style:none}.pse-cvp-held-list li[data-v-a40f30ab]{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:10px 0;display:flex}.pse-cvp-held-list li+li[data-v-a40f30ab]{border-top:1px solid var(--pse-line)}.pse-cvp-held-text[data-v-a40f30ab]{min-width:0;color:var(--pse-ink);flex-direction:column;gap:2px;font-size:14px;display:flex}.pse-cvp-held-age[data-v-a40f30ab]{color:var(--pse-ink-faint);font-size:12.5px}.pse-cvp-held-buttons[data-v-a40f30ab]{gap:8px;display:flex}.pse-cvp-held-result[data-v-a40f30ab]{margin:12px 0 0;font-size:14px;font-weight:600}.pse-cvp-held-result.is-ok[data-v-a40f30ab]{color:var(--pse-brand-ink-strong)}.pse-cvp-held-result.is-bad[data-v-a40f30ab]{color:var(--pse-alert-ink)}.pse-cvp-actions[data-v-a40f30ab]{flex-wrap:wrap;gap:10px;margin-top:18px;display:flex}.pse-cvp-button[data-v-a40f30ab]{background-color:var(--pse-brand-ink);height:44px;font:inherit;color:#fff;cursor:pointer;border:0;border-radius:12px;padding:0 18px;font-size:14px;font-weight:650}.pse-cvp-button[data-v-a40f30ab]:hover:not(:disabled){background-color:var(--pse-brand-ink-strong)}.pse-cvp-button[data-v-a40f30ab]:disabled{cursor:not-allowed;background-color:#cfdbd4}.pse-cvp-button.is-quiet[data-v-a40f30ab]{border:1px solid var(--pse-line);color:var(--pse-ink);background-color:#fff}.pse-cvp-button.is-quiet[data-v-a40f30ab]:hover{background-color:var(--pse-well)}.pse-cvp-button[data-v-a40f30ab]:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-cvp-empty[data-v-a40f30ab]{border:1px dashed var(--pse-line);color:var(--pse-ink-faint);border-radius:18px;padding:22px 26px;font-size:14px}.pse-cvp-history[data-v-a40f30ab]{border:1px solid var(--pse-line);background-color:#fff;border-radius:16px;margin:0;padding:6px 0;list-style:none}.pse-cvp-history li[data-v-a40f30ab]{--tone:var(--pse-ink-faint);grid-template-columns:auto auto minmax(0,1fr) auto;align-items:center;gap:12px;padding:9px 18px;font-size:13.5px;display:grid}.pse-cvp-history li+li[data-v-a40f30ab]{border-top:1px solid var(--pse-line)}.pse-cvp-history li.is-ok[data-v-a40f30ab]{--tone:var(--pse-brand)}.pse-cvp-history li.is-wait[data-v-a40f30ab],.pse-cvp-history li.is-busy[data-v-a40f30ab]{--tone:#d99a2b}.pse-cvp-history li.is-bad[data-v-a40f30ab]{--tone:var(--pse-alert)}.pse-cvp-history-dot[data-v-a40f30ab]{background-color:var(--tone);border-radius:50%;width:9px;height:9px}.pse-cvp-history-code[data-v-a40f30ab]{font-variant-numeric:tabular-nums;color:var(--pse-ink);font-weight:650}.pse-cvp-history-text[data-v-a40f30ab]{white-space:nowrap;text-overflow:ellipsis;color:var(--pse-ink-soft);overflow:hidden}.pse-cvp-history-time[data-v-a40f30ab]{font-variant-numeric:tabular-nums;color:var(--pse-ink-faint)}.pse-cvp-count-units[data-v-a40f30ab]{color:var(--pse-ink);align-items:baseline;gap:12px;margin:0;font-size:18px;font-weight:600;line-height:1.3;display:flex}.pse-cvp-count-units strong[data-v-a40f30ab]{font-variant-numeric:tabular-nums;color:var(--pse-brand-ink);flex:none;font-size:44px;font-weight:750;line-height:1}.pse-cvp-count-order[data-v-a40f30ab]{color:var(--pse-ink-soft);margin:6px 0 0;font-size:13.5px}.pse-cvp-count-lead[data-v-a40f30ab]{color:var(--pse-ink);margin:16px 0 0;font-size:14.5px;line-height:1.45}.pse-cvp-count-scanned[data-v-a40f30ab]{color:var(--pse-ink-soft);margin:10px 0 0;font-size:14px}.pse-cvp-count-scanned strong[data-v-a40f30ab]{font-variant-numeric:tabular-nums;color:var(--pse-ink)}.pse-cvp-count-input[data-v-a40f30ab]{height:52px;margin-top:12px;font-size:20px;font-weight:600}.pse-cvp-count-problem[data-v-a40f30ab]{background-color:var(--pse-attention-soft);color:var(--pse-attention-ink);border-radius:10px;margin:10px 0 0;padding:10px 12px;font-size:13.5px;font-weight:600}@media (width<=960px){.pse-cvp[data-v-a40f30ab]{padding:0 16px}.pse-cvp-layout[data-v-a40f30ab]{grid-template-columns:minmax(0,1fr)}.pse-cvp-side[data-v-a40f30ab]{order:-1}}.pse-idle-lead[data-v-86dcdcbd]{color:var(--pse-ink);margin:0 0 8px;font-size:14px;line-height:1.5}.pse-idle-count[data-v-86dcdcbd]{font-variant-numeric:tabular-nums;color:var(--pse-attention-ink)}.pse-idle-hint[data-v-86dcdcbd]{color:var(--pse-ink-soft);margin:0;font-size:13px;line-height:1.45}\n/*$vite$:1*/ ");
	function makeMap(str) {
		const map = Object.create(null);
		for (const key of str.split(",")) map[key] = 1;
		return (val) => val in map;
	}
	var EMPTY_OBJ = {};
	var EMPTY_ARR = [];
	var NOOP = () => {};
	var NO = () => false;
	var isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
	var isModelListener = (key) => key.startsWith("onUpdate:");
	var extend = Object.assign;
	var remove = (arr, el) => {
		const i = arr.indexOf(el);
		if (i > -1) arr.splice(i, 1);
	};
	var hasOwnProperty$1 = Object.prototype.hasOwnProperty;
	var hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
	var isArray = Array.isArray;
	var isMap = (val) => toTypeString(val) === "[object Map]";
	var isSet = (val) => toTypeString(val) === "[object Set]";
	var isDate = (val) => toTypeString(val) === "[object Date]";
	var isFunction = (val) => typeof val === "function";
	var isString = (val) => typeof val === "string";
	var isSymbol = (val) => typeof val === "symbol";
	var isObject = (val) => val !== null && typeof val === "object";
	var isPromise = (val) => {
		return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
	};
	var objectToString = Object.prototype.toString;
	var toTypeString = (value) => objectToString.call(value);
	var toRawType = (value) => {
		return toTypeString(value).slice(8, -1);
	};
	var isPlainObject = (val) => toTypeString(val) === "[object Object]";
	var isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
	var isReservedProp = makeMap(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");
	var cacheStringFunction = (fn) => {
		const cache = Object.create(null);
		return ((str) => {
			return cache[str] || (cache[str] = fn(str));
		});
	};
	var camelizeRE = /-\w/g;
	var camelize = cacheStringFunction((str) => {
		return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
	});
	var hyphenateRE = /\B([A-Z])/g;
	var hyphenate = cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
	var capitalize = cacheStringFunction((str) => {
		return str.charAt(0).toUpperCase() + str.slice(1);
	});
	var toHandlerKey = cacheStringFunction((str) => {
		return str ? `on${capitalize(str)}` : ``;
	});
	var hasChanged = (value, oldValue) => !Object.is(value, oldValue);
	var invokeArrayFns = (fns, ...arg) => {
		for (let i = 0; i < fns.length; i++) fns[i](...arg);
	};
	var def = (obj, key, value, writable = false) => {
		Object.defineProperty(obj, key, {
			configurable: true,
			enumerable: false,
			writable,
			value
		});
	};
	var looseToNumber = (val) => {
		const n = parseFloat(val);
		return isNaN(n) ? val : n;
	};
	var toNumber = (val) => {
		const n = isString(val) ? Number(val) : NaN;
		return isNaN(n) ? val : n;
	};
	var _globalThis;
	var getGlobalThis = () => {
		return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
	};
	function normalizeStyle(value) {
		if (isArray(value)) {
			const res = {};
			for (let i = 0; i < value.length; i++) {
				const item = value[i];
				const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
				if (normalized) for (const key in normalized) res[key] = normalized[key];
			}
			return res;
		} else if (isString(value) || isObject(value)) return value;
	}
	var listDelimiterRE = /;(?![^(]*\))/g;
	var propertyDelimiterRE = /:([^]+)/;
	var styleCommentRE = /\/\*[^]*?\*\//g;
	function parseStringStyle(cssText) {
		const ret = {};
		cssText.replace(styleCommentRE, "").split(listDelimiterRE).forEach((item) => {
			if (item) {
				const tmp = item.split(propertyDelimiterRE);
				tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
			}
		});
		return ret;
	}
	function normalizeClass(value) {
		let res = "";
		if (isString(value)) res = value;
		else if (isArray(value)) for (let i = 0; i < value.length; i++) {
			const normalized = normalizeClass(value[i]);
			if (normalized) res += normalized + " ";
		}
		else if (isObject(value)) {
			for (const name in value) if (value[name]) res += name + " ";
		}
		return res.trim();
	}
	var specialBooleanAttrs = `itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`;
	var isSpecialBooleanAttr = makeMap(specialBooleanAttrs);
	specialBooleanAttrs + "";
	function includeBooleanAttr(value) {
		return !!value || value === "";
	}
	function looseCompareArrays(a, b) {
		if (a.length !== b.length) return false;
		let equal = true;
		for (let i = 0; equal && i < a.length; i++) equal = looseEqual(a[i], b[i]);
		return equal;
	}
	function looseEqual(a, b) {
		if (a === b) return true;
		let aValidType = isDate(a);
		let bValidType = isDate(b);
		if (aValidType || bValidType) return aValidType && bValidType ? a.getTime() === b.getTime() : false;
		aValidType = isSymbol(a);
		bValidType = isSymbol(b);
		if (aValidType || bValidType) return a === b;
		aValidType = isArray(a);
		bValidType = isArray(b);
		if (aValidType || bValidType) return aValidType && bValidType ? looseCompareArrays(a, b) : false;
		aValidType = isObject(a);
		bValidType = isObject(b);
		if (aValidType || bValidType) {
			if (!aValidType || !bValidType) return false;
			if (Object.keys(a).length !== Object.keys(b).length) return false;
			for (const key in a) {
				const aHasKey = a.hasOwnProperty(key);
				const bHasKey = b.hasOwnProperty(key);
				if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key])) return false;
			}
		}
		return String(a) === String(b);
	}
	function looseIndexOf(arr, val) {
		return arr.findIndex((item) => looseEqual(item, val));
	}
	var isRef$1 = (val) => {
		return !!(val && val["__v_isRef"] === true);
	};
	var toDisplayString = (val) => {
		return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
	};
	var replacer = (_key, val) => {
		if (isRef$1(val)) return replacer(_key, val.value);
		else if (isMap(val)) return { [`Map(${val.size})`]: [...val.entries()].reduce((entries, [key, val2], i) => {
			entries[stringifySymbol(key, i) + " =>"] = val2;
			return entries;
		}, {}) };
		else if (isSet(val)) return { [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v)) };
		else if (isSymbol(val)) return stringifySymbol(val);
		else if (isObject(val) && !isArray(val) && !isPlainObject(val)) return String(val);
		return val;
	};
	var stringifySymbol = (v, i = "") => {
		var _a;
		return isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v;
	};
	var activeEffectScope;
	var EffectScope = class {
		constructor(detached = false) {
			this.detached = detached;
			this._active = true;
			this._on = 0;
			this.effects = [];
			this.cleanups = [];
			this._isPaused = false;
			this._warnOnRun = true;
			this.__v_skip = true;
			if (!detached && activeEffectScope) if (activeEffectScope.active) {
				this.parent = activeEffectScope;
				this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(this) - 1;
			} else {
				this._active = false;
				this._warnOnRun = false;
			}
		}
		get active() {
			return this._active;
		}
		pause() {
			if (this._active) {
				this._isPaused = true;
				let i, l;
				if (this.scopes) for (i = 0, l = this.scopes.length; i < l; i++) this.scopes[i].pause();
				for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].pause();
			}
		}
		resume() {
			if (this._active) {
				if (this._isPaused) {
					this._isPaused = false;
					let i, l;
					if (this.scopes) for (i = 0, l = this.scopes.length; i < l; i++) this.scopes[i].resume();
					for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].resume();
				}
			}
		}
		run(fn) {
			if (this._active) {
				const currentEffectScope = activeEffectScope;
				try {
					activeEffectScope = this;
					return fn();
				} finally {
					activeEffectScope = currentEffectScope;
				}
			}
		}
		on() {
			if (++this._on === 1) {
				this.prevScope = activeEffectScope;
				activeEffectScope = this;
			}
		}
		off() {
			if (this._on > 0 && --this._on === 0) {
				if (activeEffectScope === this) activeEffectScope = this.prevScope;
				else {
					let current = activeEffectScope;
					while (current) {
						if (current.prevScope === this) {
							current.prevScope = this.prevScope;
							break;
						}
						current = current.prevScope;
					}
				}
				this.prevScope = void 0;
			}
		}
		stop(fromParent) {
			if (this._active) {
				this._active = false;
				let i, l;
				for (i = 0, l = this.effects.length; i < l; i++) this.effects[i].stop();
				this.effects.length = 0;
				for (i = 0, l = this.cleanups.length; i < l; i++) this.cleanups[i]();
				this.cleanups.length = 0;
				if (this.scopes) {
					for (i = 0, l = this.scopes.length; i < l; i++) this.scopes[i].stop(true);
					this.scopes.length = 0;
				}
				if (!this.detached && this.parent && !fromParent) {
					const last = this.parent.scopes.pop();
					if (last && last !== this) {
						this.parent.scopes[this.index] = last;
						last.index = this.index;
					}
				}
				this.parent = void 0;
			}
		}
	};
	function getCurrentScope() {
		return activeEffectScope;
	}
	var activeSub;
	var pausedQueueEffects = new WeakSet();
	var ReactiveEffect = class {
		constructor(fn) {
			this.fn = fn;
			this.deps = void 0;
			this.depsTail = void 0;
			this.flags = 5;
			this.next = void 0;
			this.cleanup = void 0;
			this.scheduler = void 0;
			if (activeEffectScope) if (activeEffectScope.active) activeEffectScope.effects.push(this);
			else this.flags &= -2;
		}
		pause() {
			this.flags |= 64;
		}
		resume() {
			if (this.flags & 64) {
				this.flags &= -65;
				if (pausedQueueEffects.has(this)) {
					pausedQueueEffects.delete(this);
					this.trigger();
				}
			}
		}
		notify() {
			if (this.flags & 2 && !(this.flags & 32)) return;
			if (!(this.flags & 8)) batch(this);
		}
		run() {
			if (!(this.flags & 1)) return this.fn();
			this.flags |= 2;
			cleanupEffect(this);
			prepareDeps(this);
			const prevEffect = activeSub;
			const prevShouldTrack = shouldTrack;
			activeSub = this;
			shouldTrack = true;
			try {
				return this.fn();
			} finally {
				cleanupDeps(this);
				activeSub = prevEffect;
				shouldTrack = prevShouldTrack;
				this.flags &= -3;
			}
		}
		stop() {
			if (this.flags & 1) {
				for (let link = this.deps; link; link = link.nextDep) removeSub(link);
				this.deps = this.depsTail = void 0;
				cleanupEffect(this);
				this.onStop && this.onStop();
				this.flags &= -2;
			}
		}
		trigger() {
			if (this.flags & 64) pausedQueueEffects.add(this);
			else if (this.scheduler) this.scheduler();
			else this.runIfDirty();
		}
		runIfDirty() {
			if (isDirty(this)) this.run();
		}
		get dirty() {
			return isDirty(this);
		}
	};
	var batchDepth = 0;
	var batchedSub;
	var batchedComputed;
	function batch(sub, isComputed = false) {
		sub.flags |= 8;
		if (isComputed) {
			sub.next = batchedComputed;
			batchedComputed = sub;
			return;
		}
		sub.next = batchedSub;
		batchedSub = sub;
	}
	function startBatch() {
		batchDepth++;
	}
	function endBatch() {
		if (--batchDepth > 0) return;
		if (batchedComputed) {
			let e = batchedComputed;
			batchedComputed = void 0;
			while (e) {
				const next = e.next;
				e.next = void 0;
				e.flags &= -9;
				e = next;
			}
		}
		let error;
		while (batchedSub) {
			let e = batchedSub;
			batchedSub = void 0;
			while (e) {
				const next = e.next;
				e.next = void 0;
				e.flags &= -9;
				if (e.flags & 1) try {
					e.trigger();
				} catch (err) {
					if (!error) error = err;
				}
				e = next;
			}
		}
		if (error) throw error;
	}
	function prepareDeps(sub) {
		for (let link = sub.deps; link; link = link.nextDep) {
			link.version = -1;
			link.prevActiveLink = link.dep.activeLink;
			link.dep.activeLink = link;
		}
	}
	function cleanupDeps(sub) {
		let head;
		let tail = sub.depsTail;
		let link = tail;
		while (link) {
			const prev = link.prevDep;
			if (link.version === -1) {
				if (link === tail) tail = prev;
				removeSub(link);
				removeDep(link);
			} else head = link;
			link.dep.activeLink = link.prevActiveLink;
			link.prevActiveLink = void 0;
			link = prev;
		}
		sub.deps = head;
		sub.depsTail = tail;
	}
	function isDirty(sub) {
		for (let link = sub.deps; link; link = link.nextDep) if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) return true;
		if (sub._dirty) return true;
		return false;
	}
	function refreshComputed(computed) {
		if (computed.flags & 4 && !(computed.flags & 16)) return;
		computed.flags &= -17;
		if (computed.globalVersion === globalVersion) return;
		computed.globalVersion = globalVersion;
		if (!computed.isSSR && computed.flags & 128 && (!computed.deps && !computed._dirty || !isDirty(computed))) return;
		computed.flags |= 2;
		const dep = computed.dep;
		const prevSub = activeSub;
		const prevShouldTrack = shouldTrack;
		activeSub = computed;
		shouldTrack = true;
		try {
			prepareDeps(computed);
			const value = computed.fn(computed._value);
			if (dep.version === 0 || hasChanged(value, computed._value)) {
				computed.flags |= 128;
				computed._value = value;
				dep.version++;
			}
		} catch (err) {
			dep.version++;
			throw err;
		} finally {
			activeSub = prevSub;
			shouldTrack = prevShouldTrack;
			cleanupDeps(computed);
			computed.flags &= -3;
		}
	}
	function removeSub(link, soft = false) {
		const { dep, prevSub, nextSub } = link;
		if (prevSub) {
			prevSub.nextSub = nextSub;
			link.prevSub = void 0;
		}
		if (nextSub) {
			nextSub.prevSub = prevSub;
			link.nextSub = void 0;
		}
		if (dep.subs === link) {
			dep.subs = prevSub;
			if (!prevSub && dep.computed) {
				dep.computed.flags &= -5;
				for (let l = dep.computed.deps; l; l = l.nextDep) removeSub(l, true);
			}
		}
		if (!soft && !--dep.sc && dep.map) dep.map.delete(dep.key);
	}
	function removeDep(link) {
		const { prevDep, nextDep } = link;
		if (prevDep) {
			prevDep.nextDep = nextDep;
			link.prevDep = void 0;
		}
		if (nextDep) {
			nextDep.prevDep = prevDep;
			link.nextDep = void 0;
		}
	}
	var shouldTrack = true;
	var trackStack = [];
	function pauseTracking() {
		trackStack.push(shouldTrack);
		shouldTrack = false;
	}
	function resetTracking() {
		const last = trackStack.pop();
		shouldTrack = last === void 0 ? true : last;
	}
	function cleanupEffect(e) {
		const { cleanup } = e;
		e.cleanup = void 0;
		if (cleanup) {
			const prevSub = activeSub;
			activeSub = void 0;
			try {
				cleanup();
			} finally {
				activeSub = prevSub;
			}
		}
	}
	var globalVersion = 0;
	var Link = class {
		constructor(sub, dep) {
			this.sub = sub;
			this.dep = dep;
			this.version = dep.version;
			this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
		}
	};
	var Dep = class {
		constructor(computed) {
			this.computed = computed;
			this.version = 0;
			this.activeLink = void 0;
			this.subs = void 0;
			this.map = void 0;
			this.key = void 0;
			this.sc = 0;
			this.__v_skip = true;
		}
		track(debugInfo) {
			if (!activeSub || !shouldTrack || activeSub === this.computed) return;
			let link = this.activeLink;
			if (link === void 0 || link.sub !== activeSub) {
				link = this.activeLink = new Link(activeSub, this);
				if (!activeSub.deps) activeSub.deps = activeSub.depsTail = link;
				else {
					link.prevDep = activeSub.depsTail;
					activeSub.depsTail.nextDep = link;
					activeSub.depsTail = link;
				}
				addSub(link);
			} else if (link.version === -1) {
				link.version = this.version;
				if (link.nextDep) {
					const next = link.nextDep;
					next.prevDep = link.prevDep;
					if (link.prevDep) link.prevDep.nextDep = next;
					link.prevDep = activeSub.depsTail;
					link.nextDep = void 0;
					activeSub.depsTail.nextDep = link;
					activeSub.depsTail = link;
					if (activeSub.deps === link) activeSub.deps = next;
				}
			}
			return link;
		}
		trigger(debugInfo) {
			this.version++;
			globalVersion++;
			this.notify(debugInfo);
		}
		notify(debugInfo) {
			startBatch();
			try {
				for (let link = this.subs; link; link = link.prevSub) if (link.sub.notify()) link.sub.dep.notify();
			} finally {
				endBatch();
			}
		}
	};
	function addSub(link) {
		link.dep.sc++;
		if (link.sub.flags & 4) {
			const computed = link.dep.computed;
			if (computed && !link.dep.subs) {
				computed.flags |= 20;
				for (let l = computed.deps; l; l = l.nextDep) addSub(l);
			}
			const currentTail = link.dep.subs;
			if (currentTail !== link) {
				link.prevSub = currentTail;
				if (currentTail) currentTail.nextSub = link;
			}
			link.dep.subs = link;
		}
	}
	var targetMap = new WeakMap();
	var ITERATE_KEY = Symbol("");
	var MAP_KEY_ITERATE_KEY = Symbol("");
	var ARRAY_ITERATE_KEY = Symbol("");
	function track(target, type, key) {
		if (shouldTrack && activeSub) {
			let depsMap = targetMap.get(target);
			if (!depsMap) targetMap.set(target, depsMap = new Map());
			let dep = depsMap.get(key);
			if (!dep) {
				depsMap.set(key, dep = new Dep());
				dep.map = depsMap;
				dep.key = key;
			}
			dep.track();
		}
	}
	function trigger(target, type, key, newValue, oldValue, oldTarget) {
		const depsMap = targetMap.get(target);
		if (!depsMap) {
			globalVersion++;
			return;
		}
		const run = (dep) => {
			if (dep) dep.trigger();
		};
		startBatch();
		if (type === "clear") depsMap.forEach(run);
		else {
			const targetIsArray = isArray(target);
			const isArrayIndex = targetIsArray && isIntegerKey(key);
			if (targetIsArray && key === "length") {
				const newLength = Number(newValue);
				depsMap.forEach((dep, key2) => {
					if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) run(dep);
				});
			} else {
				if (key !== void 0 || depsMap.has(void 0)) run(depsMap.get(key));
				if (isArrayIndex) run(depsMap.get(ARRAY_ITERATE_KEY));
				switch (type) {
					case "add":
						if (!targetIsArray) {
							run(depsMap.get(ITERATE_KEY));
							if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
						} else if (isArrayIndex) run(depsMap.get("length"));
						break;
					case "delete":
						if (!targetIsArray) {
							run(depsMap.get(ITERATE_KEY));
							if (isMap(target)) run(depsMap.get(MAP_KEY_ITERATE_KEY));
						}
						break;
					case "set":
						if (isMap(target)) run(depsMap.get(ITERATE_KEY));
						break;
				}
			}
		}
		endBatch();
	}
	function reactiveReadArray(array) {
		const raw = toRaw(array);
		if (raw === array) return raw;
		track(raw, "iterate", ARRAY_ITERATE_KEY);
		return isShallow(array) ? raw : raw.map(toReactive);
	}
	function shallowReadArray(arr) {
		track(arr = toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
		return arr;
	}
	function toWrapped(target, item) {
		if (isReadonly(target)) return isReactive(target) ? toReadonly(toReactive(item)) : toReadonly(item);
		return toReactive(item);
	}
	var arrayInstrumentations = {
		__proto__: null,
		[Symbol.iterator]() {
			return iterator(this, Symbol.iterator, (item) => toWrapped(this, item));
		},
		concat(...args) {
			return reactiveReadArray(this).concat(...args.map((x) => isArray(x) ? reactiveReadArray(x) : x));
		},
		entries() {
			return iterator(this, "entries", (value) => {
				value[1] = toWrapped(this, value[1]);
				return value;
			});
		},
		every(fn, thisArg) {
			return apply$1(this, "every", fn, thisArg, void 0, arguments);
		},
		filter(fn, thisArg) {
			return apply$1(this, "filter", fn, thisArg, (v) => v.map((item) => toWrapped(this, item)), arguments);
		},
		find(fn, thisArg) {
			return apply$1(this, "find", fn, thisArg, (item) => toWrapped(this, item), arguments);
		},
		findIndex(fn, thisArg) {
			return apply$1(this, "findIndex", fn, thisArg, void 0, arguments);
		},
		findLast(fn, thisArg) {
			return apply$1(this, "findLast", fn, thisArg, (item) => toWrapped(this, item), arguments);
		},
		findLastIndex(fn, thisArg) {
			return apply$1(this, "findLastIndex", fn, thisArg, void 0, arguments);
		},
		forEach(fn, thisArg) {
			return apply$1(this, "forEach", fn, thisArg, void 0, arguments);
		},
		includes(...args) {
			return searchProxy(this, "includes", args);
		},
		indexOf(...args) {
			return searchProxy(this, "indexOf", args);
		},
		join(separator) {
			return reactiveReadArray(this).join(separator);
		},
		lastIndexOf(...args) {
			return searchProxy(this, "lastIndexOf", args);
		},
		map(fn, thisArg) {
			return apply$1(this, "map", fn, thisArg, void 0, arguments);
		},
		pop() {
			return noTracking(this, "pop");
		},
		push(...args) {
			return noTracking(this, "push", args);
		},
		reduce(fn, ...args) {
			return reduce(this, "reduce", fn, args);
		},
		reduceRight(fn, ...args) {
			return reduce(this, "reduceRight", fn, args);
		},
		shift() {
			return noTracking(this, "shift");
		},
		some(fn, thisArg) {
			return apply$1(this, "some", fn, thisArg, void 0, arguments);
		},
		splice(...args) {
			return noTracking(this, "splice", args);
		},
		toReversed() {
			return reactiveReadArray(this).toReversed();
		},
		toSorted(comparer) {
			return reactiveReadArray(this).toSorted(comparer);
		},
		toSpliced(...args) {
			return reactiveReadArray(this).toSpliced(...args);
		},
		unshift(...args) {
			return noTracking(this, "unshift", args);
		},
		values() {
			return iterator(this, "values", (item) => toWrapped(this, item));
		}
	};
	function iterator(self, method, wrapValue) {
		const arr = shallowReadArray(self);
		const iter = arr[method]();
		if (arr !== self && !isShallow(self)) {
			iter._next = iter.next;
			iter.next = () => {
				const result = iter._next();
				if (!result.done) result.value = wrapValue(result.value);
				return result;
			};
		}
		return iter;
	}
	var arrayProto = Array.prototype;
	function apply$1(self, method, fn, thisArg, wrappedRetFn, args) {
		const arr = shallowReadArray(self);
		const needsWrap = arr !== self && !isShallow(self);
		const methodFn = arr[method];
		if (methodFn !== arrayProto[method]) {
			const result2 = methodFn.apply(self, args);
			return needsWrap ? toReactive(result2) : result2;
		}
		let wrappedFn = fn;
		if (arr !== self) {
			if (needsWrap) wrappedFn = function(item, index) {
				return fn.call(this, toWrapped(self, item), index, self);
			};
			else if (fn.length > 2) wrappedFn = function(item, index) {
				return fn.call(this, item, index, self);
			};
		}
		const result = methodFn.call(arr, wrappedFn, thisArg);
		return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
	}
	function reduce(self, method, fn, args) {
		const arr = shallowReadArray(self);
		const needsWrap = arr !== self && !isShallow(self);
		let wrappedFn = fn;
		let wrapInitialAccumulator = false;
		if (arr !== self) {
			if (needsWrap) {
				wrapInitialAccumulator = args.length === 0;
				wrappedFn = function(acc, item, index) {
					if (wrapInitialAccumulator) {
						wrapInitialAccumulator = false;
						acc = toWrapped(self, acc);
					}
					return fn.call(this, acc, toWrapped(self, item), index, self);
				};
			} else if (fn.length > 3) wrappedFn = function(acc, item, index) {
				return fn.call(this, acc, item, index, self);
			};
		}
		const result = arr[method](wrappedFn, ...args);
		return wrapInitialAccumulator ? toWrapped(self, result) : result;
	}
	function searchProxy(self, method, args) {
		const arr = toRaw(self);
		track(arr, "iterate", ARRAY_ITERATE_KEY);
		const res = arr[method](...args);
		if ((res === -1 || res === false) && isProxy(args[0])) {
			args[0] = toRaw(args[0]);
			return arr[method](...args);
		}
		return res;
	}
	function noTracking(self, method, args = []) {
		pauseTracking();
		startBatch();
		const res = toRaw(self)[method].apply(self, args);
		endBatch();
		resetTracking();
		return res;
	}
	var isNonTrackableKeys = makeMap(`__proto__,__v_isRef,__isVue`);
	var builtInSymbols = new Set(Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol));
	function hasOwnProperty(key) {
		if (!isSymbol(key)) key = String(key);
		const obj = toRaw(this);
		track(obj, "has", key);
		return obj.hasOwnProperty(key);
	}
	var BaseReactiveHandler = class {
		constructor(_isReadonly = false, _isShallow = false) {
			this._isReadonly = _isReadonly;
			this._isShallow = _isShallow;
		}
		get(target, key, receiver) {
			if (key === "__v_skip") return target["__v_skip"];
			const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
			if (key === "__v_isReactive") return !isReadonly2;
			else if (key === "__v_isReadonly") return isReadonly2;
			else if (key === "__v_isShallow") return isShallow2;
			else if (key === "__v_raw") {
				if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) return target;
				return;
			}
			const targetIsArray = isArray(target);
			if (!isReadonly2) {
				let fn;
				if (targetIsArray && (fn = arrayInstrumentations[key])) return fn;
				if (key === "hasOwnProperty") return hasOwnProperty;
			}
			const res = Reflect.get(target, key, isRef(target) ? target : receiver);
			if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) return res;
			if (!isReadonly2) track(target, "get", key);
			if (isShallow2) return res;
			if (isRef(res)) {
				const value = targetIsArray && isIntegerKey(key) ? res : res.value;
				return isReadonly2 && isObject(value) ? readonly(value) : value;
			}
			if (isObject(res)) return isReadonly2 ? readonly(res) : reactive(res);
			return res;
		}
	};
	var MutableReactiveHandler = class extends BaseReactiveHandler {
		constructor(isShallow2 = false) {
			super(false, isShallow2);
		}
		set(target, key, value, receiver) {
			let oldValue = target[key];
			const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
			if (!this._isShallow) {
				const isOldValueReadonly = isReadonly(oldValue);
				if (!isShallow(value) && !isReadonly(value)) {
					oldValue = toRaw(oldValue);
					value = toRaw(value);
				}
				if (!isArrayWithIntegerKey && isRef(oldValue) && !isRef(value)) if (isOldValueReadonly) return true;
				else {
					oldValue.value = value;
					return true;
				}
			}
			const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
			const result = Reflect.set(target, key, value, isRef(target) ? target : receiver);
			if (target === toRaw(receiver)) {
				if (!hadKey) trigger(target, "add", key, value);
				else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
			}
			return result;
		}
		deleteProperty(target, key) {
			const hadKey = hasOwn(target, key);
			const oldValue = target[key];
			const result = Reflect.deleteProperty(target, key);
			if (result && hadKey) trigger(target, "delete", key, void 0, oldValue);
			return result;
		}
		has(target, key) {
			const result = Reflect.has(target, key);
			if (!isSymbol(key) || !builtInSymbols.has(key)) track(target, "has", key);
			return result;
		}
		ownKeys(target) {
			track(target, "iterate", isArray(target) ? "length" : ITERATE_KEY);
			return Reflect.ownKeys(target);
		}
	};
	var ReadonlyReactiveHandler = class extends BaseReactiveHandler {
		constructor(isShallow2 = false) {
			super(true, isShallow2);
		}
		set(target, key) {
			return true;
		}
		deleteProperty(target, key) {
			return true;
		}
	};
	var mutableHandlers = new MutableReactiveHandler();
	var readonlyHandlers = new ReadonlyReactiveHandler();
	var shallowReactiveHandlers = new MutableReactiveHandler(true);
	var toShallow = (value) => value;
	var getProto = (v) => Reflect.getPrototypeOf(v);
	function createIterableMethod(method, isReadonly2, isShallow2) {
		return function(...args) {
			const target = this["__v_raw"];
			const rawTarget = toRaw(target);
			const targetIsMap = isMap(rawTarget);
			const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
			const isKeyOnly = method === "keys" && targetIsMap;
			const innerIterator = target[method](...args);
			const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
			!isReadonly2 && track(rawTarget, "iterate", isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY);
			return extend(Object.create(innerIterator), { next() {
				const { value, done } = innerIterator.next();
				return done ? {
					value,
					done
				} : {
					value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
					done
				};
			} });
		};
	}
	function createReadonlyMethod(type) {
		return function(...args) {
			return type === "delete" ? false : type === "clear" ? void 0 : this;
		};
	}
	function createInstrumentations(readonly, shallow) {
		const instrumentations = {
			get(key) {
				const target = this["__v_raw"];
				const rawTarget = toRaw(target);
				const rawKey = toRaw(key);
				if (!readonly) {
					if (hasChanged(key, rawKey)) track(rawTarget, "get", key);
					track(rawTarget, "get", rawKey);
				}
				const { has } = getProto(rawTarget);
				const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
				if (has.call(rawTarget, key)) return wrap(target.get(key));
				else if (has.call(rawTarget, rawKey)) return wrap(target.get(rawKey));
				else if (target !== rawTarget) target.get(key);
			},
			get size() {
				const target = this["__v_raw"];
				!readonly && track(toRaw(target), "iterate", ITERATE_KEY);
				return target.size;
			},
			has(key) {
				const target = this["__v_raw"];
				const rawTarget = toRaw(target);
				const rawKey = toRaw(key);
				if (!readonly) {
					if (hasChanged(key, rawKey)) track(rawTarget, "has", key);
					track(rawTarget, "has", rawKey);
				}
				return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
			},
			forEach(callback, thisArg) {
				const observed = this;
				const target = observed["__v_raw"];
				const rawTarget = toRaw(target);
				const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
				!readonly && track(rawTarget, "iterate", ITERATE_KEY);
				return target.forEach((value, key) => {
					return callback.call(thisArg, wrap(value), wrap(key), observed);
				});
			}
		};
		extend(instrumentations, readonly ? {
			add: createReadonlyMethod("add"),
			set: createReadonlyMethod("set"),
			delete: createReadonlyMethod("delete"),
			clear: createReadonlyMethod("clear")
		} : {
			add(value) {
				const target = toRaw(this);
				const proto = getProto(target);
				const rawValue = toRaw(value);
				const valueToAdd = !shallow && !isShallow(value) && !isReadonly(value) ? rawValue : value;
				if (!(proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue))) {
					target.add(valueToAdd);
					trigger(target, "add", valueToAdd, valueToAdd);
				}
				return this;
			},
			set(key, value) {
				if (!shallow && !isShallow(value) && !isReadonly(value)) value = toRaw(value);
				const target = toRaw(this);
				const { has, get } = getProto(target);
				let hadKey = has.call(target, key);
				if (!hadKey) {
					key = toRaw(key);
					hadKey = has.call(target, key);
				}
				const oldValue = get.call(target, key);
				target.set(key, value);
				if (!hadKey) trigger(target, "add", key, value);
				else if (hasChanged(value, oldValue)) trigger(target, "set", key, value, oldValue);
				return this;
			},
			delete(key) {
				const target = toRaw(this);
				const { has, get } = getProto(target);
				let hadKey = has.call(target, key);
				if (!hadKey) {
					key = toRaw(key);
					hadKey = has.call(target, key);
				}
				const oldValue = get ? get.call(target, key) : void 0;
				const result = target.delete(key);
				if (hadKey) trigger(target, "delete", key, void 0, oldValue);
				return result;
			},
			clear() {
				const target = toRaw(this);
				const hadItems = target.size !== 0;
				const oldTarget = void 0;
				const result = target.clear();
				if (hadItems) trigger(target, "clear", void 0, void 0, oldTarget);
				return result;
			}
		});
		[
			"keys",
			"values",
			"entries",
			Symbol.iterator
		].forEach((method) => {
			instrumentations[method] = createIterableMethod(method, readonly, shallow);
		});
		return instrumentations;
	}
	function createInstrumentationGetter(isReadonly2, shallow) {
		const instrumentations = createInstrumentations(isReadonly2, shallow);
		return (target, key, receiver) => {
			if (key === "__v_isReactive") return !isReadonly2;
			else if (key === "__v_isReadonly") return isReadonly2;
			else if (key === "__v_raw") return target;
			return Reflect.get(hasOwn(instrumentations, key) && key in target ? instrumentations : target, key, receiver);
		};
	}
	var mutableCollectionHandlers = { get: createInstrumentationGetter(false, false) };
	var shallowCollectionHandlers = { get: createInstrumentationGetter(false, true) };
	var readonlyCollectionHandlers = { get: createInstrumentationGetter(true, false) };
	var reactiveMap = new WeakMap();
	var shallowReactiveMap = new WeakMap();
	var readonlyMap = new WeakMap();
	var shallowReadonlyMap = new WeakMap();
	function targetTypeMap(rawType) {
		switch (rawType) {
			case "Object":
			case "Array": return 1;
			case "Map":
			case "Set":
			case "WeakMap":
			case "WeakSet": return 2;
			default: return 0;
		}
	}
	function reactive(target) {
		if (isReadonly(target)) return target;
		return createReactiveObject(target, false, mutableHandlers, mutableCollectionHandlers, reactiveMap);
	}
	function shallowReactive(target) {
		return createReactiveObject(target, false, shallowReactiveHandlers, shallowCollectionHandlers, shallowReactiveMap);
	}
	function readonly(target) {
		return createReactiveObject(target, true, readonlyHandlers, readonlyCollectionHandlers, readonlyMap);
	}
	function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
		if (!isObject(target)) return target;
		if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) return target;
		if (target["__v_skip"] || !Object.isExtensible(target)) return target;
		const existingProxy = proxyMap.get(target);
		if (existingProxy) return existingProxy;
		const targetType = targetTypeMap(toRawType(target));
		if (targetType === 0) return target;
		const proxy = new Proxy(target, targetType === 2 ? collectionHandlers : baseHandlers);
		proxyMap.set(target, proxy);
		return proxy;
	}
	function isReactive(value) {
		if (isReadonly(value)) return isReactive(value["__v_raw"]);
		return !!(value && value["__v_isReactive"]);
	}
	function isReadonly(value) {
		return !!(value && value["__v_isReadonly"]);
	}
	function isShallow(value) {
		return !!(value && value["__v_isShallow"]);
	}
	function isProxy(value) {
		return value ? !!value["__v_raw"] : false;
	}
	function toRaw(observed) {
		const raw = observed && observed["__v_raw"];
		return raw ? toRaw(raw) : observed;
	}
	function markRaw(value) {
		if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) def(value, "__v_skip", true);
		return value;
	}
	var toReactive = (value) => isObject(value) ? reactive(value) : value;
	var toReadonly = (value) => isObject(value) ? readonly(value) : value;
	function isRef(r) {
		return r ? r["__v_isRef"] === true : false;
	}
	function ref(value) {
		return createRef(value, false);
	}
	function shallowRef(value) {
		return createRef(value, true);
	}
	function createRef(rawValue, shallow) {
		if (isRef(rawValue)) return rawValue;
		return new RefImpl(rawValue, shallow);
	}
	var RefImpl = class {
		constructor(value, isShallow2) {
			this.dep = new Dep();
			this["__v_isRef"] = true;
			this["__v_isShallow"] = false;
			this._rawValue = isShallow2 ? value : toRaw(value);
			this._value = isShallow2 ? value : toReactive(value);
			this["__v_isShallow"] = isShallow2;
		}
		get value() {
			this.dep.track();
			return this._value;
		}
		set value(newValue) {
			const oldValue = this._rawValue;
			const useDirectValue = this["__v_isShallow"] || isShallow(newValue) || isReadonly(newValue);
			newValue = useDirectValue ? newValue : toRaw(newValue);
			if (hasChanged(newValue, oldValue)) {
				this._rawValue = newValue;
				this._value = useDirectValue ? newValue : toReactive(newValue);
				this.dep.trigger();
			}
		}
	};
	function unref(ref2) {
		return isRef(ref2) ? ref2.value : ref2;
	}
	var shallowUnwrapHandlers = {
		get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
		set: (target, key, value, receiver) => {
			const oldValue = target[key];
			if (isRef(oldValue) && !isRef(value)) {
				oldValue.value = value;
				return true;
			} else return Reflect.set(target, key, value, receiver);
		}
	};
	function proxyRefs(objectWithRefs) {
		return isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
	}
	var CustomRefImpl = class {
		constructor(factory) {
			this["__v_isRef"] = true;
			this._value = void 0;
			const dep = this.dep = new Dep();
			const { get, set } = factory(dep.track.bind(dep), dep.trigger.bind(dep));
			this._get = get;
			this._set = set;
		}
		get value() {
			return this._value = this._get();
		}
		set value(newVal) {
			this._set(newVal);
		}
	};
	function customRef(factory) {
		return new CustomRefImpl(factory);
	}
	var ComputedRefImpl = class {
		constructor(fn, setter, isSSR) {
			this.fn = fn;
			this.setter = setter;
			this._value = void 0;
			this.dep = new Dep(this);
			this.__v_isRef = true;
			this.deps = void 0;
			this.depsTail = void 0;
			this.flags = 16;
			this.globalVersion = globalVersion - 1;
			this.next = void 0;
			this.effect = this;
			this["__v_isReadonly"] = !setter;
			this.isSSR = isSSR;
		}
		notify() {
			this.flags |= 16;
			if (!(this.flags & 8) && activeSub !== this) {
				batch(this, true);
				return true;
			}
		}
		get value() {
			const link = this.dep.track();
			refreshComputed(this);
			if (link) link.version = this.dep.version;
			return this._value;
		}
		set value(newValue) {
			if (this.setter) this.setter(newValue);
		}
	};
	function computed$1(getterOrOptions, debugOptions, isSSR = false) {
		let getter;
		let setter;
		if (isFunction(getterOrOptions)) getter = getterOrOptions;
		else {
			getter = getterOrOptions.get;
			setter = getterOrOptions.set;
		}
		return new ComputedRefImpl(getter, setter, isSSR);
	}
	var INITIAL_WATCHER_VALUE = {};
	var cleanupMap = new WeakMap();
	var activeWatcher = void 0;
	function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
		if (owner) {
			let cleanups = cleanupMap.get(owner);
			if (!cleanups) cleanupMap.set(owner, cleanups = []);
			cleanups.push(cleanupFn);
		}
	}
	function watch$1(source, cb, options = EMPTY_OBJ) {
		const { immediate, deep, once, scheduler, augmentJob, call } = options;
		const reactiveGetter = (source2) => {
			if (deep) return source2;
			if (isShallow(source2) || deep === false || deep === 0) return traverse(source2, 1);
			return traverse(source2);
		};
		let effect;
		let getter;
		let cleanup;
		let boundCleanup;
		let forceTrigger = false;
		let isMultiSource = false;
		if (isRef(source)) {
			getter = () => source.value;
			forceTrigger = isShallow(source);
		} else if (isReactive(source)) {
			getter = () => reactiveGetter(source);
			forceTrigger = true;
		} else if (isArray(source)) {
			isMultiSource = true;
			forceTrigger = source.some((s) => isReactive(s) || isShallow(s));
			getter = () => source.map((s) => {
				if (isRef(s)) return s.value;
				else if (isReactive(s)) return reactiveGetter(s);
				else if (isFunction(s)) return call ? call(s, 2) : s();
			});
		} else if (isFunction(source)) if (cb) getter = call ? () => call(source, 2) : source;
		else getter = () => {
			if (cleanup) {
				pauseTracking();
				try {
					cleanup();
				} finally {
					resetTracking();
				}
			}
			const currentEffect = activeWatcher;
			activeWatcher = effect;
			try {
				return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
			} finally {
				activeWatcher = currentEffect;
			}
		};
		else getter = NOOP;
		if (cb && deep) {
			const baseGetter = getter;
			const depth = deep === true ? Infinity : deep;
			getter = () => traverse(baseGetter(), depth);
		}
		const scope = getCurrentScope();
		const watchHandle = () => {
			effect.stop();
			if (scope && scope.active) remove(scope.effects, effect);
		};
		if (once && cb) {
			const _cb = cb;
			cb = (...args) => {
				_cb(...args);
				watchHandle();
			};
		}
		let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
		const job = (immediateFirstRun) => {
			if (!(effect.flags & 1) || !effect.dirty && !immediateFirstRun) return;
			if (cb) {
				const newValue = effect.run();
				if (deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
					if (cleanup) cleanup();
					const currentWatcher = activeWatcher;
					activeWatcher = effect;
					try {
						const args = [
							newValue,
							oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
							boundCleanup
						];
						oldValue = newValue;
						call ? call(cb, 3, args) : cb(...args);
					} finally {
						activeWatcher = currentWatcher;
					}
				}
			} else effect.run();
		};
		if (augmentJob) augmentJob(job);
		effect = new ReactiveEffect(getter);
		effect.scheduler = scheduler ? () => scheduler(job, false) : job;
		boundCleanup = (fn) => onWatcherCleanup(fn, false, effect);
		cleanup = effect.onStop = () => {
			const cleanups = cleanupMap.get(effect);
			if (cleanups) {
				if (call) call(cleanups, 4);
				else for (const cleanup2 of cleanups) cleanup2();
				cleanupMap.delete(effect);
			}
		};
		if (cb) if (immediate) job(true);
		else oldValue = effect.run();
		else if (scheduler) scheduler(job.bind(null, true), true);
		else effect.run();
		watchHandle.pause = effect.pause.bind(effect);
		watchHandle.resume = effect.resume.bind(effect);
		watchHandle.stop = watchHandle;
		return watchHandle;
	}
	function traverse(value, depth = Infinity, seen) {
		if (depth <= 0 || !isObject(value) || value["__v_skip"]) return value;
		seen = seen || new Map();
		if ((seen.get(value) || 0) >= depth) return value;
		seen.set(value, depth);
		depth--;
		if (isRef(value)) traverse(value.value, depth, seen);
		else if (isArray(value)) for (let i = 0; i < value.length; i++) traverse(value[i], depth, seen);
		else if (isSet(value) || isMap(value)) value.forEach((v) => {
			traverse(v, depth, seen);
		});
		else if (isPlainObject(value)) {
			for (const key in value) traverse(value[key], depth, seen);
			for (const key of Object.getOwnPropertySymbols(value)) if (Object.prototype.propertyIsEnumerable.call(value, key)) traverse(value[key], depth, seen);
		}
		return value;
	}
	function callWithErrorHandling(fn, instance, type, args) {
		try {
			return args ? fn(...args) : fn();
		} catch (err) {
			handleError(err, instance, type);
		}
	}
	function callWithAsyncErrorHandling(fn, instance, type, args) {
		if (isFunction(fn)) {
			const res = callWithErrorHandling(fn, instance, type, args);
			if (res && isPromise(res)) res.catch((err) => {
				handleError(err, instance, type);
			});
			return res;
		}
		if (isArray(fn)) {
			const values = [];
			for (let i = 0; i < fn.length; i++) values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
			return values;
		}
	}
	function handleError(err, instance, type, throwInDev = true) {
		const contextVNode = instance ? instance.vnode : null;
		const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
		if (instance) {
			let cur = instance.parent;
			const exposedInstance = instance.proxy;
			const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
			while (cur) {
				const errorCapturedHooks = cur.ec;
				if (errorCapturedHooks) {
					for (let i = 0; i < errorCapturedHooks.length; i++) if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) return;
				}
				cur = cur.parent;
			}
			if (errorHandler) {
				pauseTracking();
				callWithErrorHandling(errorHandler, null, 10, [
					err,
					exposedInstance,
					errorInfo
				]);
				resetTracking();
				return;
			}
		}
		logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
	}
	function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
		if (throwInProd) throw err;
		else console.error(err);
	}
	var queue$1 = [];
	var flushIndex = -1;
	var pendingPostFlushCbs = [];
	var activePostFlushCbs = null;
	var postFlushIndex = 0;
	var resolvedPromise = Promise.resolve();
	var currentFlushPromise = null;
	function nextTick(fn) {
		const p = currentFlushPromise || resolvedPromise;
		return fn ? p.then(this ? fn.bind(this) : fn) : p;
	}
	function findInsertionIndex(id) {
		let start = flushIndex + 1;
		let end = queue$1.length;
		while (start < end) {
			const middle = start + end >>> 1;
			const middleJob = queue$1[middle];
			const middleJobId = getId(middleJob);
			if (middleJobId < id || middleJobId === id && middleJob.flags & 2) start = middle + 1;
			else end = middle;
		}
		return start;
	}
	function queueJob(job) {
		if (!(job.flags & 1)) {
			const jobId = getId(job);
			const lastJob = queue$1[queue$1.length - 1];
			if (!lastJob || !(job.flags & 2) && jobId >= getId(lastJob)) queue$1.push(job);
			else queue$1.splice(findInsertionIndex(jobId), 0, job);
			job.flags |= 1;
			queueFlush();
		}
	}
	function queueFlush() {
		if (!currentFlushPromise) currentFlushPromise = resolvedPromise.then(flushJobs);
	}
	function queuePostFlushCb(cb) {
		if (!isArray(cb)) {
			if (activePostFlushCbs && cb.id === -1) activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
			else if (!(cb.flags & 1)) {
				pendingPostFlushCbs.push(cb);
				cb.flags |= 1;
			}
		} else pendingPostFlushCbs.push(...cb);
		queueFlush();
	}
	function flushPreFlushCbs(instance, seen, i = flushIndex + 1) {
		for (; i < queue$1.length; i++) {
			const cb = queue$1[i];
			if (cb && cb.flags & 2) {
				if (instance && cb.id !== instance.uid) continue;
				queue$1.splice(i, 1);
				i--;
				if (cb.flags & 4) cb.flags &= -2;
				cb();
				if (!(cb.flags & 4)) cb.flags &= -2;
			}
		}
	}
	function flushPostFlushCbs(seen) {
		if (pendingPostFlushCbs.length) {
			const deduped = [...new Set(pendingPostFlushCbs)].sort((a, b) => getId(a) - getId(b));
			pendingPostFlushCbs.length = 0;
			if (activePostFlushCbs) {
				activePostFlushCbs.push(...deduped);
				return;
			}
			activePostFlushCbs = deduped;
			for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
				const cb = activePostFlushCbs[postFlushIndex];
				if (cb.flags & 4) cb.flags &= -2;
				if (!(cb.flags & 8)) cb();
				cb.flags &= -2;
			}
			activePostFlushCbs = null;
			postFlushIndex = 0;
		}
	}
	var getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
	function flushJobs(seen) {
		try {
			for (flushIndex = 0; flushIndex < queue$1.length; flushIndex++) {
				const job = queue$1[flushIndex];
				if (job && !(job.flags & 8)) {
					if (job.flags & 4) job.flags &= -2;
					callWithErrorHandling(job, job.i, job.i ? 15 : 14);
					if (!(job.flags & 4)) job.flags &= -2;
				}
			}
		} finally {
			for (; flushIndex < queue$1.length; flushIndex++) {
				const job = queue$1[flushIndex];
				if (job) job.flags &= -2;
			}
			flushIndex = -1;
			queue$1.length = 0;
			flushPostFlushCbs(seen);
			currentFlushPromise = null;
			if (queue$1.length || pendingPostFlushCbs.length) flushJobs(seen);
		}
	}
	var currentRenderingInstance = null;
	var currentScopeId = null;
	function setCurrentRenderingInstance(instance) {
		const prev = currentRenderingInstance;
		currentRenderingInstance = instance;
		currentScopeId = instance && instance.type.__scopeId || null;
		return prev;
	}
	function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
		if (!ctx) return fn;
		if (fn._n) return fn;
		const renderFnWithContext = (...args) => {
			if (renderFnWithContext._d) setBlockTracking(-1);
			const prevInstance = setCurrentRenderingInstance(ctx);
			let res;
			try {
				res = fn(...args);
			} finally {
				setCurrentRenderingInstance(prevInstance);
				if (renderFnWithContext._d) setBlockTracking(1);
			}
			return res;
		};
		renderFnWithContext._n = true;
		renderFnWithContext._c = true;
		renderFnWithContext._d = true;
		return renderFnWithContext;
	}
	function withDirectives(vnode, directives) {
		if (currentRenderingInstance === null) return vnode;
		const instance = getComponentPublicInstance(currentRenderingInstance);
		const bindings = vnode.dirs || (vnode.dirs = []);
		for (let i = 0; i < directives.length; i++) {
			let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
			if (dir) {
				if (isFunction(dir)) dir = {
					mounted: dir,
					updated: dir
				};
				if (dir.deep) traverse(value);
				bindings.push({
					dir,
					instance,
					value,
					oldValue: void 0,
					arg,
					modifiers
				});
			}
		}
		return vnode;
	}
	function invokeDirectiveHook(vnode, prevVNode, instance, name) {
		const bindings = vnode.dirs;
		const oldBindings = prevVNode && prevVNode.dirs;
		for (let i = 0; i < bindings.length; i++) {
			const binding = bindings[i];
			if (oldBindings) binding.oldValue = oldBindings[i].value;
			let hook = binding.dir[name];
			if (hook) {
				pauseTracking();
				callWithAsyncErrorHandling(hook, instance, 8, [
					vnode.el,
					binding,
					vnode,
					prevVNode
				]);
				resetTracking();
			}
		}
	}
	function provide(key, value) {
		if (currentInstance) {
			let provides = currentInstance.provides;
			const parentProvides = currentInstance.parent && currentInstance.parent.provides;
			if (parentProvides === provides) provides = currentInstance.provides = Object.create(parentProvides);
			provides[key] = value;
		}
	}
	function inject(key, defaultValue, treatDefaultAsFactory = false) {
		const instance = getCurrentInstance();
		if (instance || currentApp) {
			let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
			if (provides && key in provides) return provides[key];
			else if (arguments.length > 1) return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
		}
	}
	var ssrContextKey = Symbol.for("v-scx");
	var useSSRContext = () => {
		{
			const ctx = inject(ssrContextKey);
			if (!ctx) {}
			return ctx;
		}
	};
	function watchEffect(effect, options) {
		return doWatch(effect, null, options);
	}
	function watchSyncEffect(effect, options) {
		return doWatch(effect, null, { flush: "sync" });
	}
	function watch(source, cb, options) {
		return doWatch(source, cb, options);
	}
	function doWatch(source, cb, options = EMPTY_OBJ) {
		const { immediate, deep, flush, once } = options;
		const baseWatchOptions = extend({}, options);
		const runsImmediately = cb && immediate || !cb && flush !== "post";
		let ssrCleanup;
		if (isInSSRComponentSetup) {
			if (flush === "sync") {
				const ctx = useSSRContext();
				ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
			} else if (!runsImmediately) {
				const watchStopHandle = () => {};
				watchStopHandle.stop = NOOP;
				watchStopHandle.resume = NOOP;
				watchStopHandle.pause = NOOP;
				return watchStopHandle;
			}
		}
		const instance = currentInstance;
		baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
		let isPre = false;
		if (flush === "post") baseWatchOptions.scheduler = (job) => {
			queuePostRenderEffect(job, instance && instance.suspense);
		};
		else if (flush !== "sync") {
			isPre = true;
			baseWatchOptions.scheduler = (job, isFirstRun) => {
				if (isFirstRun) job();
				else queueJob(job);
			};
		}
		baseWatchOptions.augmentJob = (job) => {
			if (cb) job.flags |= 4;
			if (isPre) {
				job.flags |= 2;
				if (instance) {
					job.id = instance.uid;
					job.i = instance;
				}
			}
		};
		const watchHandle = watch$1(source, cb, baseWatchOptions);
		if (isInSSRComponentSetup) {
			if (ssrCleanup) ssrCleanup.push(watchHandle);
			else if (runsImmediately) watchHandle();
		}
		return watchHandle;
	}
	function instanceWatch(source, value, options) {
		const publicThis = this.proxy;
		const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
		let cb;
		if (isFunction(value)) cb = value;
		else {
			cb = value.handler;
			options = value;
		}
		const reset = setCurrentInstance(this);
		const res = doWatch(getter, cb.bind(publicThis), options);
		reset();
		return res;
	}
	function createPathGetter(ctx, path) {
		const segments = path.split(".");
		return () => {
			let cur = ctx;
			for (let i = 0; i < segments.length && cur; i++) cur = cur[segments[i]];
			return cur;
		};
	}
	var pendingMounts = new WeakMap();
	var TeleportEndKey = Symbol("_vte");
	var isTeleport = (type) => type.__isTeleport;
	var isTeleportDisabled = (props) => props && (props.disabled || props.disabled === "");
	var isTeleportDeferred = (props) => props && (props.defer || props.defer === "");
	var isTargetSVG = (target) => typeof SVGElement !== "undefined" && target instanceof SVGElement;
	var isTargetMathML = (target) => typeof MathMLElement === "function" && target instanceof MathMLElement;
	var resolveTarget = (props, select) => {
		const targetSelector = props && props.to;
		if (isString(targetSelector)) if (!select) return null;
		else return select(targetSelector);
		else return targetSelector;
	};
	var TeleportImpl = {
		name: "Teleport",
		__isTeleport: true,
		process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals) {
			const { mc: mountChildren, pc: patchChildren, pbc: patchBlockChildren, o: { insert, querySelector, createText, createComment, parentNode } } = internals;
			const disabled = isTeleportDisabled(n2.props);
			let { dynamicChildren } = n2;
			const mount = (vnode, container2, anchor2) => {
				if (vnode.shapeFlag & 16) mountChildren(vnode.children, container2, anchor2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			};
			const mountToTarget = (vnode = n2) => {
				const disabled2 = isTeleportDisabled(vnode.props);
				const target = vnode.target = resolveTarget(vnode.props, querySelector);
				const targetAnchor = prepareAnchor(target, vnode, createText, insert);
				if (target) {
					if (namespace !== "svg" && isTargetSVG(target)) namespace = "svg";
					else if (namespace !== "mathml" && isTargetMathML(target)) namespace = "mathml";
					if (parentComponent && parentComponent.isCE) (parentComponent.ce._teleportTargets || (parentComponent.ce._teleportTargets = new Set())).add(target);
					if (!disabled2) {
						mount(vnode, target, targetAnchor);
						updateCssVars(vnode, false);
					}
				}
			};
			const queuePendingMount = (vnode) => {
				const mountJob = () => {
					if (pendingMounts.get(vnode) !== mountJob) return;
					pendingMounts.delete(vnode);
					if (isTeleportDisabled(vnode.props)) {
						mount(vnode, parentNode(vnode.el) || container, vnode.anchor);
						updateCssVars(vnode, true);
					}
					mountToTarget(vnode);
				};
				pendingMounts.set(vnode, mountJob);
				queuePostRenderEffect(mountJob, parentSuspense);
			};
			if (n1 == null) {
				const placeholder = n2.el = createText("");
				const mainAnchor = n2.anchor = createText("");
				insert(placeholder, container, anchor);
				insert(mainAnchor, container, anchor);
				if (isTeleportDeferred(n2.props) || parentSuspense && parentSuspense.pendingBranch) {
					queuePendingMount(n2);
					return;
				}
				if (disabled) {
					mount(n2, container, mainAnchor);
					updateCssVars(n2, true);
				}
				mountToTarget();
			} else {
				n2.el = n1.el;
				const mainAnchor = n2.anchor = n1.anchor;
				const pendingMount = pendingMounts.get(n1);
				if (pendingMount) {
					pendingMount.flags |= 8;
					pendingMounts.delete(n1);
					queuePendingMount(n2);
					return;
				}
				n2.targetStart = n1.targetStart;
				const target = n2.target = n1.target;
				const targetAnchor = n2.targetAnchor = n1.targetAnchor;
				const wasDisabled = isTeleportDisabled(n1.props);
				const currentContainer = wasDisabled ? container : target;
				const currentAnchor = wasDisabled ? mainAnchor : targetAnchor;
				if (namespace === "svg" || isTargetSVG(target)) namespace = "svg";
				else if (namespace === "mathml" || isTargetMathML(target)) namespace = "mathml";
				if (dynamicChildren) {
					patchBlockChildren(n1.dynamicChildren, dynamicChildren, currentContainer, parentComponent, parentSuspense, namespace, slotScopeIds);
					traverseStaticChildren(n1, n2, true);
				} else if (!optimized) patchChildren(n1, n2, currentContainer, currentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, false);
				if (disabled) {
					if (!wasDisabled) moveTeleport(n2, container, mainAnchor, internals, 1);
					else if (n2.props && n1.props && n2.props.to !== n1.props.to) n2.props.to = n1.props.to;
				} else if ((n2.props && n2.props.to) !== (n1.props && n1.props.to)) {
					const nextTarget = n2.target = resolveTarget(n2.props, querySelector);
					if (nextTarget) moveTeleport(n2, nextTarget, null, internals, 0);
				} else if (wasDisabled) moveTeleport(n2, target, targetAnchor, internals, 1);
				updateCssVars(n2, disabled);
			}
		},
		remove(vnode, parentComponent, parentSuspense, { um: unmount, o: { remove: hostRemove } }, doRemove) {
			const { shapeFlag, children, anchor, targetStart, targetAnchor, target, props } = vnode;
			const shouldRemove = doRemove || !isTeleportDisabled(props);
			const pendingMount = pendingMounts.get(vnode);
			if (pendingMount) {
				pendingMount.flags |= 8;
				pendingMounts.delete(vnode);
			}
			if (target) {
				hostRemove(targetStart);
				hostRemove(targetAnchor);
			}
			doRemove && hostRemove(anchor);
			if (!pendingMount && shapeFlag & 16) for (let i = 0; i < children.length; i++) {
				const child = children[i];
				unmount(child, parentComponent, parentSuspense, shouldRemove, !!child.dynamicChildren);
			}
		},
		move: moveTeleport,
		hydrate: hydrateTeleport
	};
	function moveTeleport(vnode, container, parentAnchor, { o: { insert }, m: move }, moveType = 2) {
		if (moveType === 0) insert(vnode.targetAnchor, container, parentAnchor);
		const { el, anchor, shapeFlag, children, props } = vnode;
		const isReorder = moveType === 2;
		if (isReorder) insert(el, container, parentAnchor);
		if (!pendingMounts.has(vnode) && (!isReorder || isTeleportDisabled(props))) {
			if (shapeFlag & 16) for (let i = 0; i < children.length; i++) move(children[i], container, parentAnchor, 2);
		}
		if (isReorder) insert(anchor, container, parentAnchor);
	}
	function hydrateTeleport(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized, { o: { nextSibling, parentNode, querySelector, insert, createText } }, hydrateChildren) {
		function hydrateAnchor(target2, targetNode) {
			let targetAnchor = targetNode;
			while (targetAnchor) {
				if (targetAnchor && targetAnchor.nodeType === 8) {
					if (targetAnchor.data === "teleport start anchor") vnode.targetStart = targetAnchor;
					else if (targetAnchor.data === "teleport anchor") {
						vnode.targetAnchor = targetAnchor;
						target2._lpa = vnode.targetAnchor && nextSibling(vnode.targetAnchor);
						break;
					}
				}
				targetAnchor = nextSibling(targetAnchor);
			}
		}
		function hydrateDisabledTeleport(node2, vnode2) {
			vnode2.anchor = hydrateChildren(nextSibling(node2), vnode2, parentNode(node2), parentComponent, parentSuspense, slotScopeIds, optimized);
		}
		const target = vnode.target = resolveTarget(vnode.props, querySelector);
		const disabled = isTeleportDisabled(vnode.props);
		if (target) {
			const targetNode = target._lpa || target.firstChild;
			if (vnode.shapeFlag & 16) if (disabled) {
				hydrateDisabledTeleport(node, vnode);
				hydrateAnchor(target, targetNode);
				if (!vnode.targetAnchor) prepareAnchor(target, vnode, createText, insert, parentNode(node) === target ? node : null);
			} else {
				vnode.anchor = nextSibling(node);
				hydrateAnchor(target, targetNode);
				if (!vnode.targetAnchor) prepareAnchor(target, vnode, createText, insert);
				hydrateChildren(targetNode && nextSibling(targetNode), vnode, target, parentComponent, parentSuspense, slotScopeIds, optimized);
			}
			updateCssVars(vnode, disabled);
		} else if (disabled) {
			if (vnode.shapeFlag & 16) {
				hydrateDisabledTeleport(node, vnode);
				vnode.targetStart = node;
				vnode.targetAnchor = nextSibling(node);
			}
		}
		return vnode.anchor && nextSibling(vnode.anchor);
	}
	var Teleport = TeleportImpl;
	function updateCssVars(vnode, isDisabled) {
		const ctx = vnode.ctx;
		if (ctx && ctx.ut) {
			let node, anchor;
			if (isDisabled) {
				node = vnode.el;
				anchor = vnode.anchor;
			} else {
				node = vnode.targetStart;
				anchor = vnode.targetAnchor;
			}
			while (node && node !== anchor) {
				if (node.nodeType === 1) node.setAttribute("data-v-owner", ctx.uid);
				node = node.nextSibling;
			}
			ctx.ut();
		}
	}
	function prepareAnchor(target, vnode, createText, insert, anchor = null) {
		const targetStart = vnode.targetStart = createText("");
		const targetAnchor = vnode.targetAnchor = createText("");
		targetStart[TeleportEndKey] = targetAnchor;
		if (target) {
			insert(targetStart, target, anchor);
			insert(targetAnchor, target, anchor);
		}
		return targetAnchor;
	}
	var leaveCbKey = Symbol("_leaveCb");
	var enterCbKey$1 = Symbol("_enterCb");
	function useTransitionState() {
		const state = {
			isMounted: false,
			isLeaving: false,
			isUnmounting: false,
			leavingVNodes: new Map()
		};
		onMounted(() => {
			state.isMounted = true;
		});
		onBeforeUnmount(() => {
			state.isUnmounting = true;
		});
		return state;
	}
	var TransitionHookValidator = [Function, Array];
	var BaseTransitionPropsValidators = {
		mode: String,
		appear: Boolean,
		persisted: Boolean,
		onBeforeEnter: TransitionHookValidator,
		onEnter: TransitionHookValidator,
		onAfterEnter: TransitionHookValidator,
		onEnterCancelled: TransitionHookValidator,
		onBeforeLeave: TransitionHookValidator,
		onLeave: TransitionHookValidator,
		onAfterLeave: TransitionHookValidator,
		onLeaveCancelled: TransitionHookValidator,
		onBeforeAppear: TransitionHookValidator,
		onAppear: TransitionHookValidator,
		onAfterAppear: TransitionHookValidator,
		onAppearCancelled: TransitionHookValidator
	};
	var recursiveGetSubtree = (instance) => {
		const subTree = instance.subTree;
		return subTree.component ? recursiveGetSubtree(subTree.component) : subTree;
	};
	var BaseTransitionImpl = {
		name: `BaseTransition`,
		props: BaseTransitionPropsValidators,
		setup(props, { slots }) {
			const instance = getCurrentInstance();
			const state = useTransitionState();
			return () => {
				const children = slots.default && getTransitionRawChildren(slots.default(), true);
				const child = children && children.length ? findNonCommentChild(children) : instance.subTree ? createCommentVNode() : void 0;
				if (!child) return;
				const rawProps = toRaw(props);
				const { mode } = rawProps;
				if (state.isLeaving) return emptyPlaceholder(child);
				const innerChild = getInnerChild$1(child);
				if (!innerChild) return emptyPlaceholder(child);
				let enterHooks = resolveTransitionHooks(innerChild, rawProps, state, instance, (hooks) => enterHooks = hooks);
				if (innerChild.type !== Comment) setTransitionHooks(innerChild, enterHooks);
				let oldInnerChild = instance.subTree && getInnerChild$1(instance.subTree);
				if (oldInnerChild && oldInnerChild.type !== Comment && !isSameVNodeType(oldInnerChild, innerChild) && recursiveGetSubtree(instance).type !== Comment) {
					let leavingHooks = resolveTransitionHooks(oldInnerChild, rawProps, state, instance);
					setTransitionHooks(oldInnerChild, leavingHooks);
					if (mode === "out-in" && innerChild.type !== Comment) {
						state.isLeaving = true;
						leavingHooks.afterLeave = () => {
							state.isLeaving = false;
							if (!(instance.job.flags & 8)) instance.update();
							delete leavingHooks.afterLeave;
							oldInnerChild = void 0;
						};
						return emptyPlaceholder(child);
					} else if (mode === "in-out" && innerChild.type !== Comment) leavingHooks.delayLeave = (el, earlyRemove, delayedLeave) => {
						const leavingVNodesCache = getLeavingNodesForType(state, oldInnerChild);
						leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild;
						el[leaveCbKey] = () => {
							earlyRemove();
							el[leaveCbKey] = void 0;
							delete enterHooks.delayedLeave;
							oldInnerChild = void 0;
						};
						enterHooks.delayedLeave = () => {
							delayedLeave();
							delete enterHooks.delayedLeave;
							oldInnerChild = void 0;
						};
					};
					else oldInnerChild = void 0;
				} else if (oldInnerChild) oldInnerChild = void 0;
				return child;
			};
		}
	};
	function findNonCommentChild(children) {
		let child = children[0];
		if (children.length > 1) {
			for (const c of children) if (c.type !== Comment) {
				child = c;
				break;
			}
		}
		return child;
	}
	var BaseTransition = BaseTransitionImpl;
	function getLeavingNodesForType(state, vnode) {
		const { leavingVNodes } = state;
		let leavingVNodesCache = leavingVNodes.get(vnode.type);
		if (!leavingVNodesCache) {
			leavingVNodesCache = Object.create(null);
			leavingVNodes.set(vnode.type, leavingVNodesCache);
		}
		return leavingVNodesCache;
	}
	function resolveTransitionHooks(vnode, props, state, instance, postClone) {
		const { appear, mode, persisted = false, onBeforeEnter, onEnter, onAfterEnter, onEnterCancelled, onBeforeLeave, onLeave, onAfterLeave, onLeaveCancelled, onBeforeAppear, onAppear, onAfterAppear, onAppearCancelled } = props;
		const key = String(vnode.key);
		const leavingVNodesCache = getLeavingNodesForType(state, vnode);
		const callHook = (hook, args) => {
			hook && callWithAsyncErrorHandling(hook, instance, 9, args);
		};
		const callAsyncHook = (hook, args) => {
			const done = args[1];
			callHook(hook, args);
			if (isArray(hook)) {
				if (hook.every((hook2) => hook2.length <= 1)) done();
			} else if (hook.length <= 1) done();
		};
		const hooks = {
			mode,
			persisted,
			beforeEnter(el) {
				let hook = onBeforeEnter;
				if (!state.isMounted) if (appear) hook = onBeforeAppear || onBeforeEnter;
				else return;
				if (el[leaveCbKey]) el[leaveCbKey](true);
				const leavingVNode = leavingVNodesCache[key];
				if (leavingVNode && isSameVNodeType(vnode, leavingVNode) && leavingVNode.el[leaveCbKey]) leavingVNode.el[leaveCbKey]();
				callHook(hook, [el]);
			},
			enter(el) {
				if (leavingVNodesCache[key] === vnode) return;
				let hook = onEnter;
				let afterHook = onAfterEnter;
				let cancelHook = onEnterCancelled;
				if (!state.isMounted) if (appear) {
					hook = onAppear || onEnter;
					afterHook = onAfterAppear || onAfterEnter;
					cancelHook = onAppearCancelled || onEnterCancelled;
				} else return;
				let called = false;
				el[enterCbKey$1] = (cancelled) => {
					if (called) return;
					called = true;
					if (cancelled) callHook(cancelHook, [el]);
					else callHook(afterHook, [el]);
					if (hooks.delayedLeave) hooks.delayedLeave();
					el[enterCbKey$1] = void 0;
				};
				const done = el[enterCbKey$1].bind(null, false);
				if (hook) callAsyncHook(hook, [el, done]);
				else done();
			},
			leave(el, remove) {
				const key2 = String(vnode.key);
				if (el[enterCbKey$1]) el[enterCbKey$1](true);
				if (state.isUnmounting) return remove();
				callHook(onBeforeLeave, [el]);
				let called = false;
				el[leaveCbKey] = (cancelled) => {
					if (called) return;
					called = true;
					remove();
					if (cancelled) callHook(onLeaveCancelled, [el]);
					else callHook(onAfterLeave, [el]);
					el[leaveCbKey] = void 0;
					if (leavingVNodesCache[key2] === vnode) delete leavingVNodesCache[key2];
				};
				const done = el[leaveCbKey].bind(null, false);
				leavingVNodesCache[key2] = vnode;
				if (onLeave) callAsyncHook(onLeave, [el, done]);
				else done();
			},
			clone(vnode2) {
				const hooks2 = resolveTransitionHooks(vnode2, props, state, instance, postClone);
				if (postClone) postClone(hooks2);
				return hooks2;
			}
		};
		return hooks;
	}
	function emptyPlaceholder(vnode) {
		if (isKeepAlive(vnode)) {
			vnode = cloneVNode(vnode);
			vnode.children = null;
			return vnode;
		}
	}
	function getInnerChild$1(vnode) {
		if (!isKeepAlive(vnode)) {
			if (isTeleport(vnode.type) && vnode.children) return findNonCommentChild(vnode.children);
			return vnode;
		}
		if (vnode.component) return vnode.component.subTree;
		const { shapeFlag, children } = vnode;
		if (children) {
			if (shapeFlag & 16) return children[0];
			if (shapeFlag & 32 && isFunction(children.default)) return children.default();
		}
	}
	function setTransitionHooks(vnode, hooks) {
		if (vnode.shapeFlag & 6 && vnode.component) {
			vnode.transition = hooks;
			setTransitionHooks(vnode.component.subTree, hooks);
		} else if (vnode.shapeFlag & 128) {
			vnode.ssContent.transition = hooks.clone(vnode.ssContent);
			vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
		} else vnode.transition = hooks;
	}
	function getTransitionRawChildren(children, keepComment = false, parentKey) {
		let ret = [];
		let keyedFragmentCount = 0;
		for (let i = 0; i < children.length; i++) {
			let child = children[i];
			const key = parentKey == null ? child.key : String(parentKey) + String(child.key != null ? child.key : i);
			if (child.type === Fragment) {
				if (child.patchFlag & 128) keyedFragmentCount++;
				ret = ret.concat(getTransitionRawChildren(child.children, keepComment, key));
			} else if (keepComment || child.type !== Comment) ret.push(key != null ? cloneVNode(child, { key }) : child);
		}
		if (keyedFragmentCount > 1) for (let i = 0; i < ret.length; i++) ret[i].patchFlag = -2;
		return ret;
	}
	function defineComponent(options, extraOptions) {
		return isFunction(options) ? (() => extend({ name: options.name }, extraOptions, { setup: options }))() : options;
	}
	function markAsyncBoundary(instance) {
		instance.ids = [
			instance.ids[0] + instance.ids[2]++ + "-",
			0,
			0
		];
	}
	function useTemplateRef(key) {
		const i = getCurrentInstance();
		const r = shallowRef(null);
		if (i) {
			const refs = i.refs === EMPTY_OBJ ? i.refs = {} : i.refs;
			Object.defineProperty(refs, key, {
				enumerable: true,
				get: () => r.value,
				set: (val) => r.value = val
			});
		}
		return r;
	}
	function isTemplateRefKey(refs, key) {
		let desc;
		return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
	}
	var pendingSetRefMap = new WeakMap();
	function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
		if (isArray(rawRef)) {
			rawRef.forEach((r, i) => setRef(r, oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef), parentSuspense, vnode, isUnmount));
			return;
		}
		if (isAsyncWrapper(vnode) && !isUnmount) {
			if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
			return;
		}
		const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
		const value = isUnmount ? null : refValue;
		const { i: owner, r: ref } = rawRef;
		const oldRef = oldRawRef && oldRawRef.r;
		const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
		const setupState = owner.setupState;
		const rawSetupState = toRaw(setupState);
		const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
			if (isTemplateRefKey(refs, key)) return false;
			return hasOwn(rawSetupState, key);
		};
		const canSetRef = (ref2, key) => {
			if (key && isTemplateRefKey(refs, key)) return false;
			return true;
		};
		if (oldRef != null && oldRef !== ref) {
			invalidatePendingSetRef(oldRawRef);
			if (isString(oldRef)) {
				refs[oldRef] = null;
				if (canSetSetupRef(oldRef)) setupState[oldRef] = null;
			} else if (isRef(oldRef)) {
				const oldRawRefAtom = oldRawRef;
				if (canSetRef(oldRef, oldRawRefAtom.k)) oldRef.value = null;
				if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
			}
		}
		if (isFunction(ref)) callWithErrorHandling(ref, owner, 12, [value, refs]);
		else {
			const _isString = isString(ref);
			const _isRef = isRef(ref);
			if (_isString || _isRef) {
				const doSet = () => {
					if (rawRef.f) {
						const existing = _isString ? canSetSetupRef(ref) ? setupState[ref] : refs[ref] : canSetRef(ref) || !rawRef.k ? ref.value : refs[rawRef.k];
						if (isUnmount) isArray(existing) && remove(existing, refValue);
						else if (!isArray(existing)) if (_isString) {
							refs[ref] = [refValue];
							if (canSetSetupRef(ref)) setupState[ref] = refs[ref];
						} else {
							const newVal = [refValue];
							if (canSetRef(ref, rawRef.k)) ref.value = newVal;
							if (rawRef.k) refs[rawRef.k] = newVal;
						}
						else if (!existing.includes(refValue)) existing.push(refValue);
					} else if (_isString) {
						refs[ref] = value;
						if (canSetSetupRef(ref)) setupState[ref] = value;
					} else if (_isRef) {
						if (canSetRef(ref, rawRef.k)) ref.value = value;
						if (rawRef.k) refs[rawRef.k] = value;
					}
				};
				if (value) {
					const job = () => {
						doSet();
						pendingSetRefMap.delete(rawRef);
					};
					job.id = -1;
					pendingSetRefMap.set(rawRef, job);
					queuePostRenderEffect(job, parentSuspense);
				} else {
					invalidatePendingSetRef(rawRef);
					doSet();
				}
			}
		}
	}
	function invalidatePendingSetRef(rawRef) {
		const pendingSetRef = pendingSetRefMap.get(rawRef);
		if (pendingSetRef) {
			pendingSetRef.flags |= 8;
			pendingSetRefMap.delete(rawRef);
		}
	}
	getGlobalThis().requestIdleCallback;
	getGlobalThis().cancelIdleCallback;
	var isAsyncWrapper = (i) => !!i.type.__asyncLoader;
	var isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
	function onActivated(hook, target) {
		registerKeepAliveHook(hook, "a", target);
	}
	function onDeactivated(hook, target) {
		registerKeepAliveHook(hook, "da", target);
	}
	function registerKeepAliveHook(hook, type, target = currentInstance) {
		const wrappedHook = hook.__wdc || (hook.__wdc = () => {
			let current = target;
			while (current) {
				if (current.isDeactivated) return;
				current = current.parent;
			}
			return hook();
		});
		injectHook(type, wrappedHook, target);
		if (target) {
			let current = target.parent;
			while (current && current.parent) {
				if (isKeepAlive(current.parent.vnode)) injectToKeepAliveRoot(wrappedHook, type, target, current);
				current = current.parent;
			}
		}
	}
	function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
		const injected = injectHook(type, hook, keepAliveRoot, true);
		onUnmounted(() => {
			remove(keepAliveRoot[type], injected);
		}, target);
	}
	function injectHook(type, hook, target = currentInstance, prepend = false) {
		if (target) {
			const hooks = target[type] || (target[type] = []);
			const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
				pauseTracking();
				const reset = setCurrentInstance(target);
				const res = callWithAsyncErrorHandling(hook, target, type, args);
				reset();
				resetTracking();
				return res;
			});
			if (prepend) hooks.unshift(wrappedHook);
			else hooks.push(wrappedHook);
			return wrappedHook;
		}
	}
	var createHook = (lifecycle) => (hook, target = currentInstance) => {
		if (!isInSSRComponentSetup || lifecycle === "sp") injectHook(lifecycle, (...args) => hook(...args), target);
	};
	var onBeforeMount = createHook("bm");
	var onMounted = createHook("m");
	var onBeforeUpdate = createHook("bu");
	var onUpdated = createHook("u");
	var onBeforeUnmount = createHook("bum");
	var onUnmounted = createHook("um");
	var onServerPrefetch = createHook("sp");
	var onRenderTriggered = createHook("rtg");
	var onRenderTracked = createHook("rtc");
	function onErrorCaptured(hook, target = currentInstance) {
		injectHook("ec", hook, target);
	}
	var COMPONENTS = "components";
	var NULL_DYNAMIC_COMPONENT = Symbol.for("v-ndc");
	function resolveDynamicComponent(component) {
		if (isString(component)) return resolveAsset(COMPONENTS, component, false) || component;
		else return component || NULL_DYNAMIC_COMPONENT;
	}
	function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
		const instance = currentRenderingInstance || currentInstance;
		if (instance) {
			const Component = instance.type;
			if (type === COMPONENTS) {
				const selfName = getComponentName(Component, false);
				if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) return Component;
			}
			const res = resolve(instance[type] || Component[type], name) || resolve(instance.appContext[type], name);
			if (!res && maybeSelfReference) return Component;
			return res;
		}
	}
	function resolve(registry, name) {
		return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
	}
	function renderList(source, renderItem, cache, index) {
		let ret;
		const cached = cache && cache[index];
		const sourceIsArray = isArray(source);
		if (sourceIsArray || isString(source)) {
			const sourceIsReactiveArray = sourceIsArray && isReactive(source);
			let needsWrap = false;
			let isReadonlySource = false;
			if (sourceIsReactiveArray) {
				needsWrap = !isShallow(source);
				isReadonlySource = isReadonly(source);
				source = shallowReadArray(source);
			}
			ret = new Array(source.length);
			for (let i = 0, l = source.length; i < l; i++) ret[i] = renderItem(needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i], i, void 0, cached && cached[i]);
		} else if (typeof source === "number") {
			ret = new Array(source);
			for (let i = 0; i < source; i++) ret[i] = renderItem(i + 1, i, void 0, cached && cached[i]);
		} else if (isObject(source)) if (source[Symbol.iterator]) ret = Array.from(source, (item, i) => renderItem(item, i, void 0, cached && cached[i]));
		else {
			const keys = Object.keys(source);
			ret = new Array(keys.length);
			for (let i = 0, l = keys.length; i < l; i++) {
				const key = keys[i];
				ret[i] = renderItem(source[key], key, i, cached && cached[i]);
			}
		}
		else ret = [];
		if (cache) cache[index] = ret;
		return ret;
	}
	function renderSlot(slots, name, props = {}, fallback, noSlotted) {
		if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
			const hasProps = Object.keys(props).length > 0;
			if (name !== "default") props.name = name;
			return openBlock(), createBlock(Fragment, null, [createVNode("slot", props, fallback && fallback())], hasProps ? -2 : 64);
		}
		let slot = slots[name];
		if (slot && slot._c) slot._d = false;
		openBlock();
		const validSlotContent = slot && ensureValidVNode(slot(props));
		const slotKey = props.key || validSlotContent && validSlotContent.key;
		const rendered = createBlock(Fragment, { key: (slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + (!validSlotContent && fallback ? "_fb" : "") }, validSlotContent || (fallback ? fallback() : []), validSlotContent && slots._ === 1 ? 64 : -2);
		if (!noSlotted && rendered.scopeId) rendered.slotScopeIds = [rendered.scopeId + "-s"];
		if (slot && slot._c) slot._d = true;
		return rendered;
	}
	function ensureValidVNode(vnodes) {
		return vnodes.some((child) => {
			if (!isVNode(child)) return true;
			if (child.type === Comment) return false;
			if (child.type === Fragment && !ensureValidVNode(child.children)) return false;
			return true;
		}) ? vnodes : null;
	}
	var getPublicInstance = (i) => {
		if (!i) return null;
		if (isStatefulComponent(i)) return getComponentPublicInstance(i);
		return getPublicInstance(i.parent);
	};
	var publicPropertiesMap = extend(Object.create(null), {
		$: (i) => i,
		$el: (i) => i.vnode.el,
		$data: (i) => i.data,
		$props: (i) => i.props,
		$attrs: (i) => i.attrs,
		$slots: (i) => i.slots,
		$refs: (i) => i.refs,
		$parent: (i) => getPublicInstance(i.parent),
		$root: (i) => getPublicInstance(i.root),
		$host: (i) => i.ce,
		$emit: (i) => i.emit,
		$options: (i) => resolveMergedOptions(i),
		$forceUpdate: (i) => i.f || (i.f = () => {
			queueJob(i.update);
		}),
		$nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
		$watch: (i) => instanceWatch.bind(i)
	});
	var hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
	var PublicInstanceProxyHandlers = {
		get({ _: instance }, key) {
			if (key === "__v_skip") return true;
			const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
			if (key[0] !== "$") {
				const n = accessCache[key];
				if (n !== void 0) switch (n) {
					case 1: return setupState[key];
					case 2: return data[key];
					case 4: return ctx[key];
					case 3: return props[key];
				}
				else if (hasSetupBinding(setupState, key)) {
					accessCache[key] = 1;
					return setupState[key];
				} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
					accessCache[key] = 2;
					return data[key];
				} else if (hasOwn(props, key)) {
					accessCache[key] = 3;
					return props[key];
				} else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
					accessCache[key] = 4;
					return ctx[key];
				} else if (shouldCacheAccess) accessCache[key] = 0;
			}
			const publicGetter = publicPropertiesMap[key];
			let cssModule, globalProperties;
			if (publicGetter) {
				if (key === "$attrs") track(instance.attrs, "get", "");
				return publicGetter(instance);
			} else if ((cssModule = type.__cssModules) && (cssModule = cssModule[key])) return cssModule;
			else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
				accessCache[key] = 4;
				return ctx[key];
			} else if (globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)) return globalProperties[key];
		},
		set({ _: instance }, key, value) {
			const { data, setupState, ctx } = instance;
			if (hasSetupBinding(setupState, key)) {
				setupState[key] = value;
				return true;
			} else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
				data[key] = value;
				return true;
			} else if (hasOwn(instance.props, key)) return false;
			if (key[0] === "$" && key.slice(1) in instance) return false;
			else ctx[key] = value;
			return true;
		},
		has({ _: { data, setupState, accessCache, ctx, appContext, props, type } }, key) {
			let cssModules;
			return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
		},
		defineProperty(target, key, descriptor) {
			if (descriptor.get != null) target._.accessCache[key] = 0;
			else if (hasOwn(descriptor, "value")) this.set(target, key, descriptor.value, null);
			return Reflect.defineProperty(target, key, descriptor);
		}
	};
	function normalizePropsOrEmits(props) {
		return isArray(props) ? props.reduce((normalized, p) => (normalized[p] = null, normalized), {}) : props;
	}
	function mergeModels(a, b) {
		if (!a || !b) return a || b;
		if (isArray(a) && isArray(b)) return a.concat(b);
		return extend({}, normalizePropsOrEmits(a), normalizePropsOrEmits(b));
	}
	var shouldCacheAccess = true;
	function applyOptions(instance) {
		const options = resolveMergedOptions(instance);
		const publicThis = instance.proxy;
		const ctx = instance.ctx;
		shouldCacheAccess = false;
		if (options.beforeCreate) callHook$1(options.beforeCreate, instance, "bc");
		const { data: dataOptions, computed: computedOptions, methods, watch: watchOptions, provide: provideOptions, inject: injectOptions, created, beforeMount, mounted, beforeUpdate, updated, activated, deactivated, beforeDestroy, beforeUnmount, destroyed, unmounted, render, renderTracked, renderTriggered, errorCaptured, serverPrefetch, expose, inheritAttrs, components, directives, filters } = options;
		const checkDuplicateProperties = null;
		if (injectOptions) resolveInjections(injectOptions, ctx, checkDuplicateProperties);
		if (methods) for (const key in methods) {
			const methodHandler = methods[key];
			if (isFunction(methodHandler)) ctx[key] = methodHandler.bind(publicThis);
		}
		if (dataOptions) {
			const data = dataOptions.call(publicThis, publicThis);
			if (!isObject(data)) {} else instance.data = reactive(data);
		}
		shouldCacheAccess = true;
		if (computedOptions) for (const key in computedOptions) {
			const opt = computedOptions[key];
			const c = computed({
				get: isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP,
				set: !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP
			});
			Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => c.value,
				set: (v) => c.value = v
			});
		}
		if (watchOptions) for (const key in watchOptions) createWatcher(watchOptions[key], ctx, publicThis, key);
		if (provideOptions) {
			const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
			Reflect.ownKeys(provides).forEach((key) => {
				provide(key, provides[key]);
			});
		}
		if (created) callHook$1(created, instance, "c");
		function registerLifecycleHook(register, hook) {
			if (isArray(hook)) hook.forEach((_hook) => register(_hook.bind(publicThis)));
			else if (hook) register(hook.bind(publicThis));
		}
		registerLifecycleHook(onBeforeMount, beforeMount);
		registerLifecycleHook(onMounted, mounted);
		registerLifecycleHook(onBeforeUpdate, beforeUpdate);
		registerLifecycleHook(onUpdated, updated);
		registerLifecycleHook(onActivated, activated);
		registerLifecycleHook(onDeactivated, deactivated);
		registerLifecycleHook(onErrorCaptured, errorCaptured);
		registerLifecycleHook(onRenderTracked, renderTracked);
		registerLifecycleHook(onRenderTriggered, renderTriggered);
		registerLifecycleHook(onBeforeUnmount, beforeUnmount);
		registerLifecycleHook(onUnmounted, unmounted);
		registerLifecycleHook(onServerPrefetch, serverPrefetch);
		if (isArray(expose)) {
			if (expose.length) {
				const exposed = instance.exposed || (instance.exposed = {});
				expose.forEach((key) => {
					Object.defineProperty(exposed, key, {
						get: () => publicThis[key],
						set: (val) => publicThis[key] = val,
						enumerable: true
					});
				});
			} else if (!instance.exposed) instance.exposed = {};
		}
		if (render && instance.render === NOOP) instance.render = render;
		if (inheritAttrs != null) instance.inheritAttrs = inheritAttrs;
		if (components) instance.components = components;
		if (directives) instance.directives = directives;
		if (serverPrefetch) markAsyncBoundary(instance);
	}
	function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
		if (isArray(injectOptions)) injectOptions = normalizeInject(injectOptions);
		for (const key in injectOptions) {
			const opt = injectOptions[key];
			let injected;
			if (isObject(opt)) if ("default" in opt) injected = inject(opt.from || key, opt.default, true);
			else injected = inject(opt.from || key);
			else injected = inject(opt);
			if (isRef(injected)) Object.defineProperty(ctx, key, {
				enumerable: true,
				configurable: true,
				get: () => injected.value,
				set: (v) => injected.value = v
			});
			else ctx[key] = injected;
		}
	}
	function callHook$1(hook, instance, type) {
		callWithAsyncErrorHandling(isArray(hook) ? hook.map((h) => h.bind(instance.proxy)) : hook.bind(instance.proxy), instance, type);
	}
	function createWatcher(raw, ctx, publicThis, key) {
		let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
		if (isString(raw)) {
			const handler = ctx[raw];
			if (isFunction(handler)) watch(getter, handler);
		} else if (isFunction(raw)) watch(getter, raw.bind(publicThis));
		else if (isObject(raw)) if (isArray(raw)) raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
		else {
			const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
			if (isFunction(handler)) watch(getter, handler, raw);
		}
	}
	function resolveMergedOptions(instance) {
		const base = instance.type;
		const { mixins, extends: extendsOptions } = base;
		const { mixins: globalMixins, optionsCache: cache, config: { optionMergeStrategies } } = instance.appContext;
		const cached = cache.get(base);
		let resolved;
		if (cached) resolved = cached;
		else if (!globalMixins.length && !mixins && !extendsOptions) resolved = base;
		else {
			resolved = {};
			if (globalMixins.length) globalMixins.forEach((m) => mergeOptions(resolved, m, optionMergeStrategies, true));
			mergeOptions(resolved, base, optionMergeStrategies);
		}
		if (isObject(base)) cache.set(base, resolved);
		return resolved;
	}
	function mergeOptions(to, from, strats, asMixin = false) {
		const { mixins, extends: extendsOptions } = from;
		if (extendsOptions) mergeOptions(to, extendsOptions, strats, true);
		if (mixins) mixins.forEach((m) => mergeOptions(to, m, strats, true));
		for (const key in from) if (asMixin && key === "expose") {} else {
			const strat = internalOptionMergeStrats[key] || strats && strats[key];
			to[key] = strat ? strat(to[key], from[key]) : from[key];
		}
		return to;
	}
	var internalOptionMergeStrats = {
		data: mergeDataFn,
		props: mergeEmitsOrPropsOptions,
		emits: mergeEmitsOrPropsOptions,
		methods: mergeObjectOptions,
		computed: mergeObjectOptions,
		beforeCreate: mergeAsArray,
		created: mergeAsArray,
		beforeMount: mergeAsArray,
		mounted: mergeAsArray,
		beforeUpdate: mergeAsArray,
		updated: mergeAsArray,
		beforeDestroy: mergeAsArray,
		beforeUnmount: mergeAsArray,
		destroyed: mergeAsArray,
		unmounted: mergeAsArray,
		activated: mergeAsArray,
		deactivated: mergeAsArray,
		errorCaptured: mergeAsArray,
		serverPrefetch: mergeAsArray,
		components: mergeObjectOptions,
		directives: mergeObjectOptions,
		watch: mergeWatchOptions,
		provide: mergeDataFn,
		inject: mergeInject
	};
	function mergeDataFn(to, from) {
		if (!from) return to;
		if (!to) return from;
		return function mergedDataFn() {
			return extend(isFunction(to) ? to.call(this, this) : to, isFunction(from) ? from.call(this, this) : from);
		};
	}
	function mergeInject(to, from) {
		return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
	}
	function normalizeInject(raw) {
		if (isArray(raw)) {
			const res = {};
			for (let i = 0; i < raw.length; i++) res[raw[i]] = raw[i];
			return res;
		}
		return raw;
	}
	function mergeAsArray(to, from) {
		return to ? [...new Set([].concat(to, from))] : from;
	}
	function mergeObjectOptions(to, from) {
		return to ? extend(Object.create(null), to, from) : from;
	}
	function mergeEmitsOrPropsOptions(to, from) {
		if (to) {
			if (isArray(to) && isArray(from)) return [...new Set([...to, ...from])];
			return extend(Object.create(null), normalizePropsOrEmits(to), normalizePropsOrEmits(from != null ? from : {}));
		} else return from;
	}
	function mergeWatchOptions(to, from) {
		if (!to) return from;
		if (!from) return to;
		const merged = extend(Object.create(null), to);
		for (const key in from) merged[key] = mergeAsArray(to[key], from[key]);
		return merged;
	}
	function createAppContext() {
		return {
			app: null,
			config: {
				isNativeTag: NO,
				performance: false,
				globalProperties: {},
				optionMergeStrategies: {},
				errorHandler: void 0,
				warnHandler: void 0,
				compilerOptions: {}
			},
			mixins: [],
			components: {},
			directives: {},
			provides: Object.create(null),
			optionsCache: new WeakMap(),
			propsCache: new WeakMap(),
			emitsCache: new WeakMap()
		};
	}
	var uid$1 = 0;
	function createAppAPI(render, hydrate) {
		return function createApp(rootComponent, rootProps = null) {
			if (!isFunction(rootComponent)) rootComponent = extend({}, rootComponent);
			if (rootProps != null && !isObject(rootProps)) rootProps = null;
			const context = createAppContext();
			const installedPlugins = new WeakSet();
			const pluginCleanupFns = [];
			let isMounted = false;
			const app = context.app = {
				_uid: uid$1++,
				_component: rootComponent,
				_props: rootProps,
				_container: null,
				_context: context,
				_instance: null,
				version: version$1,
				get config() {
					return context.config;
				},
				set config(v) {},
				use(plugin, ...options) {
					if (installedPlugins.has(plugin)) {} else if (plugin && isFunction(plugin.install)) {
						installedPlugins.add(plugin);
						plugin.install(app, ...options);
					} else if (isFunction(plugin)) {
						installedPlugins.add(plugin);
						plugin(app, ...options);
					}
					return app;
				},
				mixin(mixin) {
					if (!context.mixins.includes(mixin)) context.mixins.push(mixin);
					return app;
				},
				component(name, component) {
					if (!component) return context.components[name];
					context.components[name] = component;
					return app;
				},
				directive(name, directive) {
					if (!directive) return context.directives[name];
					context.directives[name] = directive;
					return app;
				},
				mount(rootContainer, isHydrate, namespace) {
					if (!isMounted) {
						const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
						vnode.appContext = context;
						if (namespace === true) namespace = "svg";
						else if (namespace === false) namespace = void 0;
						if (isHydrate && hydrate) hydrate(vnode, rootContainer);
						else render(vnode, rootContainer, namespace);
						isMounted = true;
						app._container = rootContainer;
						rootContainer.__vue_app__ = app;
						return getComponentPublicInstance(vnode.component);
					}
				},
				onUnmount(cleanupFn) {
					pluginCleanupFns.push(cleanupFn);
				},
				unmount() {
					if (isMounted) {
						callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16);
						render(null, app._container);
						delete app._container.__vue_app__;
					}
				},
				provide(key, value) {
					context.provides[key] = value;
					return app;
				},
				runWithContext(fn) {
					const lastApp = currentApp;
					currentApp = app;
					try {
						return fn();
					} finally {
						currentApp = lastApp;
					}
				}
			};
			return app;
		};
	}
	var currentApp = null;
	function useModel(props, name, options = EMPTY_OBJ) {
		const i = getCurrentInstance();
		const camelizedName = camelize(name);
		const hyphenatedName = hyphenate(name);
		const modifiers = getModelModifiers(props, camelizedName);
		const res = customRef((track, trigger) => {
			let localValue;
			let prevSetValue = EMPTY_OBJ;
			let prevEmittedValue;
			watchSyncEffect(() => {
				const propValue = props[camelizedName];
				if (hasChanged(localValue, propValue)) {
					localValue = propValue;
					trigger();
				}
			});
			return {
				get() {
					track();
					return options.get ? options.get(localValue) : localValue;
				},
				set(value) {
					const emittedValue = options.set ? options.set(value) : value;
					if (!hasChanged(emittedValue, localValue) && !(prevSetValue !== EMPTY_OBJ && hasChanged(value, prevSetValue))) return;
					const rawProps = i.vnode.props;
					if (!(rawProps && (name in rawProps || camelizedName in rawProps || hyphenatedName in rawProps) && (`onUpdate:${name}` in rawProps || `onUpdate:${camelizedName}` in rawProps || `onUpdate:${hyphenatedName}` in rawProps))) {
						localValue = value;
						trigger();
					}
					i.emit(`update:${name}`, emittedValue);
					if (hasChanged(value, emittedValue) && hasChanged(value, prevSetValue) && !hasChanged(emittedValue, prevEmittedValue)) trigger();
					prevSetValue = value;
					prevEmittedValue = emittedValue;
				}
			};
		});
		res[Symbol.iterator] = () => {
			let i2 = 0;
			return { next() {
				if (i2 < 2) return {
					value: i2++ ? modifiers || EMPTY_OBJ : res,
					done: false
				};
				else return { done: true };
			} };
		};
		return res;
	}
	var getModelModifiers = (props, modelName) => {
		return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
	};
	function emit(instance, event, ...rawArgs) {
		if (instance.isUnmounted) return;
		const props = instance.vnode.props || EMPTY_OBJ;
		let args = rawArgs;
		const isModelListener = event.startsWith("update:");
		const modifiers = isModelListener && getModelModifiers(props, event.slice(7));
		if (modifiers) {
			if (modifiers.trim) args = rawArgs.map((a) => isString(a) ? a.trim() : a);
			if (modifiers.number) args = rawArgs.map(looseToNumber);
		}
		let handlerName;
		let handler = props[handlerName = toHandlerKey(event)] || props[handlerName = toHandlerKey(camelize(event))];
		if (!handler && isModelListener) handler = props[handlerName = toHandlerKey(hyphenate(event))];
		if (handler) callWithAsyncErrorHandling(handler, instance, 6, args);
		const onceHandler = props[handlerName + `Once`];
		if (onceHandler) {
			if (!instance.emitted) instance.emitted = {};
			else if (instance.emitted[handlerName]) return;
			instance.emitted[handlerName] = true;
			callWithAsyncErrorHandling(onceHandler, instance, 6, args);
		}
	}
	var mixinEmitsCache = new WeakMap();
	function normalizeEmitsOptions(comp, appContext, asMixin = false) {
		const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
		const cached = cache.get(comp);
		if (cached !== void 0) return cached;
		const raw = comp.emits;
		let normalized = {};
		let hasExtends = false;
		if (!isFunction(comp)) {
			const extendEmits = (raw2) => {
				const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
				if (normalizedFromExtend) {
					hasExtends = true;
					extend(normalized, normalizedFromExtend);
				}
			};
			if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendEmits);
			if (comp.extends) extendEmits(comp.extends);
			if (comp.mixins) comp.mixins.forEach(extendEmits);
		}
		if (!raw && !hasExtends) {
			if (isObject(comp)) cache.set(comp, null);
			return null;
		}
		if (isArray(raw)) raw.forEach((key) => normalized[key] = null);
		else extend(normalized, raw);
		if (isObject(comp)) cache.set(comp, normalized);
		return normalized;
	}
	function isEmitListener(options, key) {
		if (!options || !isOn(key)) return false;
		key = key.slice(2).replace(/Once$/, "");
		return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
	}
	function renderComponentRoot(instance) {
		const { type: Component, vnode, proxy, withProxy, propsOptions: [propsOptions], slots, attrs, emit, render, renderCache, props, data, setupState, ctx, inheritAttrs } = instance;
		const prev = setCurrentRenderingInstance(instance);
		let result;
		let fallthroughAttrs;
		try {
			if (vnode.shapeFlag & 4) {
				const proxyToUse = withProxy || proxy;
				const thisProxy = proxyToUse;
				result = normalizeVNode(render.call(thisProxy, proxyToUse, renderCache, props, setupState, data, ctx));
				fallthroughAttrs = attrs;
			} else {
				const render2 = Component;
				result = normalizeVNode(render2.length > 1 ? render2(props, {
					attrs,
					slots,
					emit
				}) : render2(props, null));
				fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
			}
		} catch (err) {
			blockStack.length = 0;
			handleError(err, instance, 1);
			result = createVNode(Comment);
		}
		let root = result;
		if (fallthroughAttrs && inheritAttrs !== false) {
			const keys = Object.keys(fallthroughAttrs);
			const { shapeFlag } = root;
			if (keys.length) {
				if (shapeFlag & 7) {
					if (propsOptions && keys.some(isModelListener)) fallthroughAttrs = filterModelListeners(fallthroughAttrs, propsOptions);
					root = cloneVNode(root, fallthroughAttrs, false, true);
				}
			}
		}
		if (vnode.dirs) {
			root = cloneVNode(root, null, false, true);
			root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
		}
		if (vnode.transition) setTransitionHooks(root, vnode.transition);
		result = root;
		setCurrentRenderingInstance(prev);
		return result;
	}
	var getFunctionalFallthrough = (attrs) => {
		let res;
		for (const key in attrs) if (key === "class" || key === "style" || isOn(key)) (res || (res = {}))[key] = attrs[key];
		return res;
	};
	var filterModelListeners = (attrs, props) => {
		const res = {};
		for (const key in attrs) if (!isModelListener(key) || !(key.slice(9) in props)) res[key] = attrs[key];
		return res;
	};
	function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
		const { props: prevProps, children: prevChildren, component } = prevVNode;
		const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
		const emits = component.emitsOptions;
		if (nextVNode.dirs || nextVNode.transition) return true;
		if (optimized && patchFlag >= 0) {
			if (patchFlag & 1024) return true;
			if (patchFlag & 16) {
				if (!prevProps) return !!nextProps;
				return hasPropsChanged(prevProps, nextProps, emits);
			} else if (patchFlag & 8) {
				const dynamicProps = nextVNode.dynamicProps;
				for (let i = 0; i < dynamicProps.length; i++) {
					const key = dynamicProps[i];
					if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) return true;
				}
			}
		} else {
			if (prevChildren || nextChildren) {
				if (!nextChildren || !nextChildren.$stable) return true;
			}
			if (prevProps === nextProps) return false;
			if (!prevProps) return !!nextProps;
			if (!nextProps) return true;
			return hasPropsChanged(prevProps, nextProps, emits);
		}
		return false;
	}
	function hasPropsChanged(prevProps, nextProps, emitsOptions) {
		const nextKeys = Object.keys(nextProps);
		if (nextKeys.length !== Object.keys(prevProps).length) return true;
		for (let i = 0; i < nextKeys.length; i++) {
			const key = nextKeys[i];
			if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) return true;
		}
		return false;
	}
	function hasPropValueChanged(nextProps, prevProps, key) {
		const nextProp = nextProps[key];
		const prevProp = prevProps[key];
		if (key === "style" && isObject(nextProp) && isObject(prevProp)) return !looseEqual(nextProp, prevProp);
		return nextProp !== prevProp;
	}
	function updateHOCHostEl({ vnode, parent, suspense }, el) {
		while (parent) {
			const root = parent.subTree;
			if (root.suspense && root.suspense.activeBranch === vnode) {
				root.suspense.vnode.el = root.el = el;
				vnode = root;
			}
			if (root === vnode) {
				(vnode = parent.vnode).el = el;
				parent = parent.parent;
			} else break;
		}
		if (suspense && suspense.activeBranch === vnode) suspense.vnode.el = el;
	}
	var internalObjectProto = {};
	var createInternalObject = () => Object.create(internalObjectProto);
	var isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
	function initProps(instance, rawProps, isStateful, isSSR = false) {
		const props = {};
		const attrs = createInternalObject();
		instance.propsDefaults = Object.create(null);
		setFullProps(instance, rawProps, props, attrs);
		for (const key in instance.propsOptions[0]) if (!(key in props)) props[key] = void 0;
		if (isStateful) instance.props = isSSR ? props : shallowReactive(props);
		else if (!instance.type.props) instance.props = attrs;
		else instance.props = props;
		instance.attrs = attrs;
	}
	function updateProps(instance, rawProps, rawPrevProps, optimized) {
		const { props, attrs, vnode: { patchFlag } } = instance;
		const rawCurrentProps = toRaw(props);
		const [options] = instance.propsOptions;
		let hasAttrsChanged = false;
		if ((optimized || patchFlag > 0) && !(patchFlag & 16)) {
			if (patchFlag & 8) {
				const propsToUpdate = instance.vnode.dynamicProps;
				for (let i = 0; i < propsToUpdate.length; i++) {
					let key = propsToUpdate[i];
					if (isEmitListener(instance.emitsOptions, key)) continue;
					const value = rawProps[key];
					if (options) if (hasOwn(attrs, key)) {
						if (value !== attrs[key]) {
							attrs[key] = value;
							hasAttrsChanged = true;
						}
					} else {
						const camelizedKey = camelize(key);
						props[camelizedKey] = resolvePropValue(options, rawCurrentProps, camelizedKey, value, instance, false);
					}
					else if (value !== attrs[key]) {
						attrs[key] = value;
						hasAttrsChanged = true;
					}
				}
			}
		} else {
			if (setFullProps(instance, rawProps, props, attrs)) hasAttrsChanged = true;
			let kebabKey;
			for (const key in rawCurrentProps) if (!rawProps || !hasOwn(rawProps, key) && ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) if (options) {
				if (rawPrevProps && (rawPrevProps[key] !== void 0 || rawPrevProps[kebabKey] !== void 0)) props[key] = resolvePropValue(options, rawCurrentProps, key, void 0, instance, true);
			} else delete props[key];
			if (attrs !== rawCurrentProps) {
				for (const key in attrs) if (!rawProps || !hasOwn(rawProps, key) && true) {
					delete attrs[key];
					hasAttrsChanged = true;
				}
			}
		}
		if (hasAttrsChanged) trigger(instance.attrs, "set", "");
	}
	function setFullProps(instance, rawProps, props, attrs) {
		const [options, needCastKeys] = instance.propsOptions;
		let hasAttrsChanged = false;
		let rawCastValues;
		if (rawProps) for (let key in rawProps) {
			if (isReservedProp(key)) continue;
			const value = rawProps[key];
			let camelKey;
			if (options && hasOwn(options, camelKey = camelize(key))) if (!needCastKeys || !needCastKeys.includes(camelKey)) props[camelKey] = value;
			else (rawCastValues || (rawCastValues = {}))[camelKey] = value;
			else if (!isEmitListener(instance.emitsOptions, key)) {
				if (!(key in attrs) || value !== attrs[key]) {
					attrs[key] = value;
					hasAttrsChanged = true;
				}
			}
		}
		if (needCastKeys) {
			const rawCurrentProps = toRaw(props);
			const castValues = rawCastValues || EMPTY_OBJ;
			for (let i = 0; i < needCastKeys.length; i++) {
				const key = needCastKeys[i];
				props[key] = resolvePropValue(options, rawCurrentProps, key, castValues[key], instance, !hasOwn(castValues, key));
			}
		}
		return hasAttrsChanged;
	}
	function resolvePropValue(options, props, key, value, instance, isAbsent) {
		const opt = options[key];
		if (opt != null) {
			const hasDefault = hasOwn(opt, "default");
			if (hasDefault && value === void 0) {
				const defaultValue = opt.default;
				if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
					const { propsDefaults } = instance;
					if (key in propsDefaults) value = propsDefaults[key];
					else {
						const reset = setCurrentInstance(instance);
						value = propsDefaults[key] = defaultValue.call(null, props);
						reset();
					}
				} else value = defaultValue;
				if (instance.ce) instance.ce._setProp(key, value);
			}
			if (opt[0]) {
				if (isAbsent && !hasDefault) value = false;
				else if (opt[1] && (value === "" || value === hyphenate(key))) value = true;
			}
		}
		return value;
	}
	var mixinPropsCache = new WeakMap();
	function normalizePropsOptions(comp, appContext, asMixin = false) {
		const cache = asMixin ? mixinPropsCache : appContext.propsCache;
		const cached = cache.get(comp);
		if (cached) return cached;
		const raw = comp.props;
		const normalized = {};
		const needCastKeys = [];
		let hasExtends = false;
		if (!isFunction(comp)) {
			const extendProps = (raw2) => {
				hasExtends = true;
				const [props, keys] = normalizePropsOptions(raw2, appContext, true);
				extend(normalized, props);
				if (keys) needCastKeys.push(...keys);
			};
			if (!asMixin && appContext.mixins.length) appContext.mixins.forEach(extendProps);
			if (comp.extends) extendProps(comp.extends);
			if (comp.mixins) comp.mixins.forEach(extendProps);
		}
		if (!raw && !hasExtends) {
			if (isObject(comp)) cache.set(comp, EMPTY_ARR);
			return EMPTY_ARR;
		}
		if (isArray(raw)) for (let i = 0; i < raw.length; i++) {
			const normalizedKey = camelize(raw[i]);
			if (validatePropName(normalizedKey)) normalized[normalizedKey] = EMPTY_OBJ;
		}
		else if (raw) for (const key in raw) {
			const normalizedKey = camelize(key);
			if (validatePropName(normalizedKey)) {
				const opt = raw[key];
				const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
				const propType = prop.type;
				let shouldCast = false;
				let shouldCastTrue = true;
				if (isArray(propType)) for (let index = 0; index < propType.length; ++index) {
					const type = propType[index];
					const typeName = isFunction(type) && type.name;
					if (typeName === "Boolean") {
						shouldCast = true;
						break;
					} else if (typeName === "String") shouldCastTrue = false;
				}
				else shouldCast = isFunction(propType) && propType.name === "Boolean";
				prop[0] = shouldCast;
				prop[1] = shouldCastTrue;
				if (shouldCast || hasOwn(prop, "default")) needCastKeys.push(normalizedKey);
			}
		}
		const res = [normalized, needCastKeys];
		if (isObject(comp)) cache.set(comp, res);
		return res;
	}
	function validatePropName(key) {
		if (key[0] !== "$" && !isReservedProp(key)) return true;
		return false;
	}
	var isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
	var normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
	var normalizeSlot = (key, rawSlot, ctx) => {
		if (rawSlot._n) return rawSlot;
		const normalized = withCtx((...args) => {
			return normalizeSlotValue(rawSlot(...args));
		}, ctx);
		normalized._c = false;
		return normalized;
	};
	var normalizeObjectSlots = (rawSlots, slots, instance) => {
		const ctx = rawSlots._ctx;
		for (const key in rawSlots) {
			if (isInternalKey(key)) continue;
			const value = rawSlots[key];
			if (isFunction(value)) slots[key] = normalizeSlot(key, value, ctx);
			else if (value != null) {
				const normalized = normalizeSlotValue(value);
				slots[key] = () => normalized;
			}
		}
	};
	var normalizeVNodeSlots = (instance, children) => {
		const normalized = normalizeSlotValue(children);
		instance.slots.default = () => normalized;
	};
	var assignSlots = (slots, children, optimized) => {
		for (const key in children) if (optimized || !isInternalKey(key)) slots[key] = children[key];
	};
	var initSlots = (instance, children, optimized) => {
		const slots = instance.slots = createInternalObject();
		if (instance.vnode.shapeFlag & 32) {
			const type = children._;
			if (type) {
				assignSlots(slots, children, optimized);
				if (optimized) def(slots, "_", type, true);
			} else normalizeObjectSlots(children, slots);
		} else if (children) normalizeVNodeSlots(instance, children);
	};
	var updateSlots = (instance, children, optimized) => {
		const { vnode, slots } = instance;
		let needDeletionCheck = true;
		let deletionComparisonTarget = EMPTY_OBJ;
		if (vnode.shapeFlag & 32) {
			const type = children._;
			if (type) if (optimized && type === 1) needDeletionCheck = false;
			else assignSlots(slots, children, optimized);
			else {
				needDeletionCheck = !children.$stable;
				normalizeObjectSlots(children, slots);
			}
			deletionComparisonTarget = children;
		} else if (children) {
			normalizeVNodeSlots(instance, children);
			deletionComparisonTarget = { default: 1 };
		}
		if (needDeletionCheck) {
			for (const key in slots) if (!isInternalKey(key) && deletionComparisonTarget[key] == null) delete slots[key];
		}
	};
	var queuePostRenderEffect = queueEffectWithSuspense;
	function createRenderer(options) {
		return baseCreateRenderer(options);
	}
	function baseCreateRenderer(options, createHydrationFns) {
		const target = getGlobalThis();
		target.__VUE__ = true;
		const { insert: hostInsert, remove: hostRemove, patchProp: hostPatchProp, createElement: hostCreateElement, createText: hostCreateText, createComment: hostCreateComment, setText: hostSetText, setElementText: hostSetElementText, parentNode: hostParentNode, nextSibling: hostNextSibling, setScopeId: hostSetScopeId = NOOP, insertStaticContent: hostInsertStaticContent } = options;
		const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
			if (n1 === n2) return;
			if (n1 && !isSameVNodeType(n1, n2)) {
				anchor = getNextHostNode(n1);
				unmount(n1, parentComponent, parentSuspense, true);
				n1 = null;
			}
			if (n2.patchFlag === -2) {
				optimized = false;
				n2.dynamicChildren = null;
			}
			const { type, ref, shapeFlag } = n2;
			switch (type) {
				case Text:
					processText(n1, n2, container, anchor);
					break;
				case Comment:
					processCommentNode(n1, n2, container, anchor);
					break;
				case Static:
					if (n1 == null) mountStaticNode(n2, container, anchor, namespace);
					break;
				case Fragment:
					processFragment(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					break;
				default: if (shapeFlag & 1) processElement(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else if (shapeFlag & 6) processComponent(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else if (shapeFlag & 64) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
				else if (shapeFlag & 128) type.process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals);
			}
			if (ref != null && parentComponent) setRef(ref, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
			else if (ref == null && n1 && n1.ref != null) setRef(n1.ref, null, parentSuspense, n1, true);
		};
		const processText = (n1, n2, container, anchor) => {
			if (n1 == null) hostInsert(n2.el = hostCreateText(n2.children), container, anchor);
			else {
				const el = n2.el = n1.el;
				if (n2.children !== n1.children) hostSetText(el, n2.children);
			}
		};
		const processCommentNode = (n1, n2, container, anchor) => {
			if (n1 == null) hostInsert(n2.el = hostCreateComment(n2.children || ""), container, anchor);
			else n2.el = n1.el;
		};
		const mountStaticNode = (n2, container, anchor, namespace) => {
			[n2.el, n2.anchor] = hostInsertStaticContent(n2.children, container, anchor, namespace, n2.el, n2.anchor);
		};
		const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
			let next;
			while (el && el !== anchor) {
				next = hostNextSibling(el);
				hostInsert(el, container, nextSibling);
				el = next;
			}
			hostInsert(anchor, container, nextSibling);
		};
		const removeStaticNode = ({ el, anchor }) => {
			let next;
			while (el && el !== anchor) {
				next = hostNextSibling(el);
				hostRemove(el);
				el = next;
			}
			hostRemove(anchor);
		};
		const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			if (n2.type === "svg") namespace = "svg";
			else if (n2.type === "math") namespace = "mathml";
			if (n1 == null) mountElement(n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else {
				const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
				try {
					if (customElement) customElement._beginPatch();
					patchElement(n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				} finally {
					if (customElement) customElement._endPatch();
				}
			}
		};
		const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			let el;
			let vnodeHook;
			const { props, shapeFlag, transition, dirs } = vnode;
			el = vnode.el = hostCreateElement(vnode.type, namespace, props && props.is, props);
			if (shapeFlag & 8) hostSetElementText(el, vnode.children);
			else if (shapeFlag & 16) mountChildren(vnode.children, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(vnode, namespace), slotScopeIds, optimized);
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "created");
			setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
			if (props) {
				for (const key in props) if (key !== "value" && !isReservedProp(key)) hostPatchProp(el, key, null, props[key], namespace, parentComponent);
				if ("value" in props) hostPatchProp(el, "value", null, props.value, namespace);
				if (vnodeHook = props.onVnodeBeforeMount) invokeVNodeHook(vnodeHook, parentComponent, vnode);
			}
			if (dirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
			const needCallTransitionHooks = needTransition(parentSuspense, transition);
			if (needCallTransitionHooks) transition.beforeEnter(el);
			hostInsert(el, container, anchor);
			if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) queuePostRenderEffect(() => {
				try {
					vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
					needCallTransitionHooks && transition.enter(el);
					dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
				} finally {}
			}, parentSuspense);
		};
		const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
			if (scopeId) hostSetScopeId(el, scopeId);
			if (slotScopeIds) for (let i = 0; i < slotScopeIds.length; i++) hostSetScopeId(el, slotScopeIds[i]);
			if (parentComponent) {
				let subTree = parentComponent.subTree;
				if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
					const parentVNode = parentComponent.vnode;
					setScopeId(el, parentVNode, parentVNode.scopeId, parentVNode.slotScopeIds, parentComponent.parent);
				}
			}
		};
		const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
			for (let i = start; i < children.length; i++) patch(null, children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]), container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		};
		const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			const el = n2.el = n1.el;
			let { patchFlag, dynamicChildren, dirs } = n2;
			patchFlag |= n1.patchFlag & 16;
			const oldProps = n1.props || EMPTY_OBJ;
			const newProps = n2.props || EMPTY_OBJ;
			let vnodeHook;
			parentComponent && toggleRecurse(parentComponent, false);
			if (vnodeHook = newProps.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
			if (dirs) invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
			parentComponent && toggleRecurse(parentComponent, true);
			if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) hostSetElementText(el, "");
			if (dynamicChildren) patchBlockChildren(n1.dynamicChildren, dynamicChildren, el, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds);
			else if (!optimized) patchChildren(n1, n2, el, null, parentComponent, parentSuspense, resolveChildrenNamespace(n2, namespace), slotScopeIds, false);
			if (patchFlag > 0) {
				if (patchFlag & 16) patchProps(el, oldProps, newProps, parentComponent, namespace);
				else {
					if (patchFlag & 2) {
						if (oldProps.class !== newProps.class) hostPatchProp(el, "class", null, newProps.class, namespace);
					}
					if (patchFlag & 4) hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
					if (patchFlag & 8) {
						const propsToUpdate = n2.dynamicProps;
						for (let i = 0; i < propsToUpdate.length; i++) {
							const key = propsToUpdate[i];
							const prev = oldProps[key];
							const next = newProps[key];
							if (next !== prev || key === "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
						}
					}
				}
				if (patchFlag & 1) {
					if (n1.children !== n2.children) hostSetElementText(el, n2.children);
				}
			} else if (!optimized && dynamicChildren == null) patchProps(el, oldProps, newProps, parentComponent, namespace);
			if ((vnodeHook = newProps.onVnodeUpdated) || dirs) queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
				dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
			}, parentSuspense);
		};
		const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
			for (let i = 0; i < newChildren.length; i++) {
				const oldVNode = oldChildren[i];
				const newVNode = newChildren[i];
				patch(oldVNode, newVNode, oldVNode.el && (oldVNode.type === Fragment || !isSameVNodeType(oldVNode, newVNode) || oldVNode.shapeFlag & 198) ? hostParentNode(oldVNode.el) : fallbackContainer, null, parentComponent, parentSuspense, namespace, slotScopeIds, true);
			}
		};
		const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
			if (oldProps !== newProps) {
				if (oldProps !== EMPTY_OBJ) {
					for (const key in oldProps) if (!isReservedProp(key) && !(key in newProps)) hostPatchProp(el, key, oldProps[key], null, namespace, parentComponent);
				}
				for (const key in newProps) {
					if (isReservedProp(key)) continue;
					const next = newProps[key];
					const prev = oldProps[key];
					if (next !== prev && key !== "value") hostPatchProp(el, key, prev, next, namespace, parentComponent);
				}
				if ("value" in newProps) hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
			}
		};
		const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
			const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
			let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
			if (fragmentSlotScopeIds) slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
			if (n1 == null) {
				hostInsert(fragmentStartAnchor, container, anchor);
				hostInsert(fragmentEndAnchor, container, anchor);
				mountChildren(n2.children || [], container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			} else if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
				patchBlockChildren(n1.dynamicChildren, dynamicChildren, container, parentComponent, parentSuspense, namespace, slotScopeIds);
				if (n2.key != null || parentComponent && n2 === parentComponent.subTree) traverseStaticChildren(n1, n2, true);
			} else patchChildren(n1, n2, container, fragmentEndAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
		};
		const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			n2.slotScopeIds = slotScopeIds;
			if (n1 == null) if (n2.shapeFlag & 512) parentComponent.ctx.activate(n2, container, anchor, namespace, optimized);
			else mountComponent(n2, container, anchor, parentComponent, parentSuspense, namespace, optimized);
			else updateComponent(n1, n2, optimized);
		};
		const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
			const instance = initialVNode.component = createComponentInstance(initialVNode, parentComponent, parentSuspense);
			if (isKeepAlive(initialVNode)) instance.ctx.renderer = internals;
			setupComponent(instance, false, optimized);
			if (instance.asyncDep) {
				parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized);
				if (!initialVNode.el) {
					const placeholder = instance.subTree = createVNode(Comment);
					processCommentNode(null, placeholder, container, anchor);
					initialVNode.placeholder = placeholder.el;
				}
			} else setupRenderEffect(instance, initialVNode, container, anchor, parentSuspense, namespace, optimized);
		};
		const updateComponent = (n1, n2, optimized) => {
			const instance = n2.component = n1.component;
			if (shouldUpdateComponent(n1, n2, optimized)) if (instance.asyncDep && !instance.asyncResolved) {
				updateComponentPreRender(instance, n2, optimized);
				return;
			} else {
				instance.next = n2;
				instance.update();
			}
			else {
				n2.el = n1.el;
				instance.vnode = n2;
			}
		};
		const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
			const componentUpdateFn = () => {
				if (!instance.isMounted) {
					let vnodeHook;
					const { el, props } = initialVNode;
					const { bm, m, parent, root, type } = instance;
					const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
					toggleRecurse(instance, false);
					if (bm) invokeArrayFns(bm);
					if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) invokeVNodeHook(vnodeHook, parent, initialVNode);
					toggleRecurse(instance, true);
					if (el && hydrateNode) {
						const hydrateSubTree = () => {
							instance.subTree = renderComponentRoot(instance);
							hydrateNode(el, instance.subTree, instance, parentSuspense, null);
						};
						if (isAsyncWrapperVNode && type.__asyncHydrate) type.__asyncHydrate(el, instance, hydrateSubTree);
						else hydrateSubTree();
					} else {
						if (root.ce && root.ce._hasShadowRoot()) root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : void 0);
						const subTree = instance.subTree = renderComponentRoot(instance);
						patch(null, subTree, container, anchor, instance, parentSuspense, namespace);
						initialVNode.el = subTree.el;
					}
					if (m) queuePostRenderEffect(m, parentSuspense);
					if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
						const scopedInitialVNode = initialVNode;
						queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode), parentSuspense);
					}
					if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) instance.a && queuePostRenderEffect(instance.a, parentSuspense);
					instance.isMounted = true;
					initialVNode = container = anchor = null;
				} else {
					let { next, bu, u, parent, vnode } = instance;
					{
						const nonHydratedAsyncRoot = locateNonHydratedAsyncRoot(instance);
						if (nonHydratedAsyncRoot) {
							if (next) {
								next.el = vnode.el;
								updateComponentPreRender(instance, next, optimized);
							}
							nonHydratedAsyncRoot.asyncDep.then(() => {
								queuePostRenderEffect(() => {
									if (!instance.isUnmounted) update();
								}, parentSuspense);
							});
							return;
						}
					}
					let originNext = next;
					let vnodeHook;
					toggleRecurse(instance, false);
					if (next) {
						next.el = vnode.el;
						updateComponentPreRender(instance, next, optimized);
					} else next = vnode;
					if (bu) invokeArrayFns(bu);
					if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) invokeVNodeHook(vnodeHook, parent, next, vnode);
					toggleRecurse(instance, true);
					const nextTree = renderComponentRoot(instance);
					const prevTree = instance.subTree;
					instance.subTree = nextTree;
					patch(prevTree, nextTree, hostParentNode(prevTree.el), getNextHostNode(prevTree), instance, parentSuspense, namespace);
					next.el = nextTree.el;
					if (originNext === null) updateHOCHostEl(instance, nextTree.el);
					if (u) queuePostRenderEffect(u, parentSuspense);
					if (vnodeHook = next.props && next.props.onVnodeUpdated) queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, next, vnode), parentSuspense);
				}
			};
			instance.scope.on();
			const effect = instance.effect = new ReactiveEffect(componentUpdateFn);
			instance.scope.off();
			const update = instance.update = effect.run.bind(effect);
			const job = instance.job = effect.runIfDirty.bind(effect);
			job.i = instance;
			job.id = instance.uid;
			effect.scheduler = () => queueJob(job);
			toggleRecurse(instance, true);
			update();
		};
		const updateComponentPreRender = (instance, nextVNode, optimized) => {
			nextVNode.component = instance;
			const prevProps = instance.vnode.props;
			instance.vnode = nextVNode;
			instance.next = null;
			updateProps(instance, nextVNode.props, prevProps, optimized);
			updateSlots(instance, nextVNode.children, optimized);
			pauseTracking();
			flushPreFlushCbs(instance);
			resetTracking();
		};
		const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
			const c1 = n1 && n1.children;
			const prevShapeFlag = n1 ? n1.shapeFlag : 0;
			const c2 = n2.children;
			const { patchFlag, shapeFlag } = n2;
			if (patchFlag > 0) {
				if (patchFlag & 128) {
					patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					return;
				} else if (patchFlag & 256) {
					patchUnkeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					return;
				}
			}
			if (shapeFlag & 8) {
				if (prevShapeFlag & 16) unmountChildren(c1, parentComponent, parentSuspense);
				if (c2 !== c1) hostSetElementText(container, c2);
			} else if (prevShapeFlag & 16) if (shapeFlag & 16) patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			else unmountChildren(c1, parentComponent, parentSuspense, true);
			else {
				if (prevShapeFlag & 8) hostSetElementText(container, "");
				if (shapeFlag & 16) mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
		};
		const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			c1 = c1 || EMPTY_ARR;
			c2 = c2 || EMPTY_ARR;
			const oldLength = c1.length;
			const newLength = c2.length;
			const commonLength = Math.min(oldLength, newLength);
			let i;
			for (i = 0; i < commonLength; i++) {
				const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				patch(c1[i], nextChild, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
			}
			if (oldLength > newLength) unmountChildren(c1, parentComponent, parentSuspense, true, false, commonLength);
			else mountChildren(c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, commonLength);
		};
		const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
			let i = 0;
			const l2 = c2.length;
			let e1 = c1.length - 1;
			let e2 = l2 - 1;
			while (i <= e1 && i <= e2) {
				const n1 = c1[i];
				const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
				if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else break;
				i++;
			}
			while (i <= e1 && i <= e2) {
				const n1 = c1[e1];
				const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
				if (isSameVNodeType(n1, n2)) patch(n1, n2, container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
				else break;
				e1--;
				e2--;
			}
			if (i > e1) {
				if (i <= e2) {
					const nextPos = e2 + 1;
					const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
					while (i <= e2) {
						patch(null, c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]), container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
						i++;
					}
				}
			} else if (i > e2) while (i <= e1) {
				unmount(c1[i], parentComponent, parentSuspense, true);
				i++;
			}
			else {
				const s1 = i;
				const s2 = i;
				const keyToNewIndexMap = new Map();
				for (i = s2; i <= e2; i++) {
					const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
					if (nextChild.key != null) keyToNewIndexMap.set(nextChild.key, i);
				}
				let j;
				let patched = 0;
				const toBePatched = e2 - s2 + 1;
				let moved = false;
				let maxNewIndexSoFar = 0;
				const newIndexToOldIndexMap = new Array(toBePatched);
				for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
				for (i = s1; i <= e1; i++) {
					const prevChild = c1[i];
					if (patched >= toBePatched) {
						unmount(prevChild, parentComponent, parentSuspense, true);
						continue;
					}
					let newIndex;
					if (prevChild.key != null) newIndex = keyToNewIndexMap.get(prevChild.key);
					else for (j = s2; j <= e2; j++) if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
						newIndex = j;
						break;
					}
					if (newIndex === void 0) unmount(prevChild, parentComponent, parentSuspense, true);
					else {
						newIndexToOldIndexMap[newIndex - s2] = i + 1;
						if (newIndex >= maxNewIndexSoFar) maxNewIndexSoFar = newIndex;
						else moved = true;
						patch(prevChild, c2[newIndex], container, null, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
						patched++;
					}
				}
				const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
				j = increasingNewIndexSequence.length - 1;
				for (i = toBePatched - 1; i >= 0; i--) {
					const nextIndex = s2 + i;
					const nextChild = c2[nextIndex];
					const anchorVNode = c2[nextIndex + 1];
					const anchor = nextIndex + 1 < l2 ? anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode) : parentAnchor;
					if (newIndexToOldIndexMap[i] === 0) patch(null, nextChild, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized);
					else if (moved) if (j < 0 || i !== increasingNewIndexSequence[j]) move(nextChild, container, anchor, 2);
					else j--;
				}
			}
		};
		const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
			const { el, type, transition, children, shapeFlag } = vnode;
			if (shapeFlag & 6) {
				move(vnode.component.subTree, container, anchor, moveType);
				return;
			}
			if (shapeFlag & 128) {
				vnode.suspense.move(container, anchor, moveType);
				return;
			}
			if (shapeFlag & 64) {
				type.move(vnode, container, anchor, internals);
				return;
			}
			if (type === Fragment) {
				hostInsert(el, container, anchor);
				for (let i = 0; i < children.length; i++) move(children[i], container, anchor, moveType);
				hostInsert(vnode.anchor, container, anchor);
				return;
			}
			if (type === Static) {
				moveStaticNode(vnode, container, anchor);
				return;
			}
			if (moveType !== 2 && shapeFlag & 1 && transition) if (moveType === 0) if (transition.persisted && !el[leaveCbKey]) hostInsert(el, container, anchor);
			else {
				transition.beforeEnter(el);
				hostInsert(el, container, anchor);
				queuePostRenderEffect(() => transition.enter(el), parentSuspense);
			}
			else {
				const { leave, delayLeave, afterLeave } = transition;
				const remove2 = () => {
					if (vnode.ctx.isUnmounted) hostRemove(el);
					else hostInsert(el, container, anchor);
				};
				const performLeave = () => {
					const wasLeaving = el._isLeaving || !!el[leaveCbKey];
					if (el._isLeaving) el[leaveCbKey](true);
					if (transition.persisted && !wasLeaving) remove2();
					else leave(el, () => {
						remove2();
						afterLeave && afterLeave();
					});
				};
				if (delayLeave) delayLeave(el, remove2, performLeave);
				else performLeave();
			}
			else hostInsert(el, container, anchor);
		};
		const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
			const { type, props, ref, children, dynamicChildren, shapeFlag, patchFlag, dirs, cacheIndex, memo } = vnode;
			if (patchFlag === -2) optimized = false;
			if (ref != null) {
				pauseTracking();
				setRef(ref, null, parentSuspense, vnode, true);
				resetTracking();
			}
			if (cacheIndex != null) parentComponent.renderCache[cacheIndex] = void 0;
			if (shapeFlag & 256) {
				parentComponent.ctx.deactivate(vnode);
				return;
			}
			const shouldInvokeDirs = shapeFlag & 1 && dirs;
			const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
			let vnodeHook;
			if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) invokeVNodeHook(vnodeHook, parentComponent, vnode);
			if (shapeFlag & 6) unmountComponent(vnode.component, parentSuspense, doRemove);
			else {
				if (shapeFlag & 128) {
					vnode.suspense.unmount(parentSuspense, doRemove);
					return;
				}
				if (shouldInvokeDirs) invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
				if (shapeFlag & 64) vnode.type.remove(vnode, parentComponent, parentSuspense, internals, doRemove);
				else if (dynamicChildren && !dynamicChildren.hasOnce && (type !== Fragment || patchFlag > 0 && patchFlag & 64)) unmountChildren(dynamicChildren, parentComponent, parentSuspense, false, true);
				else if (type === Fragment && patchFlag & 384 || !optimized && shapeFlag & 16) unmountChildren(children, parentComponent, parentSuspense);
				if (doRemove) remove(vnode);
			}
			const shouldInvalidateMemo = memo != null && cacheIndex == null;
			if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) queuePostRenderEffect(() => {
				vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
				shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
				if (shouldInvalidateMemo) vnode.el = null;
			}, parentSuspense);
		};
		const remove = (vnode) => {
			const { type, el, anchor, transition } = vnode;
			if (type === Fragment) {
				removeFragment(el, anchor);
				return;
			}
			if (type === Static) {
				removeStaticNode(vnode);
				return;
			}
			const performRemove = () => {
				hostRemove(el);
				if (transition && !transition.persisted && transition.afterLeave) transition.afterLeave();
			};
			if (vnode.shapeFlag & 1 && transition && !transition.persisted) {
				const { leave, delayLeave } = transition;
				const performLeave = () => leave(el, performRemove);
				if (delayLeave) delayLeave(vnode.el, performRemove, performLeave);
				else performLeave();
			} else performRemove();
		};
		const removeFragment = (cur, end) => {
			let next;
			while (cur !== end) {
				next = hostNextSibling(cur);
				hostRemove(cur);
				cur = next;
			}
			hostRemove(end);
		};
		const unmountComponent = (instance, parentSuspense, doRemove) => {
			const { bum, scope, job, subTree, um, m, a } = instance;
			invalidateMount(m);
			invalidateMount(a);
			if (bum) invokeArrayFns(bum);
			scope.stop();
			if (job) {
				job.flags |= 8;
				unmount(subTree, instance, parentSuspense, doRemove);
			}
			if (um) queuePostRenderEffect(um, parentSuspense);
			queuePostRenderEffect(() => {
				instance.isUnmounted = true;
			}, parentSuspense);
		};
		const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
			for (let i = start; i < children.length; i++) unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
		};
		const getNextHostNode = (vnode) => {
			if (vnode.shapeFlag & 6) return getNextHostNode(vnode.component.subTree);
			if (vnode.shapeFlag & 128) return vnode.suspense.next();
			const el = hostNextSibling(vnode.anchor || vnode.el);
			const teleportEnd = el && el[TeleportEndKey];
			return teleportEnd ? hostNextSibling(teleportEnd) : el;
		};
		let isFlushing = false;
		const render = (vnode, container, namespace) => {
			let instance;
			if (vnode == null) {
				if (container._vnode) {
					unmount(container._vnode, null, null, true);
					instance = container._vnode.component;
				}
			} else patch(container._vnode || null, vnode, container, null, null, null, namespace);
			container._vnode = vnode;
			if (!isFlushing) {
				isFlushing = true;
				flushPreFlushCbs(instance);
				flushPostFlushCbs();
				isFlushing = false;
			}
		};
		const internals = {
			p: patch,
			um: unmount,
			m: move,
			r: remove,
			mt: mountComponent,
			mc: mountChildren,
			pc: patchChildren,
			pbc: patchBlockChildren,
			n: getNextHostNode,
			o: options
		};
		let hydrate;
		let hydrateNode;
		if (createHydrationFns) [hydrate, hydrateNode] = createHydrationFns(internals);
		return {
			render,
			hydrate,
			createApp: createAppAPI(render, hydrate)
		};
	}
	function resolveChildrenNamespace({ type, props }, currentNamespace) {
		return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
	}
	function toggleRecurse({ effect, job }, allowed) {
		if (allowed) {
			effect.flags |= 32;
			job.flags |= 4;
		} else {
			effect.flags &= -33;
			job.flags &= -5;
		}
	}
	function needTransition(parentSuspense, transition) {
		return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
	}
	function traverseStaticChildren(n1, n2, shallow = false) {
		const ch1 = n1.children;
		const ch2 = n2.children;
		if (isArray(ch1) && isArray(ch2)) for (let i = 0; i < ch1.length; i++) {
			const c1 = ch1[i];
			let c2 = ch2[i];
			if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
				if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
					c2 = ch2[i] = cloneIfMounted(ch2[i]);
					c2.el = c1.el;
				}
				if (!shallow && c2.patchFlag !== -2) traverseStaticChildren(c1, c2);
			}
			if (c2.type === Text) {
				if (c2.patchFlag === -1) c2 = ch2[i] = cloneIfMounted(c2);
				c2.el = c1.el;
			}
			if (c2.type === Comment && !c2.el) c2.el = c1.el;
		}
	}
	function getSequence(arr) {
		const p = arr.slice();
		const result = [0];
		let i, j, u, v, c;
		const len = arr.length;
		for (i = 0; i < len; i++) {
			const arrI = arr[i];
			if (arrI !== 0) {
				j = result[result.length - 1];
				if (arr[j] < arrI) {
					p[i] = j;
					result.push(i);
					continue;
				}
				u = 0;
				v = result.length - 1;
				while (u < v) {
					c = u + v >> 1;
					if (arr[result[c]] < arrI) u = c + 1;
					else v = c;
				}
				if (arrI < arr[result[u]]) {
					if (u > 0) p[i] = result[u - 1];
					result[u] = i;
				}
			}
		}
		u = result.length;
		v = result[u - 1];
		while (u-- > 0) {
			result[u] = v;
			v = p[v];
		}
		return result;
	}
	function locateNonHydratedAsyncRoot(instance) {
		const subComponent = instance.subTree.component;
		if (subComponent) if (subComponent.asyncDep && !subComponent.asyncResolved) return subComponent;
		else return locateNonHydratedAsyncRoot(subComponent);
	}
	function invalidateMount(hooks) {
		if (hooks) for (let i = 0; i < hooks.length; i++) hooks[i].flags |= 8;
	}
	function resolveAsyncComponentPlaceholder(anchorVnode) {
		if (anchorVnode.placeholder) return anchorVnode.placeholder;
		const instance = anchorVnode.component;
		if (instance) return resolveAsyncComponentPlaceholder(instance.subTree);
		return null;
	}
	var isSuspense = (type) => type.__isSuspense;
	function queueEffectWithSuspense(fn, suspense) {
		if (suspense && suspense.pendingBranch) if (isArray(fn)) suspense.effects.push(...fn);
		else suspense.effects.push(fn);
		else queuePostFlushCb(fn);
	}
	var Fragment = Symbol.for("v-fgt");
	var Text = Symbol.for("v-txt");
	var Comment = Symbol.for("v-cmt");
	var Static = Symbol.for("v-stc");
	var blockStack = [];
	var currentBlock = null;
	function openBlock(disableTracking = false) {
		blockStack.push(currentBlock = disableTracking ? null : []);
	}
	function closeBlock() {
		blockStack.pop();
		currentBlock = blockStack[blockStack.length - 1] || null;
	}
	var isBlockTreeEnabled = 1;
	function setBlockTracking(value, inVOnce = false) {
		isBlockTreeEnabled += value;
		if (value < 0 && currentBlock && inVOnce) currentBlock.hasOnce = true;
	}
	function setupBlock(vnode) {
		vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
		closeBlock();
		if (isBlockTreeEnabled > 0 && currentBlock) currentBlock.push(vnode);
		return vnode;
	}
	function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
		return setupBlock(createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, true));
	}
	function createBlock(type, props, children, patchFlag, dynamicProps) {
		return setupBlock(createVNode(type, props, children, patchFlag, dynamicProps, true));
	}
	function isVNode(value) {
		return value ? value.__v_isVNode === true : false;
	}
	function isSameVNodeType(n1, n2) {
		return n1.type === n2.type && n1.key === n2.key;
	}
	var normalizeKey = ({ key }) => key != null ? key : null;
	var normalizeRef = ({ ref, ref_key, ref_for }) => {
		if (typeof ref === "number") ref = "" + ref;
		return ref != null ? isString(ref) || isRef(ref) || isFunction(ref) ? {
			i: currentRenderingInstance,
			r: ref,
			k: ref_key,
			f: !!ref_for
		} : ref : null;
	};
	function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
		const vnode = {
			__v_isVNode: true,
			__v_skip: true,
			type,
			props,
			key: props && normalizeKey(props),
			ref: props && normalizeRef(props),
			scopeId: currentScopeId,
			slotScopeIds: null,
			children,
			component: null,
			suspense: null,
			ssContent: null,
			ssFallback: null,
			dirs: null,
			transition: null,
			el: null,
			anchor: null,
			target: null,
			targetStart: null,
			targetAnchor: null,
			staticCount: 0,
			shapeFlag,
			patchFlag,
			dynamicProps,
			dynamicChildren: null,
			appContext: null,
			ctx: currentRenderingInstance
		};
		if (needFullChildrenNormalization) {
			normalizeChildren(vnode, children);
			if (shapeFlag & 128) type.normalize(vnode);
		} else if (children) vnode.shapeFlag |= isString(children) ? 8 : 16;
		if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock && (vnode.patchFlag > 0 || shapeFlag & 6) && vnode.patchFlag !== 32) currentBlock.push(vnode);
		return vnode;
	}
	var createVNode = _createVNode;
	function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
		if (!type || type === NULL_DYNAMIC_COMPONENT) type = Comment;
		if (isVNode(type)) {
			const cloned = cloneVNode(type, props, true);
			if (children) normalizeChildren(cloned, children);
			if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) if (cloned.shapeFlag & 6) currentBlock[currentBlock.indexOf(type)] = cloned;
			else currentBlock.push(cloned);
			cloned.patchFlag = -2;
			return cloned;
		}
		if (isClassComponent(type)) type = type.__vccOpts;
		if (props) {
			props = guardReactiveProps(props);
			let { class: klass, style } = props;
			if (klass && !isString(klass)) props.class = normalizeClass(klass);
			if (isObject(style)) {
				if (isProxy(style) && !isArray(style)) style = extend({}, style);
				props.style = normalizeStyle(style);
			}
		}
		const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
		return createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, isBlockNode, true);
	}
	function guardReactiveProps(props) {
		if (!props) return null;
		return isProxy(props) || isInternalObject(props) ? extend({}, props) : props;
	}
	function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
		const { props, ref, patchFlag, children, transition } = vnode;
		const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
		const cloned = {
			__v_isVNode: true,
			__v_skip: true,
			type: vnode.type,
			props: mergedProps,
			key: mergedProps && normalizeKey(mergedProps),
			ref: extraProps && extraProps.ref ? mergeRef && ref ? isArray(ref) ? ref.concat(normalizeRef(extraProps)) : [ref, normalizeRef(extraProps)] : normalizeRef(extraProps) : ref,
			scopeId: vnode.scopeId,
			slotScopeIds: vnode.slotScopeIds,
			children,
			target: vnode.target,
			targetStart: vnode.targetStart,
			targetAnchor: vnode.targetAnchor,
			staticCount: vnode.staticCount,
			shapeFlag: vnode.shapeFlag,
			patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
			dynamicProps: vnode.dynamicProps,
			dynamicChildren: vnode.dynamicChildren,
			appContext: vnode.appContext,
			dirs: vnode.dirs,
			transition,
			component: vnode.component,
			suspense: vnode.suspense,
			ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
			ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
			placeholder: vnode.placeholder,
			el: vnode.el,
			anchor: vnode.anchor,
			ctx: vnode.ctx,
			ce: vnode.ce
		};
		if (transition && cloneTransition) setTransitionHooks(cloned, transition.clone(cloned));
		return cloned;
	}
	function createTextVNode(text = " ", flag = 0) {
		return createVNode(Text, null, text, flag);
	}
	function createStaticVNode(content, numberOfNodes) {
		const vnode = createVNode(Static, null, content);
		vnode.staticCount = numberOfNodes;
		return vnode;
	}
	function createCommentVNode(text = "", asBlock = false) {
		return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
	}
	function normalizeVNode(child) {
		if (child == null || typeof child === "boolean") return createVNode(Comment);
		else if (isArray(child)) return createVNode(Fragment, null, child.slice());
		else if (isVNode(child)) return cloneIfMounted(child);
		else return createVNode(Text, null, String(child));
	}
	function cloneIfMounted(child) {
		return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
	}
	function normalizeChildren(vnode, children) {
		let type = 0;
		const { shapeFlag } = vnode;
		if (children == null) children = null;
		else if (isArray(children)) type = 16;
		else if (typeof children === "object") if (shapeFlag & 65) {
			const slot = children.default;
			if (slot) {
				slot._c && (slot._d = false);
				normalizeChildren(vnode, slot());
				slot._c && (slot._d = true);
			}
			return;
		} else {
			type = 32;
			const slotFlag = children._;
			if (!slotFlag && !isInternalObject(children)) children._ctx = currentRenderingInstance;
			else if (slotFlag === 3 && currentRenderingInstance) if (currentRenderingInstance.slots._ === 1) children._ = 1;
			else {
				children._ = 2;
				vnode.patchFlag |= 1024;
			}
		}
		else if (isFunction(children)) {
			children = {
				default: children,
				_ctx: currentRenderingInstance
			};
			type = 32;
		} else {
			children = String(children);
			if (shapeFlag & 64) {
				type = 16;
				children = [createTextVNode(children)];
			} else type = 8;
		}
		vnode.children = children;
		vnode.shapeFlag |= type;
	}
	function mergeProps(...args) {
		const ret = {};
		for (let i = 0; i < args.length; i++) {
			const toMerge = args[i];
			for (const key in toMerge) if (key === "class") {
				if (ret.class !== toMerge.class) ret.class = normalizeClass([ret.class, toMerge.class]);
			} else if (key === "style") ret.style = normalizeStyle([ret.style, toMerge.style]);
			else if (isOn(key)) {
				const existing = ret[key];
				const incoming = toMerge[key];
				if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) ret[key] = existing ? [].concat(existing, incoming) : incoming;
				else if (incoming == null && existing == null && !isModelListener(key)) ret[key] = incoming;
			} else if (key !== "") ret[key] = toMerge[key];
		}
		return ret;
	}
	function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
		callWithAsyncErrorHandling(hook, instance, 7, [vnode, prevVNode]);
	}
	var emptyAppContext = createAppContext();
	var uid = 0;
	function createComponentInstance(vnode, parent, suspense) {
		const type = vnode.type;
		const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
		const instance = {
			uid: uid++,
			vnode,
			type,
			parent,
			appContext,
			root: null,
			next: null,
			subTree: null,
			effect: null,
			update: null,
			job: null,
			scope: new EffectScope(true),
			render: null,
			proxy: null,
			exposed: null,
			exposeProxy: null,
			withProxy: null,
			provides: parent ? parent.provides : Object.create(appContext.provides),
			ids: parent ? parent.ids : [
				"",
				0,
				0
			],
			accessCache: null,
			renderCache: [],
			components: null,
			directives: null,
			propsOptions: normalizePropsOptions(type, appContext),
			emitsOptions: normalizeEmitsOptions(type, appContext),
			emit: null,
			emitted: null,
			propsDefaults: EMPTY_OBJ,
			inheritAttrs: type.inheritAttrs,
			ctx: EMPTY_OBJ,
			data: EMPTY_OBJ,
			props: EMPTY_OBJ,
			attrs: EMPTY_OBJ,
			slots: EMPTY_OBJ,
			refs: EMPTY_OBJ,
			setupState: EMPTY_OBJ,
			setupContext: null,
			suspense,
			suspenseId: suspense ? suspense.pendingId : 0,
			asyncDep: null,
			asyncResolved: false,
			isMounted: false,
			isUnmounted: false,
			isDeactivated: false,
			bc: null,
			c: null,
			bm: null,
			m: null,
			bu: null,
			u: null,
			um: null,
			bum: null,
			da: null,
			a: null,
			rtg: null,
			rtc: null,
			ec: null,
			sp: null
		};
		instance.ctx = { _: instance };
		instance.root = parent ? parent.root : instance;
		instance.emit = emit.bind(null, instance);
		if (vnode.ce) vnode.ce(instance);
		return instance;
	}
	var currentInstance = null;
	var getCurrentInstance = () => currentInstance || currentRenderingInstance;
	var internalSetCurrentInstance;
	var setInSSRSetupState;
	{
		const g = getGlobalThis();
		const registerGlobalSetter = (key, setter) => {
			let setters;
			if (!(setters = g[key])) setters = g[key] = [];
			setters.push(setter);
			return (v) => {
				if (setters.length > 1) setters.forEach((set) => set(v));
				else setters[0](v);
			};
		};
		internalSetCurrentInstance = registerGlobalSetter(`__VUE_INSTANCE_SETTERS__`, (v) => currentInstance = v);
		setInSSRSetupState = registerGlobalSetter(`__VUE_SSR_SETTERS__`, (v) => isInSSRComponentSetup = v);
	}
	var setCurrentInstance = (instance) => {
		const prev = currentInstance;
		internalSetCurrentInstance(instance);
		instance.scope.on();
		return () => {
			instance.scope.off();
			internalSetCurrentInstance(prev);
		};
	};
	var unsetCurrentInstance = () => {
		currentInstance && currentInstance.scope.off();
		internalSetCurrentInstance(null);
	};
	function isStatefulComponent(instance) {
		return instance.vnode.shapeFlag & 4;
	}
	var isInSSRComponentSetup = false;
	function setupComponent(instance, isSSR = false, optimized = false) {
		isSSR && setInSSRSetupState(isSSR);
		const { props, children } = instance.vnode;
		const isStateful = isStatefulComponent(instance);
		initProps(instance, props, isStateful, isSSR);
		initSlots(instance, children, optimized || isSSR);
		const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
		isSSR && setInSSRSetupState(false);
		return setupResult;
	}
	function setupStatefulComponent(instance, isSSR) {
		const Component = instance.type;
		instance.accessCache = Object.create(null);
		instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
		const { setup } = Component;
		if (setup) {
			pauseTracking();
			const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
			const reset = setCurrentInstance(instance);
			const setupResult = callWithErrorHandling(setup, instance, 0, [instance.props, setupContext]);
			const isAsyncSetup = isPromise(setupResult);
			resetTracking();
			reset();
			if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) markAsyncBoundary(instance);
			if (isAsyncSetup) {
				setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
				if (isSSR) return setupResult.then((resolvedResult) => {
					handleSetupResult(instance, resolvedResult, isSSR);
				}).catch((e) => {
					handleError(e, instance, 0);
				});
				else instance.asyncDep = setupResult;
			} else handleSetupResult(instance, setupResult, isSSR);
		} else finishComponentSetup(instance, isSSR);
	}
	function handleSetupResult(instance, setupResult, isSSR) {
		if (isFunction(setupResult)) if (instance.type.__ssrInlineRender) instance.ssrRender = setupResult;
		else instance.render = setupResult;
		else if (isObject(setupResult)) instance.setupState = proxyRefs(setupResult);
		finishComponentSetup(instance, isSSR);
	}
	var compile;
	var installWithProxy;
	function finishComponentSetup(instance, isSSR, skipOptions) {
		const Component = instance.type;
		if (!instance.render) {
			if (!isSSR && compile && !Component.render) {
				const template = Component.template || resolveMergedOptions(instance).template;
				if (template) {
					const { isCustomElement, compilerOptions } = instance.appContext.config;
					const { delimiters, compilerOptions: componentCompilerOptions } = Component;
					Component.render = compile(template, extend(extend({
						isCustomElement,
						delimiters
					}, compilerOptions), componentCompilerOptions));
				}
			}
			instance.render = Component.render || NOOP;
			if (installWithProxy) installWithProxy(instance);
		}
		{
			const reset = setCurrentInstance(instance);
			pauseTracking();
			try {
				applyOptions(instance);
			} finally {
				resetTracking();
				reset();
			}
		}
	}
	var attrsProxyHandlers = { get(target, key) {
		track(target, "get", "");
		return target[key];
	} };
	function createSetupContext(instance) {
		const expose = (exposed) => {
			instance.exposed = exposed || {};
		};
		return {
			attrs: new Proxy(instance.attrs, attrsProxyHandlers),
			slots: instance.slots,
			emit: instance.emit,
			expose
		};
	}
	function getComponentPublicInstance(instance) {
		if (instance.exposed) return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
			get(target, key) {
				if (key in target) return target[key];
				else if (key in publicPropertiesMap) return publicPropertiesMap[key](instance);
			},
			has(target, key) {
				return key in target || key in publicPropertiesMap;
			}
		}));
		else return instance.proxy;
	}
	function getComponentName(Component, includeInferred = true) {
		return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
	}
	function isClassComponent(value) {
		return isFunction(value) && "__vccOpts" in value;
	}
	var computed = (getterOrOptions, debugOptions) => {
		return computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
	};
	function h(type, propsOrChildren, children) {
		try {
			setBlockTracking(-1);
			const l = arguments.length;
			if (l === 2) if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
				if (isVNode(propsOrChildren)) return createVNode(type, null, [propsOrChildren]);
				return createVNode(type, propsOrChildren);
			} else return createVNode(type, null, propsOrChildren);
			else {
				if (l > 3) children = Array.prototype.slice.call(arguments, 2);
				else if (l === 3 && isVNode(children)) children = [children];
				return createVNode(type, propsOrChildren, children);
			}
		} finally {
			setBlockTracking(1);
		}
	}
	var version$1 = "3.5.35";
	var policy = void 0;
	var tt = typeof window !== "undefined" && window.trustedTypes;
	if (tt) try {
		policy = tt.createPolicy("vue", { createHTML: (val) => val });
	} catch (e) {}
	var unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
	var svgNS = "http://www.w3.org/2000/svg";
	var mathmlNS = "http://www.w3.org/1998/Math/MathML";
	var doc = typeof document !== "undefined" ? document : null;
	var templateContainer = doc && doc.createElement("template");
	var nodeOps = {
		insert: (child, parent, anchor) => {
			parent.insertBefore(child, anchor || null);
		},
		remove: (child) => {
			const parent = child.parentNode;
			if (parent) parent.removeChild(child);
		},
		createElement: (tag, namespace, is, props) => {
			const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
			if (tag === "select" && props && props.multiple != null) el.setAttribute("multiple", props.multiple);
			return el;
		},
		createText: (text) => doc.createTextNode(text),
		createComment: (text) => doc.createComment(text),
		setText: (node, text) => {
			node.nodeValue = text;
		},
		setElementText: (el, text) => {
			el.textContent = text;
		},
		parentNode: (node) => node.parentNode,
		nextSibling: (node) => node.nextSibling,
		querySelector: (selector) => doc.querySelector(selector),
		setScopeId(el, id) {
			el.setAttribute(id, "");
		},
		insertStaticContent(content, parent, anchor, namespace, start, end) {
			const before = anchor ? anchor.previousSibling : parent.lastChild;
			if (start && (start === end || start.nextSibling)) while (true) {
				parent.insertBefore(start.cloneNode(true), anchor);
				if (start === end || !(start = start.nextSibling)) break;
			}
			else {
				templateContainer.innerHTML = unsafeToTrustedHTML(namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content);
				const template = templateContainer.content;
				if (namespace === "svg" || namespace === "mathml") {
					const wrapper = template.firstChild;
					while (wrapper.firstChild) template.appendChild(wrapper.firstChild);
					template.removeChild(wrapper);
				}
				parent.insertBefore(template, anchor);
			}
			return [before ? before.nextSibling : parent.firstChild, anchor ? anchor.previousSibling : parent.lastChild];
		}
	};
	var TRANSITION = "transition";
	var ANIMATION = "animation";
	var vtcKey = Symbol("_vtc");
	var DOMTransitionPropsValidators = {
		name: String,
		type: String,
		css: {
			type: Boolean,
			default: true
		},
		duration: [
			String,
			Number,
			Object
		],
		enterFromClass: String,
		enterActiveClass: String,
		enterToClass: String,
		appearFromClass: String,
		appearActiveClass: String,
		appearToClass: String,
		leaveFromClass: String,
		leaveActiveClass: String,
		leaveToClass: String
	};
	var TransitionPropsValidators = extend({}, BaseTransitionPropsValidators, DOMTransitionPropsValidators);
	var decorate$1 = (t) => {
		t.displayName = "Transition";
		t.props = TransitionPropsValidators;
		return t;
	};
	var Transition = decorate$1((props, { slots }) => h(BaseTransition, resolveTransitionProps(props), slots));
	var callHook = (hook, args = []) => {
		if (isArray(hook)) hook.forEach((h2) => h2(...args));
		else if (hook) hook(...args);
	};
	var hasExplicitCallback = (hook) => {
		return hook ? isArray(hook) ? hook.some((h2) => h2.length > 1) : hook.length > 1 : false;
	};
	function resolveTransitionProps(rawProps) {
		const baseProps = {};
		for (const key in rawProps) if (!(key in DOMTransitionPropsValidators)) baseProps[key] = rawProps[key];
		if (rawProps.css === false) return baseProps;
		const { name = "v", type, duration, enterFromClass = `${name}-enter-from`, enterActiveClass = `${name}-enter-active`, enterToClass = `${name}-enter-to`, appearFromClass = enterFromClass, appearActiveClass = enterActiveClass, appearToClass = enterToClass, leaveFromClass = `${name}-leave-from`, leaveActiveClass = `${name}-leave-active`, leaveToClass = `${name}-leave-to` } = rawProps;
		const durations = normalizeDuration(duration);
		const enterDuration = durations && durations[0];
		const leaveDuration = durations && durations[1];
		const { onBeforeEnter, onEnter, onEnterCancelled, onLeave, onLeaveCancelled, onBeforeAppear = onBeforeEnter, onAppear = onEnter, onAppearCancelled = onEnterCancelled } = baseProps;
		const finishEnter = (el, isAppear, done, isCancelled) => {
			el._enterCancelled = isCancelled;
			removeTransitionClass(el, isAppear ? appearToClass : enterToClass);
			removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass);
			done && done();
		};
		const finishLeave = (el, done) => {
			el._isLeaving = false;
			removeTransitionClass(el, leaveFromClass);
			removeTransitionClass(el, leaveToClass);
			removeTransitionClass(el, leaveActiveClass);
			done && done();
		};
		const makeEnterHook = (isAppear) => {
			return (el, done) => {
				const hook = isAppear ? onAppear : onEnter;
				const resolve = () => finishEnter(el, isAppear, done);
				callHook(hook, [el, resolve]);
				nextFrame(() => {
					removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
					addTransitionClass(el, isAppear ? appearToClass : enterToClass);
					if (!hasExplicitCallback(hook)) whenTransitionEnds(el, type, enterDuration, resolve);
				});
			};
		};
		return extend(baseProps, {
			onBeforeEnter(el) {
				callHook(onBeforeEnter, [el]);
				addTransitionClass(el, enterFromClass);
				addTransitionClass(el, enterActiveClass);
			},
			onBeforeAppear(el) {
				callHook(onBeforeAppear, [el]);
				addTransitionClass(el, appearFromClass);
				addTransitionClass(el, appearActiveClass);
			},
			onEnter: makeEnterHook(false),
			onAppear: makeEnterHook(true),
			onLeave(el, done) {
				el._isLeaving = true;
				const resolve = () => finishLeave(el, done);
				addTransitionClass(el, leaveFromClass);
				if (!el._enterCancelled) {
					forceReflow(el);
					addTransitionClass(el, leaveActiveClass);
				} else {
					addTransitionClass(el, leaveActiveClass);
					forceReflow(el);
				}
				nextFrame(() => {
					if (!el._isLeaving) return;
					removeTransitionClass(el, leaveFromClass);
					addTransitionClass(el, leaveToClass);
					if (!hasExplicitCallback(onLeave)) whenTransitionEnds(el, type, leaveDuration, resolve);
				});
				callHook(onLeave, [el, resolve]);
			},
			onEnterCancelled(el) {
				finishEnter(el, false, void 0, true);
				callHook(onEnterCancelled, [el]);
			},
			onAppearCancelled(el) {
				finishEnter(el, true, void 0, true);
				callHook(onAppearCancelled, [el]);
			},
			onLeaveCancelled(el) {
				finishLeave(el);
				callHook(onLeaveCancelled, [el]);
			}
		});
	}
	function normalizeDuration(duration) {
		if (duration == null) return null;
		else if (isObject(duration)) return [NumberOf(duration.enter), NumberOf(duration.leave)];
		else {
			const n = NumberOf(duration);
			return [n, n];
		}
	}
	function NumberOf(val) {
		return toNumber(val);
	}
	function addTransitionClass(el, cls) {
		cls.split(/\s+/).forEach((c) => c && el.classList.add(c));
		(el[vtcKey] || (el[vtcKey] = new Set())).add(cls);
	}
	function removeTransitionClass(el, cls) {
		cls.split(/\s+/).forEach((c) => c && el.classList.remove(c));
		const _vtc = el[vtcKey];
		if (_vtc) {
			_vtc.delete(cls);
			if (!_vtc.size) el[vtcKey] = void 0;
		}
	}
	function nextFrame(cb) {
		requestAnimationFrame(() => {
			requestAnimationFrame(cb);
		});
	}
	var endId = 0;
	function whenTransitionEnds(el, expectedType, explicitTimeout, resolve) {
		const id = el._endId = ++endId;
		const resolveIfNotStale = () => {
			if (id === el._endId) resolve();
		};
		if (explicitTimeout != null) return setTimeout(resolveIfNotStale, explicitTimeout);
		const { type, timeout, propCount } = getTransitionInfo(el, expectedType);
		if (!type) return resolve();
		const endEvent = type + "end";
		let ended = 0;
		const end = () => {
			el.removeEventListener(endEvent, onEnd);
			resolveIfNotStale();
		};
		const onEnd = (e) => {
			if (e.target === el && ++ended >= propCount) end();
		};
		setTimeout(() => {
			if (ended < propCount) end();
		}, timeout + 1);
		el.addEventListener(endEvent, onEnd);
	}
	function getTransitionInfo(el, expectedType) {
		const styles = window.getComputedStyle(el);
		const getStyleProperties = (key) => (styles[key] || "").split(", ");
		const transitionDelays = getStyleProperties(`${TRANSITION}Delay`);
		const transitionDurations = getStyleProperties(`${TRANSITION}Duration`);
		const transitionTimeout = getTimeout(transitionDelays, transitionDurations);
		const animationDelays = getStyleProperties(`${ANIMATION}Delay`);
		const animationDurations = getStyleProperties(`${ANIMATION}Duration`);
		const animationTimeout = getTimeout(animationDelays, animationDurations);
		let type = null;
		let timeout = 0;
		let propCount = 0;
		if (expectedType === TRANSITION) {
			if (transitionTimeout > 0) {
				type = TRANSITION;
				timeout = transitionTimeout;
				propCount = transitionDurations.length;
			}
		} else if (expectedType === ANIMATION) {
			if (animationTimeout > 0) {
				type = ANIMATION;
				timeout = animationTimeout;
				propCount = animationDurations.length;
			}
		} else {
			timeout = Math.max(transitionTimeout, animationTimeout);
			type = timeout > 0 ? transitionTimeout > animationTimeout ? TRANSITION : ANIMATION : null;
			propCount = type ? type === TRANSITION ? transitionDurations.length : animationDurations.length : 0;
		}
		const hasTransform = type === TRANSITION && /\b(?:transform|all)(?:,|$)/.test(getStyleProperties(`${TRANSITION}Property`).toString());
		return {
			type,
			timeout,
			propCount,
			hasTransform
		};
	}
	function getTimeout(delays, durations) {
		while (delays.length < durations.length) delays = delays.concat(delays);
		return Math.max(...durations.map((d, i) => toMs(d) + toMs(delays[i])));
	}
	function toMs(s) {
		if (s === "auto") return 0;
		return Number(s.slice(0, -1).replace(",", ".")) * 1e3;
	}
	function forceReflow(el) {
		return (el ? el.ownerDocument : document).body.offsetHeight;
	}
	function patchClass(el, value, isSVG) {
		const transitionClasses = el[vtcKey];
		if (transitionClasses) value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
		if (value == null) el.removeAttribute("class");
		else if (isSVG) el.setAttribute("class", value);
		else el.className = value;
	}
	var vShowOriginalDisplay = Symbol("_vod");
	var vShowHidden = Symbol("_vsh");
	var CSS_VAR_TEXT = Symbol("");
	var displayRE = /(?:^|;)\s*display\s*:/;
	function patchStyle(el, prev, next) {
		const style = el.style;
		const isCssString = isString(next);
		let hasControlledDisplay = false;
		if (next && !isCssString) {
			if (prev) if (!isString(prev)) {
				for (const key in prev) if (next[key] == null) setStyle(style, key, "");
			} else for (const prevStyle of prev.split(";")) {
				const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
				if (next[key] == null) setStyle(style, key, "");
			}
			for (const key in next) {
				if (key === "display") hasControlledDisplay = true;
				const value = next[key];
				if (value != null) {
					if (!shouldPreserveTextareaResizeStyle(el, key, !isString(prev) && prev ? prev[key] : void 0, value)) setStyle(style, key, value);
				} else setStyle(style, key, "");
			}
		} else if (isCssString) {
			if (prev !== next) {
				const cssVarText = style[CSS_VAR_TEXT];
				if (cssVarText) next += ";" + cssVarText;
				style.cssText = next;
				hasControlledDisplay = displayRE.test(next);
			}
		} else if (prev) el.removeAttribute("style");
		if (vShowOriginalDisplay in el) {
			el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
			if (el[vShowHidden]) style.display = "none";
		}
	}
	var importantRE = /\s*!important$/;
	function setStyle(style, name, val) {
		if (isArray(val)) val.forEach((v) => setStyle(style, name, v));
		else {
			if (val == null) val = "";
			if (name.startsWith("--")) style.setProperty(name, val);
			else {
				const prefixed = autoPrefix(style, name);
				if (importantRE.test(val)) style.setProperty(hyphenate(prefixed), val.replace(importantRE, ""), "important");
				else style[prefixed] = val;
			}
		}
	}
	var prefixes = [
		"Webkit",
		"Moz",
		"ms"
	];
	var prefixCache = {};
	function autoPrefix(style, rawName) {
		const cached = prefixCache[rawName];
		if (cached) return cached;
		let name = camelize(rawName);
		if (name !== "filter" && name in style) return prefixCache[rawName] = name;
		name = capitalize(name);
		for (let i = 0; i < prefixes.length; i++) {
			const prefixed = prefixes[i] + name;
			if (prefixed in style) return prefixCache[rawName] = prefixed;
		}
		return rawName;
	}
	function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
		return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
	}
	var xlinkNS = "http://www.w3.org/1999/xlink";
	function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
		if (isSVG && key.startsWith("xlink:")) if (value == null) el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
		else el.setAttributeNS(xlinkNS, key, value);
		else if (value == null || isBoolean && !includeBooleanAttr(value)) el.removeAttribute(key);
		else el.setAttribute(key, isBoolean ? "" : isSymbol(value) ? String(value) : value);
	}
	function patchDOMProp(el, key, value, parentComponent, attrName) {
		if (key === "innerHTML" || key === "textContent") {
			if (value != null) el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
			return;
		}
		const tag = el.tagName;
		if (key === "value" && tag !== "PROGRESS" && !tag.includes("-")) {
			const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
			const newValue = value == null ? el.type === "checkbox" ? "on" : "" : String(value);
			if (oldValue !== newValue || !("_value" in el)) el.value = newValue;
			if (value == null) el.removeAttribute(key);
			el._value = value;
			return;
		}
		let needRemove = false;
		if (value === "" || value == null) {
			const type = typeof el[key];
			if (type === "boolean") value = includeBooleanAttr(value);
			else if (value == null && type === "string") {
				value = "";
				needRemove = true;
			} else if (type === "number") {
				value = 0;
				needRemove = true;
			}
		}
		try {
			el[key] = value;
		} catch (e) {}
		needRemove && el.removeAttribute(attrName || key);
	}
	function addEventListener(el, event, handler, options) {
		el.addEventListener(event, handler, options);
	}
	function removeEventListener(el, event, handler, options) {
		el.removeEventListener(event, handler, options);
	}
	var veiKey = Symbol("_vei");
	function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
		const invokers = el[veiKey] || (el[veiKey] = {});
		const existingInvoker = invokers[rawName];
		if (nextValue && existingInvoker) existingInvoker.value = nextValue;
		else {
			const [name, options] = parseName(rawName);
			if (nextValue) addEventListener(el, name, invokers[rawName] = createInvoker(nextValue, instance), options);
			else if (existingInvoker) {
				removeEventListener(el, name, existingInvoker, options);
				invokers[rawName] = void 0;
			}
		}
	}
	var optionsModifierRE = /(?:Once|Passive|Capture)$/;
	function parseName(name) {
		let options;
		if (optionsModifierRE.test(name)) {
			options = {};
			let m;
			while (m = name.match(optionsModifierRE)) {
				name = name.slice(0, name.length - m[0].length);
				options[m[0].toLowerCase()] = true;
			}
		}
		return [name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2)), options];
	}
	var cachedNow = 0;
	var p = Promise.resolve();
	var getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
	function createInvoker(initialValue, instance) {
		const invoker = (e) => {
			if (!e._vts) e._vts = Date.now();
			else if (e._vts <= invoker.attached) return;
			const value = invoker.value;
			if (isArray(value)) {
				const originalStop = e.stopImmediatePropagation;
				e.stopImmediatePropagation = () => {
					originalStop.call(e);
					e._stopped = true;
				};
				const handlers = value.slice();
				const args = [e];
				for (let i = 0; i < handlers.length; i++) {
					if (e._stopped) break;
					const handler = handlers[i];
					if (handler) callWithAsyncErrorHandling(handler, instance, 5, args);
				}
			} else callWithAsyncErrorHandling(value, instance, 5, [e]);
		};
		invoker.value = initialValue;
		invoker.attached = getNow();
		return invoker;
	}
	var isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
	var patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
		const isSVG = namespace === "svg";
		if (key === "class") patchClass(el, nextValue, isSVG);
		else if (key === "style") patchStyle(el, prevValue, nextValue);
		else if (isOn(key)) {
			if (!isModelListener(key)) patchEvent(el, key, prevValue, nextValue, parentComponent);
		} else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
			patchDOMProp(el, key, nextValue);
			if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
		} else if (el._isVueCE && (shouldSetAsPropForVueCE(el, key) || el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))) patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
		else {
			if (key === "true-value") el._trueValue = nextValue;
			else if (key === "false-value") el._falseValue = nextValue;
			patchAttr(el, key, nextValue, isSVG);
		}
	};
	function shouldSetAsProp(el, key, value, isSVG) {
		if (isSVG) {
			if (key === "innerHTML" || key === "textContent") return true;
			if (key in el && isNativeOn(key) && isFunction(value)) return true;
			return false;
		}
		if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") return false;
		if (key === "sandbox" && el.tagName === "IFRAME") return false;
		if (key === "form") return false;
		if (key === "list" && el.tagName === "INPUT") return false;
		if (key === "type" && el.tagName === "TEXTAREA") return false;
		if (key === "width" || key === "height") {
			const tag = el.tagName;
			if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") return false;
		}
		if (isNativeOn(key) && isString(value)) return false;
		return key in el;
	}
	function shouldSetAsPropForVueCE(el, key) {
		const props = el._def.props;
		if (!props) return false;
		const camelKey = camelize(key);
		return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
	}
	var positionMap = new WeakMap();
	var newPositionMap = new WeakMap();
	var moveCbKey = Symbol("_moveCb");
	var enterCbKey = Symbol("_enterCb");
	var decorate = (t) => {
		delete t.props.mode;
		return t;
	};
	var TransitionGroup = decorate({
		name: "TransitionGroup",
		props: extend({}, TransitionPropsValidators, {
			tag: String,
			moveClass: String
		}),
		setup(props, { slots }) {
			const instance = getCurrentInstance();
			const state = useTransitionState();
			let prevChildren;
			let children;
			onUpdated(() => {
				if (!prevChildren.length) return;
				const moveClass = props.moveClass || `${props.name || "v"}-move`;
				if (!hasCSSTransform(prevChildren[0].el, instance.vnode.el, moveClass)) {
					prevChildren = [];
					return;
				}
				prevChildren.forEach(callPendingCbs);
				prevChildren.forEach(recordPosition);
				const movedChildren = prevChildren.filter(applyTranslation);
				forceReflow(instance.vnode.el);
				movedChildren.forEach((c) => {
					const el = c.el;
					const style = el.style;
					addTransitionClass(el, moveClass);
					style.transform = style.webkitTransform = style.transitionDuration = "";
					const cb = el[moveCbKey] = (e) => {
						if (e && e.target !== el) return;
						if (!e || e.propertyName.endsWith("transform")) {
							el.removeEventListener("transitionend", cb);
							el[moveCbKey] = null;
							removeTransitionClass(el, moveClass);
						}
					};
					el.addEventListener("transitionend", cb);
				});
				prevChildren = [];
			});
			return () => {
				const rawProps = toRaw(props);
				const cssTransitionProps = resolveTransitionProps(rawProps);
				let tag = rawProps.tag || Fragment;
				prevChildren = [];
				if (children) for (let i = 0; i < children.length; i++) {
					const child = children[i];
					if (child.el && child.el instanceof Element) {
						prevChildren.push(child);
						setTransitionHooks(child, resolveTransitionHooks(child, cssTransitionProps, state, instance));
						positionMap.set(child, getPosition(child.el));
					}
				}
				children = slots.default ? getTransitionRawChildren(slots.default()) : [];
				for (let i = 0; i < children.length; i++) {
					const child = children[i];
					if (child.key != null) setTransitionHooks(child, resolveTransitionHooks(child, cssTransitionProps, state, instance));
				}
				return createVNode(tag, null, children);
			};
		}
	});
	function callPendingCbs(c) {
		const el = c.el;
		if (el[moveCbKey]) el[moveCbKey]();
		if (el[enterCbKey]) el[enterCbKey]();
	}
	function recordPosition(c) {
		newPositionMap.set(c, getPosition(c.el));
	}
	function applyTranslation(c) {
		const oldPos = positionMap.get(c);
		const newPos = newPositionMap.get(c);
		const dx = oldPos.left - newPos.left;
		const dy = oldPos.top - newPos.top;
		if (dx || dy) {
			const el = c.el;
			const s = el.style;
			const rect = el.getBoundingClientRect();
			let scaleX = 1;
			let scaleY = 1;
			if (el.offsetWidth) scaleX = rect.width / el.offsetWidth;
			if (el.offsetHeight) scaleY = rect.height / el.offsetHeight;
			if (!Number.isFinite(scaleX) || scaleX === 0) scaleX = 1;
			if (!Number.isFinite(scaleY) || scaleY === 0) scaleY = 1;
			if (Math.abs(scaleX - 1) < .01) scaleX = 1;
			if (Math.abs(scaleY - 1) < .01) scaleY = 1;
			s.transform = s.webkitTransform = `translate(${dx / scaleX}px,${dy / scaleY}px)`;
			s.transitionDuration = "0s";
			return c;
		}
	}
	function getPosition(el) {
		const rect = el.getBoundingClientRect();
		return {
			left: rect.left,
			top: rect.top
		};
	}
	function hasCSSTransform(el, root, moveClass) {
		const clone = el.cloneNode();
		const _vtc = el[vtcKey];
		if (_vtc) _vtc.forEach((cls) => {
			cls.split(/\s+/).forEach((c) => c && clone.classList.remove(c));
		});
		moveClass.split(/\s+/).forEach((c) => c && clone.classList.add(c));
		clone.style.display = "none";
		const container = root.nodeType === 1 ? root : root.parentNode;
		container.appendChild(clone);
		const { hasTransform } = getTransitionInfo(clone);
		container.removeChild(clone);
		return hasTransform;
	}
	var getModelAssigner = (vnode) => {
		const fn = vnode.props["onUpdate:modelValue"] || false;
		return isArray(fn) ? (value) => invokeArrayFns(fn, value) : fn;
	};
	function onCompositionStart(e) {
		e.target.composing = true;
	}
	function onCompositionEnd(e) {
		const target = e.target;
		if (target.composing) {
			target.composing = false;
			target.dispatchEvent(new Event("input"));
		}
	}
	var assignKey = Symbol("_assign");
	function castValue(value, trim, number) {
		if (trim) value = value.trim();
		if (number) value = looseToNumber(value);
		return value;
	}
	var vModelText = {
		created(el, { modifiers: { lazy, trim, number } }, vnode) {
			el[assignKey] = getModelAssigner(vnode);
			const castToNumber = number || vnode.props && vnode.props.type === "number";
			addEventListener(el, lazy ? "change" : "input", (e) => {
				if (e.target.composing) return;
				el[assignKey](castValue(el.value, trim, castToNumber));
			});
			if (trim || castToNumber) addEventListener(el, "change", () => {
				el.value = castValue(el.value, trim, castToNumber);
			});
			if (!lazy) {
				addEventListener(el, "compositionstart", onCompositionStart);
				addEventListener(el, "compositionend", onCompositionEnd);
				addEventListener(el, "change", onCompositionEnd);
			}
		},
		mounted(el, { value }) {
			el.value = value == null ? "" : value;
		},
		beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
			el[assignKey] = getModelAssigner(vnode);
			if (el.composing) return;
			const elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
			const newValue = value == null ? "" : value;
			if (elValue === newValue) return;
			const rootNode = el.getRootNode();
			if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range") {
				if (lazy && value === oldValue) return;
				if (trim && el.value.trim() === newValue) return;
			}
			el.value = newValue;
		}
	};
	var vModelCheckbox = {
		deep: true,
		created(el, _, vnode) {
			el[assignKey] = getModelAssigner(vnode);
			addEventListener(el, "change", () => {
				const modelValue = el._modelValue;
				const elementValue = getValue(el);
				const checked = el.checked;
				const assign = el[assignKey];
				if (isArray(modelValue)) {
					const index = looseIndexOf(modelValue, elementValue);
					const found = index !== -1;
					if (checked && !found) assign(modelValue.concat(elementValue));
					else if (!checked && found) {
						const filtered = [...modelValue];
						filtered.splice(index, 1);
						assign(filtered);
					}
				} else if (isSet(modelValue)) {
					const cloned = new Set(modelValue);
					if (checked) cloned.add(elementValue);
					else cloned.delete(elementValue);
					assign(cloned);
				} else assign(getCheckboxValue(el, checked));
			});
		},
		mounted: setChecked,
		beforeUpdate(el, binding, vnode) {
			el[assignKey] = getModelAssigner(vnode);
			setChecked(el, binding, vnode);
		}
	};
	function setChecked(el, { value, oldValue }, vnode) {
		el._modelValue = value;
		let checked;
		if (isArray(value)) checked = looseIndexOf(value, vnode.props.value) > -1;
		else if (isSet(value)) checked = value.has(vnode.props.value);
		else {
			if (value === oldValue) return;
			checked = looseEqual(value, getCheckboxValue(el, true));
		}
		if (el.checked !== checked) el.checked = checked;
	}
	var vModelSelect = {
		deep: true,
		created(el, { value, modifiers: { number } }, vnode) {
			const isSetModel = isSet(value);
			addEventListener(el, "change", () => {
				const selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map((o) => number ? looseToNumber(getValue(o)) : getValue(o));
				el[assignKey](el.multiple ? isSetModel ? new Set(selectedVal) : selectedVal : selectedVal[0]);
				el._assigning = true;
				nextTick(() => {
					el._assigning = false;
				});
			});
			el[assignKey] = getModelAssigner(vnode);
		},
		mounted(el, { value }) {
			setSelected(el, value);
		},
		beforeUpdate(el, _binding, vnode) {
			el[assignKey] = getModelAssigner(vnode);
		},
		updated(el, { value }) {
			if (!el._assigning) setSelected(el, value);
		}
	};
	function setSelected(el, value) {
		const isMultiple = el.multiple;
		const isArrayValue = isArray(value);
		if (isMultiple && !isArrayValue && !isSet(value)) return;
		for (let i = 0, l = el.options.length; i < l; i++) {
			const option = el.options[i];
			const optionValue = getValue(option);
			if (isMultiple) if (isArrayValue) {
				const optionType = typeof optionValue;
				if (optionType === "string" || optionType === "number") option.selected = value.some((v) => String(v) === String(optionValue));
				else option.selected = looseIndexOf(value, optionValue) > -1;
			} else option.selected = value.has(optionValue);
			else if (looseEqual(getValue(option), value)) {
				if (el.selectedIndex !== i) el.selectedIndex = i;
				return;
			}
		}
		if (!isMultiple && el.selectedIndex !== -1) el.selectedIndex = -1;
	}
	function getValue(el) {
		return "_value" in el ? el._value : el.value;
	}
	function getCheckboxValue(el, checked) {
		const key = checked ? "_trueValue" : "_falseValue";
		return key in el ? el[key] : checked;
	}
	var systemModifiers = [
		"ctrl",
		"shift",
		"alt",
		"meta"
	];
	var modifierGuards = {
		stop: (e) => e.stopPropagation(),
		prevent: (e) => e.preventDefault(),
		self: (e) => e.target !== e.currentTarget,
		ctrl: (e) => !e.ctrlKey,
		shift: (e) => !e.shiftKey,
		alt: (e) => !e.altKey,
		meta: (e) => !e.metaKey,
		left: (e) => "button" in e && e.button !== 0,
		middle: (e) => "button" in e && e.button !== 1,
		right: (e) => "button" in e && e.button !== 2,
		exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
	};
	var withModifiers = (fn, modifiers) => {
		if (!fn) return fn;
		const cache = fn._withMods || (fn._withMods = {});
		const cacheKey = modifiers.join(".");
		return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
			for (let i = 0; i < modifiers.length; i++) {
				const guard = modifierGuards[modifiers[i]];
				if (guard && guard(event, modifiers)) return;
			}
			return fn(event, ...args);
		}));
	};
	var keyNames = {
		esc: "escape",
		space: " ",
		up: "arrow-up",
		left: "arrow-left",
		right: "arrow-right",
		down: "arrow-down",
		delete: "backspace"
	};
	var withKeys = (fn, modifiers) => {
		const cache = fn._withKeys || (fn._withKeys = {});
		const cacheKey = modifiers.join(".");
		return cache[cacheKey] || (cache[cacheKey] = ((event) => {
			if (!("key" in event)) return;
			const eventKey = hyphenate(event.key);
			if (modifiers.some((k) => k === eventKey || keyNames[k] === eventKey)) return fn(event);
		}));
	};
	var rendererOptions = extend({ patchProp }, nodeOps);
	var renderer;
	function ensureRenderer() {
		return renderer || (renderer = createRenderer(rendererOptions));
	}
	var createApp = ((...args) => {
		const app = ensureRenderer().createApp(...args);
		const { mount } = app;
		app.mount = (containerOrSelector) => {
			const container = normalizeContainer(containerOrSelector);
			if (!container) return;
			const component = app._component;
			if (!isFunction(component) && !component.render && !component.template) component.template = container.innerHTML;
			if (container.nodeType === 1) container.textContent = "";
			const proxy = mount(container, false, resolveRootNamespace(container));
			if (container instanceof Element) {
				container.removeAttribute("v-cloak");
				container.setAttribute("data-v-app", "");
			}
			return proxy;
		};
		return app;
	});
	function resolveRootNamespace(container) {
		if (container instanceof SVGElement) return "svg";
		if (typeof MathMLElement === "function" && container instanceof MathMLElement) return "mathml";
	}
	function normalizeContainer(container) {
		if (isString(container)) return document.querySelector(container);
		return container;
	}
	var _GM = typeof GM != "undefined" ? GM : void 0;
	var _GM_addValueChangeListener = typeof GM_addValueChangeListener != "undefined" ? GM_addValueChangeListener : void 0;
	var _GM_deleteValue = typeof GM_deleteValue != "undefined" ? GM_deleteValue : void 0;
	var _GM_deleteValues = typeof GM_deleteValues != "undefined" ? GM_deleteValues : void 0;
	var _GM_getValue = typeof GM_getValue != "undefined" ? GM_getValue : void 0;
	var _GM_listValues = typeof GM_listValues != "undefined" ? GM_listValues : void 0;
	var _GM_setValue = typeof GM_setValue != "undefined" ? GM_setValue : void 0;
	var _GM_xmlhttpRequest = typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0;
	var _unsafeWindow = typeof unsafeWindow != "undefined" ? unsafeWindow : void 0;
	var ReservationSearchResponseType = function(ReservationSearchResponseType) {
		ReservationSearchResponseType[ReservationSearchResponseType["ContinueVerification"] = 1] = "ContinueVerification";
		ReservationSearchResponseType[ReservationSearchResponseType["RefreshMain"] = 2] = "RefreshMain";
		ReservationSearchResponseType[ReservationSearchResponseType["SelectionModal"] = 3] = "SelectionModal";
		ReservationSearchResponseType[ReservationSearchResponseType["UnfinishedRun"] = 4] = "UnfinishedRun";
		return ReservationSearchResponseType;
	}({});
	var MassCompleteStatus = function(MassCompleteStatus) {
		MassCompleteStatus[MassCompleteStatus["idle"] = 0] = "idle";
		MassCompleteStatus[MassCompleteStatus["started"] = 1] = "started";
		MassCompleteStatus[MassCompleteStatus["finished"] = 2] = "finished";
		MassCompleteStatus[MassCompleteStatus["failed"] = 3] = "failed";
		MassCompleteStatus[MassCompleteStatus["stopped"] = 4] = "stopped";
		return MassCompleteStatus;
	}({});
	var PACKING_PORTAL_URL = "https://retailvista.net/outdoor/packship";
	var SHOPWARE_URL = "https://www.kampeerhalroden.nl";
	var SHIPPING_ADVICE_URL = "https://dashboard.kampeerhalroden.nl/webshop/api/verzendkeuze";
	var ERP_URL = "https://retailvista.net/outdoor";
	var ERP_LOGIN_PATH = "/Login.aspx";
	var ERP_LOGIN_FIELDS = {
		companyNumber: "ctl00$MasterContent$txtCompanyNumber$TextBox",
		userName: "ctl00$MasterContent$txtUsername$TextBox",
		password: "ctl00$MasterContent$txtPassword$TextBox",
		submit: "ctl00$MasterContent$cmdLogin"
	};
	var ERP_PAGE_PATH = "/Default.aspx";
	var ERP_SEARCH_PAGE_ID_VARIABLE = "navigationIconsSearchPageId";
	var ERP_SEARCH_NUMBER_SELECTOR = "[id$='rvcReservationNumber_TextBox']";
	var ERP_SEARCH_SUBMIT_SELECTOR = "[id$='ctl00_cmdSearch']";
	var ERP_MAIN_WINDOW_FUNCTION = "getMainWindow";
	var ERP_MAIN_ITEM_FUNCTION = "SetMainItemId";
	var ERP_SET_ITEM_FUNCTION = "SetDisplayItemId";
	var ERP_NOTE_SELECTOR = "[name$=\"rvcNote$TextBox\"]";
	var ERP_EDIT_BUTTON_ID = "ctl00_ctl00_MasterContent_NavigationIcons_ctl00_cmdEdit";
	var ERP_SAVE_BUTTON_ID = "ctl00_ctl00_MasterContent_NavigationIcons_ctl00_cmdSave";
	var ERP_LOGOUT_TARGET = "ctl00$ctl00$MasterContent$CurrentUser$ctl00$cmdLogout";
	var ERP_LABEL_PARCEL_SELECTOR = "[id$=\"rvcReservationParcel_ListBox\"]";
	var ERP_LABEL_PRINTER_SELECTOR = "[id$=\"rvcPrinter_ListBox\"]";
	var ERP_LABEL_PRINT_SELECTOR = "[id$=\"btnPrint\"]";
	var ERP_RAAPLIJST_REPORT_PREFIX = "110.1";
	var ERP_REPORT_SELECTOR = "[id$=\"rvcReport_ListBox\"]";
	var ERP_REPORT_OK_SELECTOR = "[id$=\"cmdOk\"]";
	var ERP_REPORT_CONTENT_FRAME_SELECTOR = "[id$=\"ReportViewer1_ContentFrame\"]";
	var ERP_ENVIRONMENT_PAGE_ID = 1993;
	var ERP_ENVIRONMENT_PARCEL_PRINTER_SELECTOR = "[id$=\"rvcParcelServicePrinterId_Textbox\"]";
	var ENVIRONMENT_FORM_SELECTOR = "form#selectEnviroment";
	var ENVIRONMENT_SELECT_SELECTOR = "select#EnviromentId";
	var LANGUAGE_FORM_SELECTOR = "form#selectLanguage";
	var LANGUAGE_SELECT_SELECTOR = "select#LanguageId";
	var PARCEL_CONTAINER_PARENT_SELECTOR = "#ReservationOverview > div:nth-child(2) > div.col-9";
	var SEARCH_BLOCK_SELECTOR = ".container > div.row.justify-content-md-center";
	var HEADER_SELECTOR = ".row.nfmlcomp";
	var FOOTER_SLOT_SELECTOR = "footer > div > div > div.col-auto.mr-auto.text-left > div";
	var LOGIN_FOOTER_CONTAINER_SELECTOR = "footer > div.container";
	var RESERVATION_SUMMARY_SELECTOR = "[id^='ReservationSummary']";
	var PARCEL_CONTAINER_SELECTOR = "#ParcelsContainer";
	var PARCEL_PANE_PREFIX = "parcels-content-";
	var PARCEL_PANE_SELECTOR = `[id^='${PARCEL_PANE_PREFIX}']`;
	var PARCEL_BARCODE_HEADING_SELECTOR = ".card .card-header .row > div:nth-child(2) .card-title";
	var PARCEL_BARCODE_HEADING_CLASS = "pse-has-reprint";
	var PARCEL_GROUP_SELECTOR = "#parcelsGroup";
	var PARCEL_TABS_SELECTOR = "#tabs-parcels";
	var PAGE_COLUMN_SELECTOR = ".retailvista-packing-ui .container-fluid > div.d-flex.flex-column";
	var MAIN_CONTENT_SELECTOR = "div.col-12.mainContent";
	var COMPLETED_CONTAINER_SELECTOR = "#ReservationContainer";
	var PARCELS_RETURN_HASH = "#pse-return";
	var PARCELS_ANNOUNCE_BUTTON_SELECTOR = "div > div:nth-child(4) > div > button";
	var COMPLETED_STEP_SELECTOR = "#ReservationContainer li.list-group-item";
	var COMPLETED_PARCEL_SELECTOR = "#ReservationContainer .parcels .card, #ReservationContainer .container .card";
	var COMPLETED_PARCEL_TITLE_SELECTOR = ".card-title";
	var COMPLETED_PARCEL_FIELD_SELECTOR = ".card-text div:not(:has(div))";
	var COMPLETED_STEP_ERROR_SELECTOR = ".material-icons.text-error";
	var COMPLETED_STEP_DETAIL_SELECTOR = ".pl-2";
	var VENDOR_BAND_LOGO_SELECTOR = "img.nfLogoSmall";
	var SETTINGS_SAVED_EVENT = "pse:settings-saved";
	var GREASYFORK_SCRIPT_ID = "594401";
	var GREASYFORK_META_URL = `https://update.greasyfork.org/scripts/${GREASYFORK_SCRIPT_ID}/Pack%26Ship%20Extended.meta.js`;
	var UPDATE_INSTALL_URL = `https://update.greasyfork.org/scripts/${GREASYFORK_SCRIPT_ID}/Pack%26Ship%20Extended.user.js`;
	var STORAGE_KEYS = {
		settings: "PSE_Settings",
		reservationCache: "PSE_Reservation_Cache",
		lastOpenReservation: "PSE_Last_Open_Reservation",
		lastCompletedReservation: "PSE_Last_Completed_Reservation",
		completedEntryPrefix: "PSE_Completed_",
		currentUser: "PSE_Current_User",
		instructionsSeen: "PSE_Instructions_Seen",
		updateCheck: "PSE_Update_Check",
		idleActivity: "PSE_Idle_Activity",
		pendingLogout: "PSE_Pending_Logout",
		erpKeepAlive: "PSE_Erp_KeepAlive",
		swClientId: "PSE_Shopware_Client_Id",
		swClientSecret: "PSE_Shopware_Client_Secret",
		massCompleteEntryPrefix: "PSE_MCEntry_",
		binParcelsPrefix: "PSE_Bins_"
	};
	function completedEntryKey(reservationNumber) {
		return `${STORAGE_KEYS.completedEntryPrefix}${reservationNumber}`;
	}
	function massCompleteEntryKey(reservationNumber) {
		return `${STORAGE_KEYS.massCompleteEntryPrefix}${reservationNumber}`;
	}
	function binParcelsKey(reservationId) {
		return `${STORAGE_KEYS.binParcelsPrefix}${reservationId}`;
	}
	var BIN_CODE_PATTERN = /^BK\d{4}$/;
	function binLabel(code) {
		const number = Number(code.replace(/^BK/i, ""));
		return Number.isFinite(number) ? `Bak ${number}` : code;
	}
	function withBinLabels(text) {
		return text.replace(/\bBK\d{4}\b/g, (code) => binLabel(code));
	}
	var enabled$1 = _GM_getValue("PSE_Debug", false);
	function debug(...args) {
		if (enabled$1) console.log("[PSE]", ...args);
	}
	var READY_CLASS = "pse-ready";
	var FAILSAFE_MS = 3e3;
	var revealed = false;
	var pendingWork = [];
	function armReveal() {
		setTimeout(reveal, FAILSAFE_MS);
	}
	function afterReveal(work) {
		if (revealed) {
			work();
			return;
		}
		pendingWork.push(work);
	}
	function reveal() {
		if (revealed) return;
		revealed = true;
		document.documentElement.classList.add(READY_CLASS);
		while (pendingWork.length > 0) try {
			pendingWork.shift()();
		} catch (error) {
			console.error("Pack&Ship Extended failed to run work queued for the reveal.", error);
		}
	}
	var PAINT_TIMEOUT_MS = 400;
	function afterPaint(work) {
		let ran = false;
		const once = () => {
			if (ran) return;
			ran = true;
			work();
		};
		if (document.hidden) {
			once();
			return;
		}
		requestAnimationFrame(() => requestAnimationFrame(once));
		setTimeout(once, PAINT_TIMEOUT_MS);
	}
	function getSearchBlock() {
		return document.querySelector(SEARCH_BLOCK_SELECTOR);
	}
	function adoptElement(host, target, className) {
		if (!target) return null;
		if (className != void 0) target.className = className;
		host.append(target);
		return target;
	}
	function getPortalHeader() {
		return document.querySelector(HEADER_SELECTOR);
	}
	function getParcelContainer() {
		return document.querySelector(PARCEL_CONTAINER_SELECTOR);
	}
	function getParcelContainerParent() {
		return document.querySelector(PARCEL_CONTAINER_PARENT_SELECTOR);
	}
	function getReservationSidebarColumn() {
		return document.querySelector("#ReservationOverview > div:nth-child(2) > div.col-3") ?? document.querySelector("[id^='ReservationSummary']")?.parentElement ?? null;
	}
	function getReservationDetailsFromOverview(ReservationOverview) {
		const target = ReservationOverview ? ReservationOverview : document;
		return {
			id: target.querySelector("input[name='Reservation.ReservationNumber']").value,
			products: Array.from(target.querySelectorAll("input[name^='ReservationRowsNotInCarriers['][name$='].ItemId']")).map((itemIdInput) => {
				const index = rowIndexFromName(itemIdInput.name);
				const field = (name) => target.querySelector(`input[name^='ReservationRowsNotInCarriers[${index}].${name}']`).value;
				return {
					itemId: itemIdInput.value,
					number: field("ProductNumber"),
					description: field("ProductDescription"),
					mainBarcode: field("ProductMainBarcode"),
					requiredQuantity: parseQuantity(field("PickedQty") || field("ProductQuantity")),
					verifiedQuantity: 0
				};
			})
		};
	}
	function rowIndexFromName(name) {
		return name.split("[").pop().split("]").shift();
	}
	function parseQuantity(value) {
		return Number((value ?? "").split(",").shift()) || 0;
	}
	function getVerificationRows(target = document) {
		return Array.from(target.querySelectorAll("input[name^='VerificationReservationRows['][name$='].ItemId']")).map((itemIdInput) => {
			const index = rowIndexFromName(itemIdInput.name);
			const field = (name) => target.querySelector(`input[name='VerificationReservationRows[${index}].${name}']`)?.value;
			return {
				rowIndex: index,
				itemId: itemIdInput.value,
				productId: field("ProductId") ?? "",
				number: field("ProductNumber") ?? "",
				description: field("ProductDescription") ?? "",
				mainBarcode: field("ProductMainBarcode") ?? "",
				requestedQuantity: parseQuantity(field("ProductQuantity")),
				requiredQuantity: parseQuantity(field("PickedQty") || field("ProductQuantity")),
				verifiedQuantity: parseQuantity(field("VerifiedQuantity"))
			};
		});
	}
	function getParcelItems(target = document) {
		return Array.from(target.querySelectorAll("input[name^='Items['][name$='].ReservationRowId']")).map((rowIdInput) => {
			const prefix = rowIdInput.name.slice(0, -16);
			const field = (name) => target.querySelector(`input[name='${prefix}${name}']`)?.value;
			return {
				rowId: rowIdInput.value,
				mainBarcode: field("ProductMainBarcode") ?? "",
				amount: parseQuantity(field("Amount"))
			};
		}).filter((item) => item.amount > 0);
	}
	function getReservationParcels(target = document) {
		return Array.from(target.querySelectorAll("input[name^='Items['][name$='].ItemId']")).filter((input) => /^Items\[\d+\]\.ItemId$/.test(input.name)).map((input) => {
			const prefix = input.name.slice(0, -6);
			const field = (name) => target.querySelector(`input[name='${prefix}${name}']`)?.value ?? "";
			return {
				id: input.value,
				number: field("Number"),
				barcode: field("Barcode").trim(),
				service: field("ParcelServiceDescription"),
				carrier: field("ParcelServiceCarrierDescription")
			};
		});
	}
	async function fetchReservationParcels(reservationNumber) {
		const response = await fetch(`${PACKING_PORTAL_URL}/AddParcels/Search?ReservationNumber=${reservationNumber}`);
		const holder = document.createElement("div");
		holder.innerHTML = await response.text();
		return {
			reservationId: holder.querySelector("#ReservationId")?.value ?? "",
			parcels: getReservationParcels(holder)
		};
	}
	function groupVerificationRows(rows, parcelItems = []) {
		const lines = new Map();
		rows.forEach((row) => {
			const key = row.productId || row.mainBarcode;
			const line = lines.get(key);
			if (line) {
				line.rows.push(row);
				line.requiredQuantity += row.requiredQuantity;
			} else lines.set(key, {
				key,
				productId: row.productId,
				description: row.description,
				mainBarcode: row.mainBarcode,
				requiredQuantity: row.requiredQuantity,
				verifiedQuantity: 0,
				rows: [row]
			});
		});
		const all = Array.from(lines.values());
		parcelItems.forEach((item) => {
			const line = all.find((candidate) => candidate.rows.some((row) => row.itemId == item.rowId)) ?? all.find((candidate) => candidate.mainBarcode == item.mainBarcode);
			if (line) line.verifiedQuantity += item.amount;
		});
		return all;
	}
	function cacheReservationDetails(reservationDetails) {
		let cacheData = _GM_getValue(STORAGE_KEYS.reservationCache, []);
		let existingIndex = cacheData.findIndex((reservation) => reservation.id == reservationDetails.id);
		if (existingIndex == -1) {
			if (cacheData.push(reservationDetails) > 50) cacheData.shift();
		} else cacheData[existingIndex] = reservationDetails;
		_GM_setValue(STORAGE_KEYS.reservationCache, cacheData);
		debug("Cached reservation product details:", cacheData);
	}
	function retrieveCachedReservationDetails() {
		try {
			let cacheData = _GM_getValue(STORAGE_KEYS.reservationCache, []);
			debug("Retrieved cached reservation details:", cacheData);
			return cacheData;
		} catch (error) {
			console.error(`Failed to retrieve cached reservation details: ${error}`);
			return [];
		}
	}
	function setLastOpenReservation(reservationDefinition) {
		return _GM_setValue(STORAGE_KEYS.lastOpenReservation, reservationDefinition);
	}
	function getLastOpenReservation() {
		return _GM_getValue(STORAGE_KEYS.lastOpenReservation);
	}
	function setLastCompletedReservation(reservationDefinition) {
		return _GM_setValue(STORAGE_KEYS.lastCompletedReservation, reservationDefinition);
	}
	function getLastCompletedReservation() {
		return _GM_getValue(STORAGE_KEYS.lastCompletedReservation);
	}
	function getCompletedHistory() {
		return completedEntryKeys().map((key) => _GM_getValue(key)).filter((entry) => entry && typeof entry.completedAt == "number").sort((first, second) => second.completedAt - first.completedAt).slice(0, 80);
	}
	function recordCompletedReservation(reservation) {
		_GM_setValue(completedEntryKey(reservation.number), reservation);
		pruneCompletedHistory();
	}
	function pruneCompletedHistory() {
		const keys = completedEntryKeys();
		if (keys.length <= 80) return;
		_GM_deleteValues(keys.map((key) => ({
			key,
			completedAt: _GM_getValue(key)?.completedAt ?? 0
		})).sort((first, second) => second.completedAt - first.completedAt).slice(80).map((entry) => entry.key));
	}
	function clearCompletedHistory() {
		_GM_deleteValues(completedEntryKeys());
	}
	function completedEntryKeys() {
		return _GM_listValues().filter((key) => key.startsWith(STORAGE_KEYS.completedEntryPrefix));
	}
	function getCurrentReservationNumber() {
		return document.querySelector("input[name='Reservation.ReservationNumber']").value;
	}
	function getCurrentReservationId() {
		return getReservationId(document.body);
	}
	function getCurrentCustomerName(root = document) {
		const block = root.querySelector(RESERVATION_SUMMARY_SELECTOR);
		for (const row of Array.from(block?.children ?? [])) {
			const text = row.textContent?.replace(/\s+/g, " ").trim() ?? "";
			const separator = text.indexOf(":");
			if (separator < 0 || !/^(customer|klant)$/i.test(text.slice(0, separator).trim())) continue;
			return text.slice(separator + 1).replace(/\(\d+\)\s*$/, "").trim();
		}
		return "";
	}
	function getCurrentTransport(root = document) {
		return readTransport(root);
	}
	async function fetchReservationTransport(url) {
		try {
			const holder = document.createElement("div");
			holder.innerHTML = await fetchReservation(url);
			return readTransport(holder);
		} catch (error) {
			console.error("Pack&Ship Extended could not read the reservation's transport.", error);
			return "";
		}
	}
	function getSaleOrderReference(root = document) {
		const block = root.querySelector(RESERVATION_SUMMARY_SELECTOR);
		for (const row of Array.from(block?.children ?? [])) {
			const text = row.textContent?.replace(/\s+/g, " ").trim() ?? "";
			const separator = text.indexOf(":");
			if (separator < 0 || !/referen(tie|ce)/i.test(text.slice(0, separator))) continue;
			return text.slice(separator + 1).trim();
		}
		return "";
	}
	function getDeliveryAddressLines(root = document) {
		const block = root.querySelector(RESERVATION_SUMMARY_SELECTOR);
		for (const row of Array.from(block?.children ?? [])) {
			if (row.tagName == "INPUT" || row.classList.contains("lead") || (row.textContent ?? "").includes(":")) continue;
			const lines = [];
			let current = "";
			for (const node of Array.from(row.childNodes)) {
				if (node.nodeName == "BR") {
					lines.push(current.trim());
					current = "";
					continue;
				}
				current += node.textContent ?? "";
			}
			lines.push(current.trim());
			const filled = lines.filter(Boolean);
			if (filled.length) return filled;
		}
		return [];
	}
	function readTransport(root) {
		const block = root.querySelector(RESERVATION_SUMMARY_SELECTOR);
		for (const row of Array.from(block?.children ?? [])) {
			const text = row.textContent?.replace(/\s+/g, " ").trim() ?? "";
			const separator = text.indexOf(":");
			if (separator < 0 || !/^transport/i.test(text.slice(0, separator).trim())) continue;
			return text.slice(separator + 1).trim();
		}
		return "";
	}
	function isStorePickup(transport = getCurrentTransport()) {
		return /afhalen in de winkel/i.test(transport);
	}
	function isPickupPoint(transport = getCurrentTransport()) {
		return /afhaalpunt|pick-?up ?point/i.test(transport);
	}
	function getCurrentOrderNumber() {
		return document.querySelector(`${RESERVATION_SUMMARY_SELECTOR} > div:nth-child(3)`).innerHTML.split(" ")[2];
	}
	function getReservationId(target) {
		return target.querySelector("#ReservationId").value;
	}
	async function fetchReservationId(url) {
		try {
			const holder = document.createElement("div");
			holder.innerHTML = await fetchReservation(url);
			return holder.querySelector("#ReservationId")?.value ?? "";
		} catch (error) {
			console.error("Pack&Ship Extended could not read the reservation id.", error);
			return "";
		}
	}
	var PORTAL_REQUEST_TIMEOUT = 3e4;
	function portalRequest(url, what, data) {
		return new Promise((resolve, reject) => {
			$.ajax({
				url,
				type: "GET",
				data,
				timeout: PORTAL_REQUEST_TIMEOUT,
				success: (response) => resolve(response),
				error: (_request, status, error) => reject(new Error(`${what} failed (${status}${error ? `: ${error}` : ""}).`))
			});
		});
	}
	async function fetchReservation(url) {
		return portalRequest(url, "Reading a reservation");
	}
	async function reservationSearchRequest(formData) {
		return portalRequest("/outdoor/packship/Reservations/Search", "The reservation search", formData);
	}
	function evaluateSearchResponse(element) {
		const reservationOverview = element.querySelector("#ReservationOverview");
		const selectionModal = element.querySelector("#productReservationsModal");
		const unfinishedRunButton = element.querySelector("button[data-target='#unfinishedOrderPickingRunsModal']");
		switch (true) {
			case reservationOverview != void 0: return ReservationSearchResponseType.ContinueVerification;
			case unfinishedRunButton != void 0: return ReservationSearchResponseType.UnfinishedRun;
			case selectionModal != void 0: return ReservationSearchResponseType.SelectionModal;
			default: return ReservationSearchResponseType.RefreshMain;
		}
	}
	function skipVerification(target) {
		target.querySelectorAll("input[id^='ReservationRowsNotInCarriers_'][id$='__Collected']").forEach((collected) => collected.value = "true");
		const form = target.querySelector("#ReservationOverview");
		form.action = "/outdoor/packship/Reservations/Update";
		form.submit();
	}
	function focusBarcodeInput(selector = "#Productbarcode") {
		afterReveal(() => {
			const barcodeInput = document.querySelector(selector);
			if (!barcodeInput) return;
			barcodeInput.focus();
			barcodeInput.value = "";
		});
	}
	function setBusy(state) {
		if (state) {
			ensureBusyOverlay();
			document.body.classList.add("busy");
		} else document.body.classList.remove("busy");
	}
	function setBusyNote(text) {
		ensureBusyOverlay();
		const card = document.querySelector(".loading .nfSpinner");
		if (!card || card.querySelector(".pse-busy-note")) return;
		const note = document.createElement("p");
		note.className = "pse-busy-note";
		note.textContent = text;
		card.append(note);
	}
	function ensureBusyOverlay() {
		if (document.querySelector(".loading")) return;
		const overlay = document.createElement("div");
		overlay.className = "loading pse-busy-supplied";
		const spinner = document.createElement("div");
		spinner.className = "nfSpinner";
		const banner = document.createElement("h5");
		banner.className = "loadingBanner";
		banner.textContent = "Laden...";
		spinner.append(banner);
		overlay.append(spinner);
		document.body.append(overlay);
	}
	function retrieveModalData(modalElement) {
		const barcode = modalElement.querySelector("#productReservationsModal > div > div > div.modal-header > h5").innerText.split("'")[1];
		const name = modalElement.querySelector("#productReservationsModal > div > div > div.modal-body > div > div > div.row.text-success > div:nth-child(1) > h3").innerText.split("'")[1];
		const imgUrl = modalElement.querySelector("#productReservationsModal > div > div > div.modal-body > div > div > div.row.text-success > div:nth-child(2) > div > div.col-3.product-image > div > img").src;
		const singleLineElement = modalElement.querySelector("#productReservationsModal > div > div > div.modal-body > div > div > div.singleline-reservations");
		const validReservationElement = modalElement.querySelector("#productReservationsModal > div > div > div.modal-body > div > div > div.valid-reservations");
		const invalidReservationElement = modalElement.querySelector("#productReservationsModal > div > div > div.modal-body > div > div > div.invalid-reservations");
		const singleReservations = iterateModalContainer(singleLineElement);
		const validReservations = iterateModalContainer(validReservationElement);
		const invalidReservations = iterateModalContainer(invalidReservationElement);
		const movedReservations = [];
		validReservations.forEach((reservation) => {
			if (reservation.products.length == 2) {
				let shippingCostsProduct = reservation.products.find((x) => x.description == "verzendkosten");
				let searchProduct = reservation.products.find((x) => x.barcode == barcode);
				if (shippingCostsProduct && searchProduct && parseInt(searchProduct.amount) == 1) {
					let index = reservation.products.indexOf(shippingCostsProduct);
					reservation.products.splice(index, 1);
					singleReservations.push(reservation);
					movedReservations.push(reservation);
				}
			}
		});
		movedReservations.forEach((reservation) => {
			let reservationIndex = validReservations.indexOf(reservation);
			validReservations.splice(reservationIndex, 1);
		});
		return {
			searchProductName: name,
			searchProductBarcode: barcode,
			searchProductAmount: singleReservations.length + validReservations.length + invalidReservations.length,
			searchProductImageUrl: imgUrl,
			singleLineReservations: singleReservations,
			validReservations,
			invalidReservations
		};
	}
	function iterateModalContainer(container) {
		const reservations = [];
		const reservationElement = container;
		if (reservationElement && reservationElement.children.length > 0) Array.from(reservationElement.children).forEach((reservation) => {
			const reservationNumber = reservation.querySelector("div.card-header > div > div.col-10 > div > div:nth-child(1) > div:nth-child(1) > b").innerText;
			const saleOrderRef = reservation.querySelector("div.card-header > div > div.col-10 > div > div:nth-child(1) > div:nth-child(2) > b").innerText;
			const status = reservation.querySelector("div.card-header > div > div.col-10 > div > div:nth-child(2) > div:nth-child(1) > b").innerText;
			const deliveryStatus = reservation.querySelector("div.card-header > div > div.col-10 > div > div:nth-child(2) > div:nth-child(2) > b").innerText;
			const customer = reservation.querySelector("div.card-header > div > div.col-10 > div > div:nth-child(3) > div > b").innerText;
			const url = reservation.querySelector("div > div.col-2 > div > a")?.href;
			const products = [];
			const productListElement = reservation.querySelector("div.card-body > div > div.reservation-rows");
			Array.from(productListElement.children).forEach((product) => {
				const number = product.querySelector("div > div:nth-child(1)").innerText;
				const description = product.querySelector("div > div:nth-child(2)").innerText;
				const barcode = product.querySelector("div > div:nth-child(3)").innerText;
				const amount = product.querySelector("div > div:nth-child(4)").innerText;
				products.push({
					number,
					description,
					barcode,
					amount
				});
			});
			reservations.push({
				reservationNumber: parseInt(reservationNumber),
				saleOrderReference: saleOrderRef,
				status,
				deliveryStatus,
				customer,
				url,
				products,
				swOrderData: void 0
			});
		});
		return reservations;
	}
	function parseAmountString(amount) {
		return (amount.match(/\d+/g) ?? []).map((x) => parseInt(x));
	}
	function isAmountStringComplete(amount) {
		const amounts = parseAmountString(amount);
		if (amounts.length < 2) return true;
		return amounts[0] >= amounts[1];
	}
	async function handleUnfinishedRun(target) {
		const finishRunUrl = (target.querySelector("[id=unfinishedOrderPickingRunsModal]")?.querySelector(".btn"))?.href;
		if (!finishRunUrl) throw new Error("The unfinished order picking run has no way to finish it.");
		return portalRequest(finishRunUrl, "Finishing the order picking run");
	}
	function getCachedProducts() {
		try {
			const reservationNumber = getCurrentReservationNumber();
			return retrieveCachedReservationDetails().find((reservation) => reservation.id == reservationNumber)?.products;
		} catch (error) {
			debug("No reservation on this page.", error);
			return;
		}
	}
	function isSingleUnitOrder(products) {
		return products?.length == 1 && products[0].requiredQuantity == 1;
	}
	function matchShopwareOrderNumber(value) {
		return /^[0-9]{6,6}$/.test(value);
	}
	function initMassCompleteStatus(entries) {
		const mcEntries = _GM_listValues().filter((x) => x.startsWith(STORAGE_KEYS.massCompleteEntryPrefix));
		if (mcEntries) _GM_deleteValues(mcEntries);
		entries.forEach((entry) => {
			_GM_setValue(massCompleteEntryKey(entry.reservationNumber), entry.status);
		});
	}
	function updateMassCompleteStatus(entry) {
		_GM_setValue(massCompleteEntryKey(entry.reservationNumber), entry.status);
	}
	function isMassCompleteReservation(reservationNumber) {
		return _GM_getValue(massCompleteEntryKey(reservationNumber), void 0) != void 0;
	}
	function mountApp(component, attach, props) {
		const host = document.createElement("div");
		attach(host);
		const app = createApp(component, props);
		app.mount(host);
		return {
			app,
			host
		};
	}
	function domReady() {
		if (document.readyState != "loading") return Promise.resolve();
		return new Promise((resolve) => {
			document.addEventListener("DOMContentLoaded", () => resolve(), { once: true });
		});
	}
	var ANCHOR_TIMEOUT_MS = 5e3;
	function whenPresent(find) {
		const existing = find();
		if (existing) return Promise.resolve(existing);
		return new Promise((resolve) => {
			const settle = (found) => {
				observer.disconnect();
				clearTimeout(timeout);
				resolve(found);
			};
			const observer = new MutationObserver(() => {
				const found = find();
				if (found) settle(found);
			});
			const timeout = window.setTimeout(() => {
				debug("Timed out waiting for an anchor element.");
				settle(null);
			}, ANCHOR_TIMEOUT_MS);
			observer.observe(document.documentElement, {
				childList: true,
				subtree: true
			});
		});
	}
	function getCredentials() {
		return {
			clientId: _GM_getValue(STORAGE_KEYS.swClientId, ""),
			clientSecret: _GM_getValue(STORAGE_KEYS.swClientSecret, "")
		};
	}
	function setCredentials(credentials) {
		_GM_setValue(STORAGE_KEYS.swClientId, credentials.clientId.trim());
		_GM_setValue(STORAGE_KEYS.swClientSecret, credentials.clientSecret.trim());
		debug("Stored Shopware client credentials.");
	}
	function hasCredentials() {
		const credentials = getCredentials();
		return credentials.clientId.length > 0 && credentials.clientSecret.length > 0;
	}
	var STORE_ACCESS_KEY = "SWSCNGG4CDNHVVL4MJZ2YKDCMA";
	function adminRequest(path, options) {
		const headers = {
			"Content-Type": "application/json",
			Accept: "application/json"
		};
		if (options.token) headers.Authorization = "Bearer " + options.token.access_token;
		return fetch(SHOPWARE_URL + path, {
			method: options.method,
			headers,
			body: options.body === void 0 ? void 0 : JSON.stringify(options.body)
		}).then((response) => {
			if (!response.ok) throw new Error(`Failed to fetch shopware data. Status: ${response.status}`);
			if (response.status === 204 || !response.headers.get("Content-Type")?.includes("json")) return;
			return response.json();
		});
	}
	async function shopwareInitialize() {
		let token;
		token = await getToken();
		shopwareGetVersion(token).then((response) => {
			debug(`Shopware version: ${response.version}`);
		}).catch((error) => {
			console.error("Failed to retrieve shopware version.", error);
		});
		return token;
	}
	async function getToken() {
		if (!hasCredentials()) throw new Error("No Shopware client credentials configured. Set them in the Pack&Ship Extended settings.");
		return requestToken(getCredentials());
	}
	async function requestToken(credentials) {
		const url = `${SHOPWARE_URL}/api/oauth/token`;
		const options = {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			},
			body: JSON.stringify({
				grant_type: "client_credentials",
				client_id: credentials.clientId.trim(),
				client_secret: credentials.clientSecret.trim()
			})
		};
		return fetch(url, options).then((response) => {
			if (!response.ok) throw new Error(`Failed to retrieve shopware token. Status: ${response.status}`);
			return response.json();
		});
	}
	async function shopwareGetVersion(token) {
		debug("Getting shopware version...");
		return adminRequest("/api/_info/version", {
			method: "GET",
			token
		});
	}
	async function shopwareGetOrderData(token, orderNumber) {
		debug(`Retrieving order data for order with number (${orderNumber}).`);
		return adminRequest("/api/search/order", {
			method: "POST",
			token,
			body: { filter: [{
				type: "contains",
				field: "orderNumber",
				value: orderNumber
			}] }
		});
	}
	async function updateOrderComment(token, data) {
		debug(`Updating order comment for order with id (${data.id}).`);
		return adminRequest(`/api/order/${data.id}`, {
			method: "PATCH",
			token,
			body: { customerComment: data.customerComment }
		});
	}
	async function getImageUri(productEAN) {
		debug(`Getting product image URI (${productEAN}).`);
		const url = SHOPWARE_URL + "/store-api/product";
		const options = {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json",
				"sw-access-key": STORE_ACCESS_KEY,
				"sw-include-seo-urls": "true"
			},
			body: JSON.stringify({ filter: [{
				type: "contains",
				field: "ean",
				value: productEAN
			}] })
		};
		try {
			const data = await (await fetch(url, options)).json();
			if (data?.elements?.length > 0) return `${SHOPWARE_URL}/${data.elements[0].cover.media.path}`;
			else throw new Error("Product not found.");
		} catch (error) {
			console.warn(error);
			return "";
		}
	}
	var toasts = reactive([]);
	var LIFETIME_MS = {
		success: 4e3,
		info: 5e3,
		error: 8e3
	};
	var timers = new Map();
	var nextId = 1;
	function addToast(kind, message) {
		const id = nextId++;
		toasts.push({
			id,
			kind,
			message
		});
		resumeToast(id);
		return id;
	}
	function settleToast(id, kind, message) {
		const entry = toasts.find((candidate) => candidate.id == id);
		if (!entry) {
			addToast(kind, message);
			return;
		}
		entry.kind = kind;
		entry.message = message;
		resumeToast(id);
	}
	function dismissToast(id) {
		pauseToast(id);
		const index = toasts.findIndex((candidate) => candidate.id == id);
		if (index >= 0) toasts.splice(index, 1);
	}
	function pauseToast(id) {
		clearTimeout(timers.get(id));
		timers.delete(id);
	}
	function resumeToast(id) {
		pauseToast(id);
		const entry = toasts.find((candidate) => candidate.id == id);
		if (!entry || entry.kind == "pending") return;
		timers.set(id, setTimeout(() => dismissToast(id), LIFETIME_MS[entry.kind]));
	}
	var _hoisted_1$40 = [
		"role",
		"onMouseenter",
		"onMouseleave"
	];
	var _hoisted_2$39 = {
		class: "pse-toast-mark",
		"aria-hidden": "true"
	};
	var _hoisted_3$33 = {
		key: 0,
		class: "pse-toast-spinner"
	};
	var _hoisted_4$29 = {
		key: 1,
		viewBox: "0 0 24 24",
		width: "16",
		height: "16",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "2.6",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	};
	var _hoisted_5$29 = {
		key: 0,
		d: "M5 12.5l4.5 4.5L19 7.5"
	};
	var _hoisted_6$25 = {
		key: 1,
		d: "M12 6.5v7M12 17.4v.1"
	};
	var _hoisted_7$21 = {
		key: 2,
		d: "M12 11v6.5M12 6.6v.1"
	};
	var _hoisted_8$19 = { class: "pse-toast-text" };
	var _hoisted_9$18 = ["onClick"];
	var ToastStack_vue_vue_type_script_setup_true_lang_default = defineComponent({
		__name: "ToastStack",
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createBlock(TransitionGroup, {
					tag: "div",
					name: "pse-toast",
					class: "pse-toasts",
					"aria-live": "polite"
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(toasts), (entry) => {
						return openBlock(), createElementBlock("div", {
							key: entry.id,
							class: normalizeClass(["pse-toast", `is-${entry.kind}`]),
							role: entry.kind == "error" ? "alert" : "status",
							onMouseenter: ($event) => unref(pauseToast)(entry.id),
							onMouseleave: ($event) => unref(resumeToast)(entry.id)
						}, [
							createBaseVNode("span", _hoisted_2$39, [entry.kind == "pending" ? (openBlock(), createElementBlock("span", _hoisted_3$33)) : (openBlock(), createElementBlock("svg", _hoisted_4$29, [entry.kind == "success" ? (openBlock(), createElementBlock("path", _hoisted_5$29)) : entry.kind == "error" ? (openBlock(), createElementBlock("path", _hoisted_6$25)) : (openBlock(), createElementBlock("path", _hoisted_7$21))]))]),
							createBaseVNode("p", _hoisted_8$19, toDisplayString(entry.message), 1),
							createBaseVNode("button", {
								type: "button",
								class: "pse-toast-close",
								"aria-label": "Melding sluiten",
								onClick: ($event) => unref(dismissToast)(entry.id)
							}, [..._cache[0] || (_cache[0] = [createBaseVNode("svg", {
								viewBox: "0 0 24 24",
								width: "14",
								height: "14",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2.4",
								"stroke-linecap": "round",
								"aria-hidden": "true"
							}, [createBaseVNode("path", { d: "M6 6l12 12M18 6L6 18" })], -1)])], 8, _hoisted_9$18),
							entry.kind != "pending" ? (openBlock(), createElementBlock("span", {
								key: entry.kind,
								class: "pse-toast-clock",
								"aria-hidden": "true"
							})) : createCommentVNode("", true)
						], 42, _hoisted_1$40);
					}), 128))]),
					_: 1
				});
			};
		}
	});
	var _plugin_vue_export_helper_default = (sfc, props) => {
		const target = sfc.__vccOpts || sfc;
		for (const [key, val] of props) target[key] = val;
		return target;
	};
	var ToastStack_default = _plugin_vue_export_helper_default(ToastStack_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-67a06e3f"]]);
	var mounted = false;
	function ensureStack() {
		if (mounted) return;
		mounted = true;
		mountApp(ToastStack_default, (host) => document.body.append(host));
	}
	function show(kind, message) {
		ensureStack();
		addToast(kind, message);
	}
	function describe(outcome, value) {
		return typeof outcome == "function" ? outcome(value) : outcome;
	}
	var toast = {
		success: (message) => show("success", message),
		error: (message) => show("error", message),
		info: (message) => show("info", message),
		promise(work, messages) {
			ensureStack();
			const id = addToast("pending", messages.pending);
			work.then((value) => settleToast(id, "success", describe(messages.success, value)), (error) => settleToast(id, "error", describe(messages.error, error)));
		}
	};
	function defaults() {
		return {
			enabled: true,
			autoMasterSwitch: true,
			autoProceed: true,
			autoSelect: true,
			environmentId: -1,
			environmentName: "",
			showCompletedHistory: true,
			slotScope: "order",
			idleLogoutSeconds: 900,
			soundSuccess: true,
			soundWarning: true,
			soundError: true,
			binsEnabled: false,
			noPrintEnvironmentId: -1,
			binWallEnvironmentId: -1,
			putWallUrl: "",
			putWallToken: "",
			cvpBridgeUrl: "http://127.0.0.1:8085",
			cvpMaxUnits: 1,
			shippingAdviceUser: "packship",
			shippingAdvicePassword: ""
		};
	}
	var Settings = {
		...defaults(),
		load() {
			Object.assign(this, defaults(), _GM_getValue(STORAGE_KEYS.settings));
		},
		save() {
			_GM_setValue(STORAGE_KEYS.settings, {
				enabled: this.enabled,
				autoMasterSwitch: this.autoMasterSwitch,
				autoProceed: this.autoProceed,
				autoSelect: this.autoSelect,
				environmentId: this.environmentId,
				environmentName: this.environmentName,
				showCompletedHistory: this.showCompletedHistory,
				slotScope: this.slotScope,
				idleLogoutSeconds: this.idleLogoutSeconds,
				soundSuccess: this.soundSuccess,
				soundWarning: this.soundWarning,
				soundError: this.soundError,
				binsEnabled: this.binsEnabled,
				noPrintEnvironmentId: this.noPrintEnvironmentId,
				binWallEnvironmentId: this.binWallEnvironmentId,
				putWallUrl: this.putWallUrl,
				putWallToken: this.putWallToken,
				cvpBridgeUrl: this.cvpBridgeUrl,
				cvpMaxUnits: this.cvpMaxUnits,
				shippingAdviceUser: this.shippingAdviceUser,
				shippingAdvicePassword: this.shippingAdvicePassword
			});
		},
		binsMissing() {
			const missing = [];
			if (!(this.environmentId > 0)) missing.push("de omgeving van deze werkplek");
			if (!(this.noPrintEnvironmentId > 0)) missing.push("de omgeving zonder printer");
			if (!(this.binWallEnvironmentId > 0)) missing.push("de omgeving van de sorteerwand");
			if (!this.putWallUrl.trim()) missing.push("het adres van de sorteerwand");
			if (!this.putWallToken.trim()) missing.push("de plugin-sleutel van de sorteerwand");
			return missing;
		},
		binsReady() {
			return this.binsEnabled && this.binsMissing().length == 0;
		}
	};
	function enabled(kind) {
		switch (kind) {
			case "success": return Settings.soundSuccess;
			case "warning": return Settings.soundWarning;
			case "error": return Settings.soundError;
		}
	}
	function playSound(kind) {
		if (!enabled(kind)) return 0;
		return previewSound(kind);
	}
	function warmUpAudio() {
		const context = getContext();
		if (context?.state == "suspended") context.resume().catch(() => {});
	}
	function previewSound(kind) {
		const context = getContext();
		if (!context) return 0;
		if (context.state == "suspended") context.resume().catch(() => {});
		if (context.state != "running") {
			debug("Audio context is not running; the sound is dropped and the next gesture will unlock it.", kind);
			unlockOnGesture(context);
			return 0;
		}
		try {
			return Math.round(SOUNDS[kind](context) * 1e3);
		} catch (error) {
			console.error("Pack&Ship Extended failed to play a sound.", error);
			return 0;
		}
	}
	var audioContext;
	function getContext() {
		if (audioContext === void 0) try {
			audioContext = new AudioContext({ latencyHint: "interactive" });
		} catch (error) {
			console.error("Pack&Ship Extended could not create an audio context.", error);
			audioContext = null;
		}
		return audioContext;
	}
	var unlockArmed = false;
	function unlockOnGesture(context) {
		if (unlockArmed) return;
		unlockArmed = true;
		const unlock = () => {
			unlockArmed = false;
			context.resume().catch(() => {});
		};
		for (const type of ["pointerdown", "keydown"]) document.addEventListener(type, unlock, {
			once: true,
			capture: true
		});
	}
	function tone(context, options) {
		const { type, from, to = from, start, duration, volume } = options;
		const at = context.currentTime + start;
		const oscillator = context.createOscillator();
		const gain = context.createGain();
		oscillator.type = type;
		oscillator.frequency.setValueAtTime(from, at);
		if (to != from) oscillator.frequency.exponentialRampToValueAtTime(to, at + duration);
		gain.gain.setValueAtTime(1e-4, at);
		gain.gain.exponentialRampToValueAtTime(volume, at + .012);
		gain.gain.setValueAtTime(volume, at + duration - .05);
		gain.gain.exponentialRampToValueAtTime(1e-4, at + duration);
		oscillator.connect(gain).connect(context.destination);
		oscillator.start(at);
		oscillator.stop(at + duration + .02);
	}
	var SOUNDS = {
		success(context) {
			tone(context, {
				type: "triangle",
				from: 659,
				start: 0,
				duration: .11,
				volume: .55
			});
			tone(context, {
				type: "triangle",
				from: 880,
				start: .11,
				duration: .2,
				volume: .55
			});
			return .31;
		},
		warning(context) {
			tone(context, {
				type: "square",
				from: 440,
				start: 0,
				duration: .14,
				volume: .28
			});
			tone(context, {
				type: "square",
				from: 440,
				start: .22,
				duration: .14,
				volume: .28
			});
			return .36;
		},
		error(context) {
			tone(context, {
				type: "sawtooth",
				from: 330,
				to: 220,
				start: 0,
				duration: .65,
				volume: .32
			});
			tone(context, {
				type: "square",
				from: 165,
				to: 110,
				start: 0,
				duration: .65,
				volume: .2
			});
			return .65;
		}
	};
	function saveOrderComment(token, orderData, orderNumber, subject = "notitie") {
		const updatePromise = updateOrderComment(token, orderData);
		toast.promise(updatePromise, {
			pending: `Order ${orderNumber} ${subject} wordt opgeslagen...`,
			success: `Order ${orderNumber} ${subject} succesvol opgeslagen.`,
			error: `Er is een fout opgetreden bij het opslaan van de ${subject} van order ${orderNumber}.`
		});
		updatePromise.catch((error) => {
			console.error("Failed to save order comment.", error);
			playSound("error");
		});
		return updatePromise;
	}
	var ErpSignedOutError = class extends Error {
		constructor() {
			super("The ERP session has expired.");
			this.name = "ErpSignedOutError";
		}
	};
	var STEP_TIMEOUT = 2e4;
	var framePromise;
	var currentPage = "";
	var queue = Promise.resolve();
	function erpTask(work) {
		const run = async () => {
			watchFocus();
			try {
				return await work(await ensurePage());
			} finally {
				releaseFocus();
			}
		};
		const result = queue.then(run, run);
		queue = result.catch(() => void 0);
		return result;
	}
	async function ensurePage() {
		const frame = await ensureFrame();
		return {
			get document() {
				requireSession(frame);
				return frame.contentDocument;
			},
			async open(pathAndQuery) {
				if (currentPage == pathAndQuery && frame.contentDocument?.body) {
					requireSession(frame);
					return frame.contentDocument;
				}
				const loaded = whenLoaded(frame, pathAndQuery);
				frame.src = `${ERP_URL}/${pathAndQuery.replace(/^\//, "")}`;
				await loaded;
				requireSession(frame);
				currentPage = pathAndQuery;
				return frame.contentDocument;
			},
			async call(functionName, ...args) {
				const target = frame.contentWindow[functionName];
				if (typeof target != "function") throw new Error(`The ERP screen has no ${functionName}().`);
				const loaded = whenLoaded(frame, functionName);
				target.apply(frame.contentWindow, args);
				await loaded;
				requireSession(frame);
				currentPage = "";
				return frame.contentDocument;
			},
			async press(elementId, what) {
				const button = frame.contentDocument?.getElementById(elementId);
				if (!button) throw new Error(`The ERP screen has no ${what} control (#${elementId}).`);
				const loaded = whenLoaded(frame, what);
				button.click();
				await loaded;
				requireSession(frame);
				currentPage = "";
				return frame.contentDocument;
			},
			find(selector) {
				requireSession(frame);
				return frame.contentDocument.querySelector(selector);
			},
			get window() {
				requireSession(frame);
				return frame.contentWindow;
			}
		};
	}
	function ensureFrame() {
		framePromise ??= createFrame();
		return framePromise;
	}
	var frameElement;
	var lastFocusOutsideFrame = null;
	var FOCUS_WATCH_INTERVAL = 100;
	var FOCUS_WATCH_TAIL = 1e3;
	var focusWatchJobs = 0;
	var focusWatchTimer;
	var focusWatchStopTimer;
	document.addEventListener("focusin", (event) => {
		lastFocusOutsideFrame = outsideFocusCandidate(event.target) ?? lastFocusOutsideFrame;
	}, true);
	function handFocusBack() {
		const frame = frameElement;
		if (!frame) return;
		if (document.activeElement != frame) {
			lastFocusOutsideFrame = outsideFocusCandidate(document.activeElement) ?? lastFocusOutsideFrame;
			return;
		}
		const previous = lastFocusOutsideFrame;
		frame.blur();
		if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
	}
	function outsideFocusCandidate(element) {
		return element && element != document.body && element != frameElement ? element : null;
	}
	function watchFocus() {
		focusWatchJobs++;
		lastFocusOutsideFrame = outsideFocusCandidate(document.activeElement) ?? lastFocusOutsideFrame;
		window.clearTimeout(focusWatchStopTimer);
		focusWatchStopTimer = void 0;
		focusWatchTimer ??= window.setInterval(handFocusBack, FOCUS_WATCH_INTERVAL);
	}
	function releaseFocus() {
		focusWatchJobs = Math.max(0, focusWatchJobs - 1);
		if (focusWatchJobs > 0 || focusWatchStopTimer !== void 0) return;
		focusWatchStopTimer = window.setTimeout(() => {
			focusWatchStopTimer = void 0;
			if (focusWatchJobs == 0) {
				window.clearInterval(focusWatchTimer);
				focusWatchTimer = void 0;
			}
		}, FOCUS_WATCH_TAIL);
	}
	var mainItemListener;
	function whenErpHandsBackItem(listener) {
		mainItemListener = listener;
		return () => {
			if (mainItemListener == listener) mainItemListener = void 0;
		};
	}
	function standInForLauncher() {
		const host = _unsafeWindow;
		if (typeof host["getMainWindow"] == "function") return;
		host[ERP_MAIN_ITEM_FUNCTION] = (_source, itemId) => {
			mainItemListener?.(String(itemId ?? "").trim());
		};
		const nothing = () => void 0;
		const launcher = {
			ModalDialogs: [],
			CloseButtonUrl: "",
			RetailVistaPage: {
				DisplayLoadingMessage: nothing,
				HideLoadingMessage: nothing
			}
		};
		host[ERP_MAIN_WINDOW_FUNCTION] = () => launcher;
	}
	async function createFrame() {
		standInForLauncher();
		const frame = document.createElement("iframe");
		frame.className = "pse-erp-frame";
		frame.setAttribute("aria-hidden", "true");
		frame.setAttribute("tabindex", "-1");
		frame.title = "RetailVista";
		frame.src = "about:blank";
		const loaded = whenLoaded(frame, "the ERP frame");
		frameElement = frame;
		document.body.append(frame);
		await loaded;
		currentPage = "";
		return frame;
	}
	function whenLoaded(frame, what) {
		return new Promise((resolve, reject) => {
			const timer = window.setTimeout(() => {
				frame.removeEventListener("load", onLoad);
				reject(new Error(`Timed out waiting for ${what}.`));
			}, STEP_TIMEOUT);
			function onLoad() {
				window.clearTimeout(timer);
				window.setTimeout(resolve, 0);
			}
			frame.addEventListener("load", onLoad, { once: true });
		});
	}
	function requireSession(frame) {
		const document_ = frame.contentDocument;
		if (!document_ || document_.body?.innerHTML.includes("txtCompanyNumber")) {
			currentPage = "";
			throw new ErpSignedOutError();
		}
	}
	function resetErpFrame() {
		framePromise?.then((frame) => frame.remove()).catch(() => void 0);
		framePromise = void 0;
		frameElement = void 0;
		currentPage = "";
	}
	function readReservationNote(reservationId) {
		return erpTask(async (page) => {
			await showReservation(page, reservationId);
			return noteField(page).value;
		});
	}
	function readReservationNotes(reservationIds) {
		return erpTask(async (page) => {
			const notes = new Map();
			for (const id of reservationIds) {
				if (!id || notes.has(id)) continue;
				try {
					await showReservation(page, id);
					notes.set(id, noteField(page).value);
				} catch (error) {
					if (error instanceof ErpSignedOutError) throw error;
					debug("Could not read the note of reservation", id, error);
				}
			}
			return notes;
		});
	}
	function writeReservationNote(reservationId, text) {
		return erpTask(async (page) => {
			await showReservation(page, reservationId);
			await page.press(ERP_EDIT_BUTTON_ID, "edit");
			const field = noteField(page);
			if (field.readOnly) throw new Error("The reservation note is still read-only after entering edit mode.");
			field.value = text;
			field.dispatchEvent(new Event("input", { bubbles: true }));
			field.dispatchEvent(new Event("change", { bubbles: true }));
			await page.press(ERP_SAVE_BUTTON_ID, "save");
			const saved = noteField(page).value;
			debug("Wrote the reservation note.", {
				reservationId,
				length: saved.length
			});
			return saved;
		});
	}
	async function showReservation(page, reservationId) {
		await page.open(`${ERP_PAGE_PATH}?pageId=374`);
		if (page.find("[name$=\"rvcNote$TextBox\"]")) debug("The ERP reservation screen is already showing a record.");
		await page.call(ERP_SET_ITEM_FUNCTION, Number(reservationId), "view");
	}
	function noteField(page) {
		const field = page.find(ERP_NOTE_SELECTOR);
		if (!field) throw new Error("The ERP reservation screen has no note field.");
		return field;
	}
	var known = new Map();
	async function findReservationId(reservationNumber) {
		const number = reservationNumber.trim();
		if (!number) return "";
		const remembered = known.get(number);
		if (remembered) return remembered;
		const id = await erpTask((page) => look(page, number));
		if (id) known.set(number, id);
		return id;
	}
	async function look(page, number) {
		await page.open(`${ERP_PAGE_PATH}?pageId=374`);
		const searchPageId = Number(page.window[ERP_SEARCH_PAGE_ID_VARIABLE]);
		if (!searchPageId) throw new Error("The ERP reservation screen does not name a search form.");
		await page.open(`${ERP_PAGE_PATH}?pageId=${searchPageId}`);
		const field = page.find(ERP_SEARCH_NUMBER_SELECTOR);
		const submit = page.find(ERP_SEARCH_SUBMIT_SELECTOR);
		if (!field || !submit) throw new Error("The reservation search form is missing its number field or its search button.");
		field.value = number;
		field.dispatchEvent(new Event("input", { bubbles: true }));
		field.dispatchEvent(new Event("change", { bubbles: true }));
		let handedBack = "";
		const stopListening = whenErpHandsBackItem((itemId) => handedBack = itemId);
		let found;
		try {
			await page.press(submit.id, "the reservation search");
			found = await settle(page, number, () => handedBack);
		} finally {
			stopListening();
		}
		if (!found) {
			debug("The ERP knows no reservation with this number, in this store", number);
			return "";
		}
		await confirm(page, found, number);
		debug("Looked up a reservation by number", {
			number,
			id: found
		});
		return found;
	}
	var ANSWER_TIMEOUT = 8e3;
	var ANSWER_INTERVAL = 150;
	function settle(page, number, handedBack) {
		return new Promise((resolve, reject) => {
			const deadline = performance.now() + ANSWER_TIMEOUT;
			const look = () => {
				try {
					const given = handedBack();
					if (given) {
						resolve(given);
						return;
					}
					if (findGrid(page)) {
						resolve(readResult(page, number));
						return;
					}
				} catch (error) {
					reject(error);
					return;
				}
				if (performance.now() > deadline) {
					reject(new Error("The reservation search never came back with a result."));
					return;
				}
				window.setTimeout(look, ANSWER_INTERVAL);
			};
			look();
		});
	}
	function readResult(page, number) {
		const grid = findGrid(page);
		if (!grid) throw new Error("The reservation search came back without a result grid.");
		const matches = grid.rows.filter((row) => row.some((cell) => String(cell ?? "").trim() == number));
		if (matches.length != 1) {
			debug("The reservation search did not come back with one row", {
				number,
				rows: matches.length
			});
			return "";
		}
		return String(matches[0][grid.keyIndex] ?? "").trim();
	}
	function findGrid(page) {
		const window_ = page.window;
		for (const name of Object.keys(window_)) {
			let value;
			try {
				value = window_[name];
			} catch {
				continue;
			}
			const candidate = value;
			if (!candidate || typeof candidate != "object" || !Array.isArray(candidate.Data)) continue;
			const keyIndex = Number(candidate.DataKeyField ?? 0);
			if (!Number.isInteger(keyIndex) || keyIndex < 0) continue;
			return {
				rows: candidate.Data,
				keyIndex
			};
		}
	}
	async function confirm(page, id, number) {
		await page.open(`${ERP_PAGE_PATH}?pageId=374`);
		await page.call(ERP_SET_ITEM_FUNCTION, Number(id), "view");
		const shown = page.find(ERP_SEARCH_NUMBER_SELECTOR)?.value?.trim();
		if (shown != number) throw new Error(`The ERP record ${id} is reservation ${shown || "(none)"}, not ${number}.`);
	}
	var RACK = [
		{
			letter: "A",
			rows: [[
				1,
				2,
				3
			]]
		},
		{
			letter: "B",
			rows: [[
				1,
				2,
				3
			], [
				4,
				5,
				6
			]]
		},
		{
			letter: "C",
			rows: [[
				1,
				2,
				3
			]]
		},
		{
			letter: "D",
			rows: [[
				1,
				2,
				3
			], [
				4,
				5,
				6
			]]
		}
	];
	var ALL_SLOTS = RACK.flatMap((column) => column.rows.flatMap((row) => row.map((bay) => `${column.letter}${bay}`)));
	function isSlot(value) {
		return ALL_SLOTS.includes(value.trim().toUpperCase());
	}
	function emptyAssignment() {
		return {
			order: "",
			lines: {}
		};
	}
	var MARKER_OPEN = "[PSE-VAK]";
	var MARKER_CLOSE = "[/PSE-VAK]";
	var MARKER_PATTERN = /\[PSE-VAK\][\s\S]*?\[\/PSE-VAK\]/gi;
	function parseComment(comment) {
		const full = comment ?? "";
		const slots = emptyAssignment();
		for (const block of full.match(MARKER_PATTERN) ?? []) readBody(block.slice(9, block.length - 10), slots);
		return {
			text: stripMarkers(full),
			slots
		};
	}
	function stripMarkers(comment) {
		return (comment ?? "").replace(MARKER_PATTERN, "").replace(/[ \t]+$/gm, "").trimEnd();
	}
	function composeComment(text, slots) {
		const body = writeBody(slots);
		const note = stripMarkers(text);
		if (!body) return note;
		return note ? `${note}\n\n${MARKER_OPEN} ${body} ${MARKER_CLOSE}` : `${MARKER_OPEN} ${body} ${MARKER_CLOSE}`;
	}
	function writeBody(slots) {
		const parts = [];
		if (slots.order) parts.push(slots.order);
		for (const [barcode, slot] of Object.entries(slots.lines)) if (slot) parts.push(`${barcode}=${slot}`);
		return parts.join("; ");
	}
	function readBody(body, into) {
		for (const token of body.split(/[;,\n\r]+/)) {
			const entry = token.trim();
			if (!entry) continue;
			const separator = entry.indexOf("=");
			if (separator < 0) {
				if (isSlot(entry)) into.order = entry.toUpperCase();
				continue;
			}
			const barcode = entry.slice(0, separator).trim();
			const slot = entry.slice(separator + 1).trim().toUpperCase();
			if (barcode && isSlot(slot)) into.lines[barcode] = slot;
		}
	}
	async function probeErpSession() {
		try {
			const response = await fetch(`${ERP_URL}${ERP_PAGE_PATH}`, {
				credentials: "include",
				cache: "no-store"
			});
			const body = await response.text();
			if (response.ok && !body.includes("txtCompanyNumber") && body.includes("QuickNavigation")) return "alive";
			return body.includes("txtCompanyNumber") ? "signed-out" : "unreachable";
		} catch (error) {
			debug("Could not determine the ERP session state.", error);
			return "unreachable";
		}
	}
	async function hasErpSession() {
		return await probeErpSession() == "alive";
	}
	var signingOut = Promise.resolve();
	async function erpLogin(companyNumber, userName, password) {
		try {
			await signingOut;
			const body = await (await fetch(`${ERP_URL}${ERP_LOGIN_PATH}`, { credentials: "include" })).text();
			const payload = serializeForm(body);
			payload.set(ERP_LOGIN_FIELDS.companyNumber, companyNumber);
			payload.set(ERP_LOGIN_FIELDS.userName, userName);
			payload.set(ERP_LOGIN_FIELDS.password, password);
			payload.set(ERP_LOGIN_FIELDS.submit, submitCaption(body));
			await fetch(`${ERP_URL}${ERP_LOGIN_PATH}`, {
				method: "POST",
				credentials: "include",
				headers: { "Content-Type": "application/x-www-form-urlencoded" },
				body: payload.toString()
			});
			const signedIn = await hasErpSession();
			debug(signedIn ? "Signed into the ERP." : "The ERP refused the sign-in.");
			return signedIn;
		} catch (error) {
			console.error("Pack&Ship Extended could not sign into the ERP.", error);
			return false;
		}
	}
	function erpLogout() {
		const work = (async () => {
			try {
				const body = await (await fetch(`${ERP_URL}${ERP_PAGE_PATH}`, {
					credentials: "include",
					cache: "no-store"
				})).text();
				if (body.includes("txtCompanyNumber") || !body.includes("QuickNavigation")) return;
				const payload = serializeForm(body);
				payload.set("__EVENTTARGET", ERP_LOGOUT_TARGET);
				payload.set("__EVENTARGUMENT", "");
				await fetch(`${ERP_URL}${ERP_PAGE_PATH}`, {
					method: "POST",
					credentials: "include",
					keepalive: true,
					headers: { "Content-Type": "application/x-www-form-urlencoded" },
					body: payload.toString()
				});
				debug("Signed out of the ERP.");
			} catch (error) {
				debug("Could not sign out of the ERP.", error);
			}
		})();
		signingOut = work;
		return work;
	}
	function serializeForm(body) {
		const page = new DOMParser().parseFromString(body, "text/html");
		const payload = new URLSearchParams();
		const form = page.querySelector("form");
		if (!form) return payload;
		for (const field of Array.from(form.querySelectorAll("input, select, textarea"))) {
			const name = field.getAttribute("name");
			if (!name) continue;
			if (field.tagName == "SELECT") {
				payload.set(name, field.value);
				continue;
			}
			const input = field;
			const type = (input.getAttribute("type") ?? "text").toLowerCase();
			if ((type == "checkbox" || type == "radio") && !input.hasAttribute("checked")) continue;
			if (type == "submit" || type == "button" || type == "image") continue;
			payload.set(name, input.value);
		}
		return payload;
	}
	function submitCaption(body) {
		return new DOMParser().parseFromString(body, "text/html").querySelector(`[name="${ERP_LOGIN_FIELDS.submit}"]`)?.value ?? "";
	}
	var INTERVAL_MS = 5 * 6e4;
	var TICK_MS$1 = 3e4;
	var ticker$1;
	var paused = false;
	var inFlight = false;
	function startErpKeepAlive() {
		if (ticker$1) return;
		ticker$1 = setInterval(tick$1, TICK_MS$1);
		tick$1();
	}
	function pauseErpKeepAlive() {
		paused = true;
	}
	function resumeErpKeepAlive() {
		paused = false;
		_GM_setValue(STORAGE_KEYS.erpKeepAlive, Date.now());
	}
	async function tick$1() {
		if (paused || inFlight) return;
		const sinceLastTouch = Date.now() - _GM_getValue(STORAGE_KEYS.erpKeepAlive, 0);
		if (sinceLastTouch < INTERVAL_MS) return;
		if (document.hidden && sinceLastTouch < INTERVAL_MS * 2) return;
		_GM_setValue(STORAGE_KEYS.erpKeepAlive, Date.now());
		inFlight = true;
		try {
			const state = await probeErpSession();
			debug(`ERP keep-alive: ${state}.`);
			if (state == "signed-out") paused = true;
		} finally {
			inFlight = false;
		}
	}
	function getCurrentUser() {
		const user = _GM_getValue(STORAGE_KEYS.currentUser, void 0);
		return user?.userName ? user : void 0;
	}
	function setCurrentUser(user) {
		_GM_setValue(STORAGE_KEYS.currentUser, user);
		debug("Stored current user:", user);
	}
	function clearCurrentUser() {
		_GM_deleteValue(STORAGE_KEYS.currentUser);
		debug("Cleared current user");
	}
	function onCurrentUserChange(callback) {
		_GM_addValueChangeListener(STORAGE_KEYS.currentUser, () => callback(getCurrentUser()));
	}
	var signedOut = ref(false);
	var busy = ref(false);
	var refused = ref(false);
	var restoreHandlers = [];
	var erpStore = {
		signedOut: computed(() => signedOut.value),
		busy: computed(() => busy.value),
		refused: computed(() => refused.value),
		suggested: computed(() => {
			const user = getCurrentUser();
			return {
				userName: user?.userName ?? "",
				companyNumber: user?.companyNumber ?? ""
			};
		}),
		reportSignedOut() {
			if (!signedOut.value) resetErpFrame();
			pauseErpKeepAlive();
			signedOut.value = true;
		},
		async verify() {
			const state = await probeErpSession();
			if (state == "signed-out") this.reportSignedOut();
			return state == "alive";
		},
		async signIn(companyNumber, userName, password) {
			busy.value = true;
			refused.value = false;
			const ok = await erpLogin(companyNumber, userName, password);
			busy.value = false;
			if (ok) {
				resetErpFrame();
				signedOut.value = false;
				resumeErpKeepAlive();
				for (const handler of restoreHandlers) try {
					handler();
				} catch (error) {
					console.error("Pack&Ship Extended failed to resume after signing into the ERP.", error);
				}
			} else refused.value = true;
			return ok;
		},
		onRestored(handler) {
			restoreHandlers.push(handler);
		},
		dismiss() {
			signedOut.value = false;
			refused.value = false;
		}
	};
	function createSlotHandle() {
		const slots = reactive(emptyAssignment());
		const reservationId = ref("");
		const reservationNumber = ref("");
		const loaded = ref(false);
		const saving = ref(false);
		const settled = ref(false);
		function reset(id, number) {
			reservationId.value = id;
			reservationNumber.value = number;
			loaded.value = false;
			settled.value = false;
			slots.order = "";
			slots.lines = {};
		}
		function take(note) {
			const parsed = parseComment(note);
			slots.order = parsed.slots.order;
			slots.lines = parsed.slots.lines;
			loaded.value = true;
			debug("Rack bays read off the reservation note", reservationNumber.value, JSON.stringify(slots));
		}
		async function attach(id, number) {
			reset(id, number);
			if (!id) {
				settled.value = true;
				return;
			}
			try {
				take(await readReservationNote(id));
			} catch (error) {
				reportReadFailure(error);
			} finally {
				settled.value = true;
			}
		}
		function adopt(id, number, note) {
			reset(id, number);
			if (note !== void 0) take(note);
			settled.value = true;
		}
		function reportReadFailure(error) {
			if (error instanceof ErpSignedOutError) erpStore.reportSignedOut();
			console.error("Pack&Ship Extended could not read the reservation note.", error);
		}
		function save() {
			if (!reservationId.value) return Promise.resolve();
			saving.value = true;
			const promise = (async () => {
				const current = parseComment(await readReservationNote(reservationId.value));
				await writeReservationNote(reservationId.value, composeComment(current.text, slots));
			})();
			toast.promise(promise, {
				pending: `Reservering ${reservationNumber.value} vak wordt opgeslagen...`,
				success: `Reservering ${reservationNumber.value} vak succesvol opgeslagen.`,
				error: `Er is een fout opgetreden bij het opslaan van het vak van reservering ${reservationNumber.value}.`
			});
			promise.catch((error) => {
				if (error instanceof ErpSignedOutError) erpStore.reportSignedOut();
				console.error("Failed to save the reservation note.", error);
				playSound("error");
			});
			promise.catch(() => void 0).then(() => saving.value = false);
			return promise;
		}
		return {
			slots,
			saving,
			reservationNumber,
			ready: computed(() => loaded.value),
			loading: computed(() => !settled.value),
			hasOrderSlot: computed(() => Boolean(slots.order)),
			hasLineSlots: computed(() => Object.values(slots.lines).some(Boolean)),
			attach,
			adopt,
			setOrderSlot(slot) {
				slots.order = slots.order == slot ? "" : slot;
				return save();
			},
			setLineSlot(barcode, slot) {
				if (slots.lines[barcode] == slot) delete slots.lines[barcode];
				else slots.lines[barcode] = slot;
				return save();
			},
			lineSlot(barcode) {
				return slots.lines[barcode] ?? "";
			},
			takenBy(exceptBarcode) {
				const taken = new Map();
				for (const [barcode, slot] of Object.entries(slots.lines)) {
					if (!slot || barcode == exceptBarcode) continue;
					taken.set(slot, [...taken.get(slot) ?? [], barcode]);
				}
				return taken;
			}
		};
	}
	var _hoisted_1$39 = ["aria-label"];
	var _hoisted_2$38 = { class: "pse-modal-head" };
	var _hoisted_3$32 = { class: "pse-modal-title" };
	var _hoisted_4$28 = { class: "pse-modal-body" };
	var _hoisted_5$28 = {
		key: 0,
		class: "pse-modal-foot"
	};
	var ModalShell_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ModalShell",
		props: {
			title: {},
			size: { default: "md" },
			elevated: {
				type: Boolean,
				default: false
			},
			dismissable: {
				type: Boolean,
				default: true
			},
			bare: {
				type: Boolean,
				default: false
			}
		},
		emits: ["close"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			onMounted(() => document.addEventListener("keydown", onKeydown));
			onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
			function onKeydown(event) {
				if (event.key == "Escape" && props.dismissable) emit("close");
			}
			function onBackdropClick(event) {
				if (props.dismissable && event.target == event.currentTarget) emit("close");
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					class: normalizeClass(["pse-modal", { "is-elevated": __props.elevated }]),
					role: "dialog",
					"aria-modal": "true",
					"aria-label": __props.title,
					onMousedown: onBackdropClick
				}, [__props.bare ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(["pse-modal-panel is-bare", `is-${__props.size}`])
				}, [renderSlot(_ctx.$slots, "default", {}, void 0, true)], 2)) : (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(["pse-modal-panel", `is-${__props.size}`])
				}, [
					createBaseVNode("header", _hoisted_2$38, [createBaseVNode("h2", _hoisted_3$32, toDisplayString(__props.title), 1), createBaseVNode("button", {
						type: "button",
						class: "pse-modal-close",
						"aria-label": "Sluiten",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
					}, [..._cache[1] || (_cache[1] = [createBaseVNode("svg", {
						viewBox: "0 0 24 24",
						width: "17",
						height: "17",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2.2",
						"stroke-linecap": "round",
						"aria-hidden": "true"
					}, [createBaseVNode("path", { d: "M6 6l12 12M18 6L6 18" })], -1)])])]),
					createBaseVNode("div", _hoisted_4$28, [renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
					_ctx.$slots.footer ? (openBlock(), createElementBlock("footer", _hoisted_5$28, [renderSlot(_ctx.$slots, "footer", {}, void 0, true)])) : createCommentVNode("", true)
				], 2))], 42, _hoisted_1$39);
			};
		}
	}), [["__scopeId", "data-v-0dcd5e50"]]);
	var shopware_default = "data:image/svg+xml,%3csvg%20width='34'%20height='34'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3cdefs%3e%3cpath%20d='M26.927%2030.07a.244.244%200%2001-.002.39%2016.76%2016.76%200%2001-10.04%203.307c-4.51%200-8.75-1.756-11.94-4.944A16.772%2016.772%200%20010%2016.884c0-4.51%201.756-8.75%204.945-11.939A16.775%2016.775%200%200116.885%200c4.173%200%208.18%201.535%2011.28%204.323a.243.243%200%2001-.195.42%2028.559%2028.559%200%2000-3.86-.248c-4.918%200-8.911%201.096-11.548%203.172-2.35%201.85-3.593%204.41-3.593%207.404%200%203.338%201.277%205.976%203.905%208.067%202.319%201.846%205.408%203.044%208.133%204.1%202.29.889%204.453%201.727%205.92%202.832zm6.77-14.746c.046.537.07%201.062.07%201.56%200%202.12-.389%204.19-1.155%206.154a.244.244%200%2001-.344.124c-2.008-1.114-4.195-1.93-6.31-2.718-4.104-1.53-7.647-2.852-7.647-5.752%200-1.035.433-1.917%201.252-2.55.946-.73%202.363-1.101%204.21-1.101%203.463%200%206.313%201.192%209.837%204.117.05.041.08.102.086.166z'%20id='a'/%3e%3c/defs%3e%3cuse%20fill='%23FFF'%20xlink:href='%23a'%20fill-rule='evenodd'/%3e%3c/svg%3e";
	var _hoisted_1$38 = { class: "pse-note" };
	var _hoisted_2$37 = {
		key: 0,
		class: "pse-note-alert"
	};
	var _hoisted_3$31 = { class: "pse-note-card" };
	var _hoisted_4$27 = ["aria-expanded", "title"];
	var _hoisted_5$27 = ["src"];
	var _hoisted_6$24 = {
		key: 0,
		class: "pse-note-spinner",
		role: "status",
		"aria-label": "Notitie wordt opgehaald"
	};
	var _hoisted_7$20 = {
		key: 1,
		class: "pse-note-empty"
	};
	var _hoisted_8$18 = { class: "pse-note-collapse-inner" };
	var _hoisted_9$17 = { class: "pse-note-body" };
	var _hoisted_10$16 = ["disabled", "placeholder"];
	var _hoisted_11$14 = {
		key: 1,
		class: "pse-note-field pse-note-field-waiting",
		"aria-hidden": "true"
	};
	var _hoisted_12$13 = { class: "pse-note-actions" };
	var _hoisted_13$13 = ["disabled"];
	var _hoisted_14$12 = ["disabled"];
	var ShopwareNote_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ShopwareNote",
		props: {
			orderData: {},
			enabled: { type: Boolean },
			showOpen: { type: Boolean },
			showAlert: { type: Boolean }
		},
		emits: ["save", "open"],
		setup(__props) {
			const props = __props;
			const note = computed({
				get: () => props.orderData ? parseComment(props.orderData.customerComment).text : "",
				set: (value) => {
					if (props.orderData) props.orderData.customerComment = stripMarkers(value);
				}
			});
			const hasNote = computed(() => Boolean(note.value.trim()));
			const ready = computed(() => props.enabled && Boolean(props.orderData));
			const loading = computed(() => !props.orderData);
			const open = ref(false);
			watch(() => props.orderData, (order) => {
				if (order) open.value = hasNote.value;
			}, { immediate: true });
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("section", _hoisted_1$38, [createVNode(Transition, null, {
					default: withCtx(() => [__props.showAlert && hasNote.value ? (openBlock(), createElementBlock("p", _hoisted_2$37, [..._cache[4] || (_cache[4] = [createBaseVNode("span", {
						class: "material-icons pse-note-alert-icon",
						"aria-hidden": "true"
					}, "error_outline", -1), createTextVNode(" Let op — er is een notitie bij deze order. ", -1)])])) : createCommentVNode("", true)]),
					_: 1
				}), createBaseVNode("div", _hoisted_3$31, [createBaseVNode("button", {
					type: "button",
					class: "pse-note-head",
					"aria-expanded": open.value,
					title: open.value ? "Notitie inklappen" : "Notitie uitklappen",
					onClick: _cache[0] || (_cache[0] = ($event) => open.value = !open.value)
				}, [
					createBaseVNode("img", {
						class: "pse-note-logo",
						src: unref(shopware_default),
						alt: ""
					}, null, 8, _hoisted_5$27),
					_cache[5] || (_cache[5] = createBaseVNode("h3", { class: "pse-note-title" }, "Shopware notitie", -1)),
					loading.value ? (openBlock(), createElementBlock("span", _hoisted_6$24)) : !open.value && !hasNote.value ? (openBlock(), createElementBlock("span", _hoisted_7$20, "Geen notitie")) : createCommentVNode("", true),
					createBaseVNode("span", {
						class: normalizeClass(["material-icons pse-note-chevron", { "is-open": open.value }]),
						"aria-hidden": "true"
					}, "expand_more", 2)
				], 8, _hoisted_4$27), createBaseVNode("div", { class: normalizeClass(["pse-note-collapse", { "is-open": open.value }]) }, [createBaseVNode("div", _hoisted_8$18, [createBaseVNode("div", _hoisted_9$17, [__props.orderData ? withDirectives((openBlock(), createElementBlock("textarea", {
					key: 0,
					class: "pse-note-field",
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => note.value = $event),
					disabled: !ready.value,
					placeholder: ready.value ? "Nog geen notitie..." : ""
				}, null, 8, _hoisted_10$16)), [[vModelText, note.value]]) : (openBlock(), createElementBlock("div", _hoisted_11$14, [..._cache[6] || (_cache[6] = [createBaseVNode("span", { class: "pse-note-shimmer" }, null, -1), createBaseVNode("span", { class: "pse-note-shimmer pse-note-shimmer-short" }, null, -1)])])), createBaseVNode("div", _hoisted_12$13, [__props.showOpen ? (openBlock(), createElementBlock("button", {
					key: 0,
					type: "button",
					class: "pse-note-btn pse-note-btn-quiet",
					disabled: !ready.value,
					onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("open"))
				}, " Open in Shopware ", 8, _hoisted_13$13)) : createCommentVNode("", true), createBaseVNode("button", {
					type: "button",
					class: "pse-note-btn",
					disabled: !ready.value,
					onClick: _cache[3] || (_cache[3] = ($event) => _ctx.$emit("save"))
				}, " Opslaan ", 8, _hoisted_14$12)])])])], 2)])]);
			};
		}
	}), [["__scopeId", "data-v-ab3fbaa7"]]);
	var settingsVersion = ref(0);
	var slotScope = computed(() => {
		settingsVersion.value;
		return Settings.slotScope;
	});
	var canAssignLines = computed(() => slotScope.value == "line");
	document.addEventListener(SETTINGS_SAVED_EVENT, () => {
		Settings.load();
		settingsVersion.value++;
	});
	var _hoisted_1$37 = { class: "pse-rack" };
	var _hoisted_2$36 = { class: "pse-rack-letter" };
	var _hoisted_3$30 = ["title", "onClick"];
	var _hoisted_4$26 = { class: "pse-rack-bay-label" };
	var _hoisted_5$26 = {
		key: 0,
		class: "pse-rack-bay-note"
	};
	var _hoisted_6$23 = {
		key: 1,
		class: "pse-rack-bay-note"
	};
	var SlotPicker_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "SlotPicker",
		props: {
			subject: {},
			current: {},
			taken: {}
		},
		emits: ["close", "pick"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			function label(letter, bay) {
				return `${letter}${bay}`;
			}
			function occupants(slot) {
				return props.taken?.get(slot) ?? [];
			}
			return (_ctx, _cache) => {
				return openBlock(), createBlock(ModalShell_default, {
					title: `Vak kiezen — ${__props.subject}`,
					size: "lg",
					onClose: _cache[2] || (_cache[2] = ($event) => emit("close"))
				}, {
					footer: withCtx(() => [__props.current ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "pse-dialog-btn pse-dialog-btn-quiet",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("pick", __props.current))
					}, " Vak leegmaken ")) : createCommentVNode("", true), createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn pse-dialog-btn-quiet",
						onClick: _cache[1] || (_cache[1] = ($event) => emit("close"))
					}, " Annuleren ")]),
					default: withCtx(() => [_cache[3] || (_cache[3] = createBaseVNode("p", { class: "pse-rack-lead" }, " Kies het vak waar dit blijft staan. Nog een keer op het huidige vak drukken maakt het weer leeg. ", -1)), createBaseVNode("div", _hoisted_1$37, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(RACK), (column) => {
						return openBlock(), createElementBlock("div", {
							key: column.letter,
							class: "pse-rack-column"
						}, [createBaseVNode("span", _hoisted_2$36, toDisplayString(column.letter), 1), createBaseVNode("div", { class: normalizeClass(["pse-rack-bays", `is-rows-${column.rows.length}`]) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(column.rows.flat(), (bay) => {
							return openBlock(), createElementBlock("button", {
								key: bay,
								type: "button",
								class: normalizeClass(["pse-rack-bay", {
									"is-current": __props.current == label(column.letter, bay),
									"is-taken": occupants(label(column.letter, bay)).length > 0
								}]),
								title: occupants(label(column.letter, bay)).length ? `Vak ${label(column.letter, bay)} — al in gebruik voor deze order` : `Vak ${label(column.letter, bay)}`,
								onClick: ($event) => emit("pick", label(column.letter, bay))
							}, [createBaseVNode("span", _hoisted_4$26, toDisplayString(label(column.letter, bay)), 1), occupants(label(column.letter, bay)).length ? (openBlock(), createElementBlock("span", _hoisted_5$26, toDisplayString(occupants(label(column.letter, bay)).length) + " regel" + toDisplayString(occupants(label(column.letter, bay)).length > 1 ? "s" : ""), 1)) : __props.current == label(column.letter, bay) ? (openBlock(), createElementBlock("span", _hoisted_6$23, " Huidig ")) : createCommentVNode("", true)], 10, _hoisted_3$30);
						}), 128))], 2)]);
					}), 128))])]),
					_: 1
				}, 8, ["title"]);
			};
		}
	}), [["__scopeId", "data-v-76779723"]]);
	var _hoisted_1$36 = { class: "pse-slotpanel" };
	var _hoisted_2$35 = { class: "pse-slotpanel-card" };
	var _hoisted_3$29 = { class: "pse-slotpanel-title" };
	var _hoisted_4$25 = {
		key: 0,
		class: "pse-slotpanel-spinner",
		role: "status",
		"aria-label": "Vak wordt opgehaald"
	};
	var _hoisted_5$25 = ["disabled", "title"];
	var _hoisted_6$22 = {
		key: 0,
		class: "pse-slot-chip-label"
	};
	var _hoisted_7$19 = {
		key: 1,
		class: "pse-slot-chip-empty"
	};
	var _hoisted_8$17 = {
		key: 2,
		class: "pse-slot-chip-empty"
	};
	var _hoisted_9$16 = {
		key: 2,
		class: "pse-slotpanel-summary"
	};
	var _hoisted_10$15 = { class: "pse-slot-chip-label" };
	var _hoisted_11$13 = {
		key: 3,
		class: "pse-slotpanel-empty"
	};
	var _hoisted_12$12 = {
		key: 4,
		class: "pse-slotpanel-empty"
	};
	var _hoisted_13$12 = { class: "pse-slotpanel-collapse-inner" };
	var _hoisted_14$11 = { class: "pse-slotpanel-body" };
	var _hoisted_15$9 = {
		key: 0,
		class: "pse-slotpanel-block"
	};
	var _hoisted_16$8 = ["disabled", "title"];
	var _hoisted_17$7 = {
		key: 0,
		class: "pse-slot-chip-label"
	};
	var _hoisted_18$6 = {
		key: 1,
		class: "pse-slot-chip-empty"
	};
	var _hoisted_19$6 = { class: "pse-slotpanel-block" };
	var _hoisted_20$6 = {
		key: 0,
		class: "pse-slotpanel-caption"
	};
	var _hoisted_21$6 = { class: "pse-slotpanel-lines" };
	var _hoisted_22$5 = ["title"];
	var _hoisted_23$4 = [
		"disabled",
		"title",
		"onClick"
	];
	var _hoisted_24$4 = {
		key: 0,
		class: "pse-slot-chip-label"
	};
	var _hoisted_25$3 = {
		key: 1,
		class: "pse-slot-chip-empty"
	};
	var _hoisted_26$3 = {
		key: 1,
		class: "pse-slotpanel-hint"
	};
	var ReservationSlotPanel_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ReservationSlotPanel",
		props: {
			handle: {},
			products: {}
		},
		setup(__props) {
			const props = __props;
			const picking = ref();
			const orderSlot = computed(() => props.handle.slots.order);
			const showOrderSlot = computed(() => slotScope.value == "order" || props.handle.hasOrderSlot.value);
			const showLineSlots = computed(() => slotScope.value == "line" || props.handle.hasLineSlots.value);
			const usedSlots = computed(() => {
				const used = new Set();
				if (orderSlot.value) used.add(orderSlot.value);
				for (const slot of Object.values(props.handle.slots.lines)) if (slot) used.add(slot);
				return [...used].sort();
			});
			const unavailable = computed(() => !props.handle.loading.value && !props.handle.ready.value);
			function lineChipDisabled(barcode) {
				return !props.handle.ready.value || props.handle.saving.value || !props.handle.lineSlot(barcode) && !canAssignLines.value;
			}
			function onPick(slot) {
				const subject = picking.value;
				picking.value = void 0;
				if (!subject) return;
				if (subject.barcode) props.handle.setLineSlot(subject.barcode, slot);
				else props.handle.setOrderSlot(slot);
			}
			const foldable = computed(() => showLineSlots.value);
			const open = ref(false);
			watch(() => props.handle.loading.value, (loading) => {
				if (!loading) open.value = usedSlots.value.length > 0;
			}, { immediate: true });
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [(openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal" }, {
					default: withCtx(() => [picking.value ? (openBlock(), createBlock(SlotPicker_default, {
						key: 0,
						subject: picking.value.subject,
						current: picking.value.barcode ? __props.handle.lineSlot(picking.value.barcode) : orderSlot.value,
						taken: __props.handle.takenBy(picking.value.barcode),
						onPick,
						onClose: _cache[0] || (_cache[0] = ($event) => picking.value = void 0)
					}, null, 8, [
						"subject",
						"current",
						"taken"
					])) : createCommentVNode("", true)]),
					_: 1
				})])), createBaseVNode("section", _hoisted_1$36, [createBaseVNode("div", _hoisted_2$35, [(openBlock(), createBlock(resolveDynamicComponent(foldable.value ? "button" : "div"), {
					class: normalizeClass(["pse-slotpanel-head", { "is-plain": !foldable.value }]),
					type: foldable.value ? "button" : void 0,
					"aria-expanded": foldable.value ? open.value : void 0,
					title: foldable.value ? open.value ? "Vakken inklappen" : "Vakken uitklappen" : void 0,
					onClick: _cache[2] || (_cache[2] = ($event) => foldable.value && (open.value = !open.value))
				}, {
					default: withCtx(() => [
						_cache[5] || (_cache[5] = createBaseVNode("span", {
							class: "material-icons pse-slotpanel-icon",
							"aria-hidden": "true"
						}, "inventory_2", -1)),
						createBaseVNode("h4", _hoisted_3$29, toDisplayString(foldable.value ? "Vakken" : "Vak"), 1),
						__props.handle.loading.value ? (openBlock(), createElementBlock("span", _hoisted_4$25)) : !foldable.value ? (openBlock(), createElementBlock("button", {
							key: 1,
							type: "button",
							class: normalizeClass(["pse-slot-chip", { "is-empty": !orderSlot.value }]),
							disabled: !__props.handle.ready.value || __props.handle.saving.value,
							title: orderSlot.value ? `Deze order staat in vak ${orderSlot.value}` : "Kies een vak voor deze order",
							onClick: _cache[1] || (_cache[1] = ($event) => picking.value = { subject: `Reservering ${__props.handle.reservationNumber.value}` })
						}, [orderSlot.value ? (openBlock(), createElementBlock("span", _hoisted_6$22, toDisplayString(orderSlot.value), 1)) : unavailable.value ? (openBlock(), createElementBlock("span", _hoisted_7$19, "Niet beschikbaar")) : (openBlock(), createElementBlock("span", _hoisted_8$17, [..._cache[4] || (_cache[4] = [createBaseVNode("span", {
							class: "material-icons pse-slot-chip-empty-icon",
							"aria-hidden": "true"
						}, "add", -1), createTextVNode(" Vak kiezen ", -1)])]))], 10, _hoisted_5$25)) : !open.value && usedSlots.value.length ? (openBlock(), createElementBlock("span", _hoisted_9$16, [(openBlock(true), createElementBlock(Fragment, null, renderList(usedSlots.value, (used) => {
							return openBlock(), createElementBlock("span", {
								key: used,
								class: "pse-slot-chip is-static"
							}, [createBaseVNode("span", _hoisted_10$15, toDisplayString(used), 1)]);
						}), 128))])) : !open.value && unavailable.value ? (openBlock(), createElementBlock("span", _hoisted_11$13, "Niet beschikbaar")) : !open.value ? (openBlock(), createElementBlock("span", _hoisted_12$12, "Geen vak")) : createCommentVNode("", true),
						foldable.value ? (openBlock(), createElementBlock("span", {
							key: 5,
							class: normalizeClass(["material-icons pse-slotpanel-chevron", { "is-open": open.value }]),
							"aria-hidden": "true"
						}, "expand_more", 2)) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, [
					"class",
					"type",
					"aria-expanded",
					"title"
				])), foldable.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(["pse-slotpanel-collapse", { "is-open": open.value }])
				}, [createBaseVNode("div", _hoisted_13$12, [createBaseVNode("div", _hoisted_14$11, [
					showOrderSlot.value ? (openBlock(), createElementBlock("div", _hoisted_15$9, [_cache[7] || (_cache[7] = createBaseVNode("span", { class: "pse-slotpanel-caption" }, "Hele order", -1)), createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["pse-slot-chip", { "is-empty": !orderSlot.value }]),
						disabled: !__props.handle.ready.value || __props.handle.saving.value,
						title: orderSlot.value ? `Deze order staat in vak ${orderSlot.value}` : "Kies een vak voor deze order",
						onClick: _cache[3] || (_cache[3] = ($event) => picking.value = { subject: `Reservering ${__props.handle.reservationNumber.value}` })
					}, [orderSlot.value ? (openBlock(), createElementBlock("span", _hoisted_17$7, toDisplayString(orderSlot.value), 1)) : (openBlock(), createElementBlock("span", _hoisted_18$6, [..._cache[6] || (_cache[6] = [createBaseVNode("span", {
						class: "material-icons pse-slot-chip-empty-icon",
						"aria-hidden": "true"
					}, "add", -1), createTextVNode(" Vak kiezen ", -1)])]))], 10, _hoisted_16$8)])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_19$6, [showOrderSlot.value ? (openBlock(), createElementBlock("span", _hoisted_20$6, "Losse regels")) : createCommentVNode("", true), createBaseVNode("ul", _hoisted_21$6, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.products, (product) => {
						return openBlock(), createElementBlock("li", {
							key: product.barcode,
							class: "pse-slotpanel-line"
						}, [createBaseVNode("span", {
							class: "pse-slotpanel-line-name",
							title: product.description
						}, toDisplayString(product.description), 9, _hoisted_22$5), createBaseVNode("button", {
							type: "button",
							class: normalizeClass(["pse-slot-chip", { "is-empty": !__props.handle.lineSlot(product.barcode) }]),
							disabled: lineChipDisabled(product.barcode),
							title: __props.handle.lineSlot(product.barcode) ? `Staat in vak ${__props.handle.lineSlot(product.barcode)}` : unref(canAssignLines) ? "Kies een vak voor dit product" : `Deze werkplek zet één vak per order. Zet de instelling op 'een vak per productregel' om losse regels weg te zetten.`,
							onClick: ($event) => picking.value = {
								barcode: product.barcode,
								subject: product.description
							}
						}, [__props.handle.lineSlot(product.barcode) ? (openBlock(), createElementBlock("span", _hoisted_24$4, toDisplayString(__props.handle.lineSlot(product.barcode)), 1)) : (openBlock(), createElementBlock("span", _hoisted_25$3, [..._cache[8] || (_cache[8] = [createBaseVNode("span", {
							class: "material-icons pse-slot-chip-empty-icon",
							"aria-hidden": "true"
						}, "add", -1), createTextVNode(" Vak ", -1)])]))], 10, _hoisted_23$4)]);
					}), 128))])]),
					unavailable.value ? (openBlock(), createElementBlock("p", _hoisted_26$3, " Geen verbinding met RetailVista, dus het vak van deze order is niet bekend. ")) : createCommentVNode("", true)
				])])], 2)) : createCommentVNode("", true)])])], 64);
			};
		}
	}), [["__scopeId", "data-v-025f11c3"]]);
	async function writeToClipboard(value) {
		try {
			await navigator.clipboard.writeText(value);
			return true;
		} catch {
			return copyFallback(value);
		}
	}
	function copyFallback(value) {
		const field = document.createElement("textarea");
		field.value = value;
		field.style.cssText = "position:fixed;top:-1000px;opacity:0;";
		document.body.append(field);
		field.select();
		let copied = false;
		try {
			copied = document.execCommand("copy");
		} catch (error) {
			console.error("Pack&Ship Extended could not copy to the clipboard.", error);
		}
		field.remove();
		return copied;
	}
	var _hoisted_1$35 = ["title"];
	var _hoisted_2$34 = {
		class: "material-icons pse-copy-icon",
		"aria-hidden": "true"
	};
	var CopyButton_default = defineComponent({
		__name: "CopyButton",
		props: {
			value: {},
			label: {}
		},
		setup(__props) {
			const props = __props;
			const state = ref();
			let timeout;
			const icon = computed(() => state.value == void 0 ? "content_copy" : state.value ? "check" : "error_outline");
			onUnmounted(() => clearTimeout(timeout));
			async function copy() {
				if (!props.value) return;
				state.value = await writeToClipboard(props.value);
				clearTimeout(timeout);
				timeout = setTimeout(() => state.value = void 0, 1400);
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("button", {
					type: "button",
					class: normalizeClass(["pse-copy", {
						"is-copied": state.value == true,
						"is-failed": state.value == false
					}]),
					title: `${__props.label} kopiëren`,
					onClick: _cache[0] || (_cache[0] = withModifiers(($event) => copy(), ["stop"]))
				}, [createBaseVNode("span", _hoisted_2$34, toDisplayString(icon.value), 1)], 10, _hoisted_1$35);
			};
		}
	});
	var _hoisted_1$34 = { class: "pse-rescard-head" };
	var _hoisted_2$33 = { class: "pse-rescard-id" };
	var _hoisted_3$28 = { class: "pse-rescard-number" };
	var _hoisted_4$24 = { class: "pse-rescard-reference" };
	var _hoisted_5$24 = { class: "pse-rescard-facts" };
	var _hoisted_6$21 = { class: "pse-rescard-fact" };
	var _hoisted_7$18 = { class: "pse-rescard-fact" };
	var _hoisted_8$16 = { class: "pse-rescard-fact" };
	var _hoisted_9$15 = {
		key: 0,
		class: "pse-rescard-products"
	};
	var _hoisted_10$14 = { class: "pse-table" };
	var _hoisted_11$12 = { class: "pse-cell-barcode" };
	var _hoisted_12$11 = { class: "pse-cell-description" };
	var _hoisted_13$11 = { class: "pse-cell-barcode" };
	var _hoisted_14$10 = { class: "pse-copy-cell" };
	var _hoisted_15$8 = { class: "pse-table-right" };
	var _hoisted_16$7 = { class: "pse-rescard-amount" };
	var _hoisted_17$6 = {
		key: 1,
		class: "pse-rescard-aside"
	};
	var ReservationCard_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ReservationCard",
		props: {
			reservation: {},
			showProducts: { type: Boolean },
			showOpenButton: { type: Boolean },
			highlightIncomplete: { type: Boolean },
			showNote: { type: Boolean },
			noteEnabled: { type: Boolean },
			slotHandle: {}
		},
		emits: ["open", "saveNote"],
		setup(__props) {
			const props = __props;
			function hasShopwareNote() {
				return matchShopwareOrderNumber(props.reservation.saleOrderReference);
			}
			function isShort(amount) {
				return props.highlightIncomplete && !isAmountStringComplete(amount);
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("article", { class: normalizeClass(["pse-rescard", { "is-incomplete": __props.highlightIncomplete }]) }, [
					createBaseVNode("header", _hoisted_1$34, [
						createBaseVNode("div", _hoisted_2$33, [createBaseVNode("span", _hoisted_3$28, toDisplayString(__props.reservation.reservationNumber), 1), createBaseVNode("span", _hoisted_4$24, toDisplayString(__props.reservation.saleOrderReference), 1)]),
						createBaseVNode("dl", _hoisted_5$24, [
							createBaseVNode("div", _hoisted_6$21, [_cache[2] || (_cache[2] = createBaseVNode("dt", null, "Klant", -1)), createBaseVNode("dd", null, toDisplayString(__props.reservation.customer), 1)]),
							createBaseVNode("div", _hoisted_7$18, [_cache[3] || (_cache[3] = createBaseVNode("dt", null, "Status", -1)), createBaseVNode("dd", null, toDisplayString(__props.reservation.status), 1)]),
							createBaseVNode("div", _hoisted_8$16, [_cache[4] || (_cache[4] = createBaseVNode("dt", null, "Logistiek", -1)), createBaseVNode("dd", null, toDisplayString(__props.reservation.deliveryStatus), 1)])
						]),
						createVNode(Transition, null, {
							default: withCtx(() => [__props.showOpenButton ? (openBlock(), createElementBlock("button", {
								key: 0,
								type: "button",
								class: "pse-rescard-open",
								onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("open", __props.reservation.url))
							}, [..._cache[5] || (_cache[5] = [createTextVNode(" Open ", -1), createBaseVNode("span", {
								class: "material-icons pse-rescard-open-icon",
								"aria-hidden": "true"
							}, "chevron_right", -1)])])) : createCommentVNode("", true)]),
							_: 1
						})
					]),
					__props.showProducts ? (openBlock(), createElementBlock("div", _hoisted_9$15, [createBaseVNode("table", _hoisted_10$14, [_cache[6] || (_cache[6] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
						createBaseVNode("th", null, "Artikel nr"),
						createBaseVNode("th", null, "Omschrijving"),
						createBaseVNode("th", null, "Hoofd barcode"),
						createBaseVNode("th", { class: "pse-table-right" }, "Geraapt")
					])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.reservation.products, (product, index) => {
						return openBlock(), createElementBlock("tr", {
							key: index,
							class: normalizeClass({ "is-short": isShort(product.amount) })
						}, [
							createBaseVNode("td", _hoisted_11$12, toDisplayString(product.number), 1),
							createBaseVNode("td", _hoisted_12$11, toDisplayString(product.description), 1),
							createBaseVNode("td", _hoisted_13$11, [createBaseVNode("span", _hoisted_14$10, [createTextVNode(toDisplayString(product.barcode) + " ", 1), createVNode(CopyButton_default, {
								value: product.barcode,
								label: "Barcode"
							}, null, 8, ["value"])])]),
							createBaseVNode("td", _hoisted_15$8, [createBaseVNode("span", _hoisted_16$7, toDisplayString(product.amount), 1)])
						], 2);
					}), 128))])])])) : createCommentVNode("", true),
					__props.showNote && hasShopwareNote() || __props.slotHandle ? (openBlock(), createElementBlock("div", _hoisted_17$6, [__props.slotHandle ? (openBlock(), createBlock(ReservationSlotPanel_default, {
						key: 0,
						handle: __props.slotHandle,
						products: __props.reservation.products
					}, null, 8, ["handle", "products"])) : createCommentVNode("", true), __props.showNote && hasShopwareNote() ? (openBlock(), createBlock(ShopwareNote_default, {
						key: 1,
						"order-data": __props.reservation.swOrderData,
						enabled: !!__props.noteEnabled,
						onSave: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("saveNote"))
					}, null, 8, ["order-data", "enabled"])) : createCommentVNode("", true)])) : createCommentVNode("", true)
				], 2);
			};
		}
	}), [["__scopeId", "data-v-b187fc81"]]);
	var _hoisted_1$33 = { class: "pse-row-number" };
	var _hoisted_2$32 = { class: "pse-row-customer" };
	var _hoisted_3$27 = { class: "pse-row-reference" };
	var _hoisted_4$23 = { class: "pse-row-reference-text" };
	var _hoisted_5$23 = {
		key: 0,
		class: "pse-row-tag"
	};
	var _hoisted_6$20 = { key: 2 };
	var ReservationRow_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ReservationRow",
		props: {
			reservation: {},
			status: {},
			showOpen: { type: Boolean },
			pickup: { type: Boolean }
		},
		emits: ["open"],
		setup(__props) {
			const props = __props;
			const STATES = {
				[MassCompleteStatus.idle]: {
					label: "In wachtrij",
					modifier: "is-queued"
				},
				[MassCompleteStatus.started]: {
					label: "Bezig",
					modifier: "is-busy"
				},
				[MassCompleteStatus.finished]: {
					label: "Afgerond",
					modifier: "is-done"
				},
				[MassCompleteStatus.failed]: {
					label: "Mislukt",
					modifier: "is-failed"
				},
				[MassCompleteStatus.stopped]: {
					label: "Gestopt",
					modifier: "is-stopped"
				}
			};
			const state = computed(() => props.status == void 0 ? void 0 : STATES[props.status] ?? STATES[MassCompleteStatus.failed]);
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", { class: normalizeClass(["pse-row", state.value?.modifier]) }, [
					createBaseVNode("span", _hoisted_1$33, toDisplayString(__props.reservation.reservationNumber), 1),
					createBaseVNode("span", _hoisted_2$32, toDisplayString(__props.reservation.customer), 1),
					createBaseVNode("span", _hoisted_3$27, [createBaseVNode("span", _hoisted_4$23, toDisplayString(__props.reservation.saleOrderReference), 1), __props.pickup ? (openBlock(), createElementBlock("span", _hoisted_5$23, "Afhalen in de winkel")) : createCommentVNode("", true)]),
					state.value ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass(["pse-row-state", state.value.modifier])
					}, [_cache[1] || (_cache[1] = createBaseVNode("span", {
						class: "pse-row-mark",
						"aria-hidden": "true"
					}, null, -1)), createTextVNode(" " + toDisplayString(state.value.label), 1)], 2)) : __props.showOpen ? (openBlock(), createElementBlock("button", {
						key: 1,
						type: "button",
						class: "pse-row-open",
						onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("open", __props.reservation.url))
					}, [..._cache[2] || (_cache[2] = [createTextVNode(" Open ", -1), createBaseVNode("span", {
						class: "material-icons pse-row-open-icon",
						"aria-hidden": "true"
					}, "chevron_right", -1)])])) : (openBlock(), createElementBlock("span", _hoisted_6$20))
				], 2);
			};
		}
	}), [["__scopeId", "data-v-31ebb75c"]]);
	var _hoisted_1$32 = { class: "pse-mc-head" };
	var _hoisted_2$31 = { class: "pse-mc-titles" };
	var _hoisted_3$26 = {
		key: 0,
		class: "pse-mc-subtitle"
	};
	var _hoisted_4$22 = {
		key: 1,
		class: "pse-mc-subtitle"
	};
	var _hoisted_5$22 = {
		key: 2,
		class: "pse-mc-subtitle"
	};
	var _hoisted_6$19 = {
		key: 3,
		class: "pse-mc-subtitle"
	};
	var _hoisted_7$17 = {
		key: 4,
		class: "pse-mc-subtitle"
	};
	var _hoisted_8$15 = {
		key: 5,
		class: "pse-mc-subtitle"
	};
	var _hoisted_9$14 = {
		key: 6,
		class: "pse-mc-subtitle"
	};
	var _hoisted_10$13 = {
		key: 7,
		class: "pse-mc-subtitle"
	};
	var _hoisted_11$11 = {
		key: 0,
		class: "pse-mc-controls"
	};
	var _hoisted_12$10 = { class: "pse-mc-stepper" };
	var _hoisted_13$10 = ["disabled"];
	var _hoisted_14$9 = ["value"];
	var _hoisted_15$7 = ["disabled"];
	var _hoisted_16$6 = ["disabled"];
	var _hoisted_17$5 = {
		key: 1,
		class: "pse-mc-tally"
	};
	var _hoisted_18$5 = { class: "pse-mc-tally-count" };
	var _hoisted_19$5 = { class: "pse-mc-tally-of" };
	var _hoisted_20$5 = { class: "pse-mc-tally-label" };
	var _hoisted_21$5 = {
		key: 0,
		class: "pse-mc-progress"
	};
	var MassCompletePanel_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "MassCompletePanel",
		props: {
			total: {},
			max: {},
			amount: {},
			started: { type: Boolean },
			finished: {},
			failed: {},
			stopped: { type: Boolean },
			ready: { type: Boolean },
			pickups: {},
			unknown: {}
		},
		emits: ["update:amount", "start"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const settled = computed(() => props.finished + props.failed);
			const done = computed(() => props.started && (props.stopped || settled.value >= props.amount));
			const tooFew = computed(() => props.ready && props.total < 2);
			const canStart = computed(() => props.ready && !tooFew.value);
			const excluded = computed(() => props.pickups + props.unknown);
			const excludedLabel = computed(() => [props.pickups > 0 ? `${props.pickups}× afhalen in de winkel` : "", props.unknown > 0 ? `${props.unknown}× transport onbekend` : ""].filter(Boolean).join(", "));
			const progress = computed(() => props.started && props.amount > 0 ? Math.round(settled.value / props.amount * 100) : 0);
			function step(by) {
				emit("update:amount", props.amount + by);
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("section", { class: normalizeClass(["pse-mc", {
					"is-running": __props.started && !done.value,
					"is-done": done.value,
					"is-stopped": __props.stopped
				}]) }, [createBaseVNode("div", _hoisted_1$32, [
					_cache[6] || (_cache[6] = createBaseVNode("span", {
						class: "pse-mc-icon",
						"aria-hidden": "true"
					}, [createBaseVNode("svg", {
						viewBox: "0 0 24 24",
						width: "19",
						height: "19",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, [createBaseVNode("path", { d: "M4 7h16M4 12h16M4 17h9" }), createBaseVNode("path", { d: "M15.5 18.5l2 2 4-4.5" })])], -1)),
					createBaseVNode("div", _hoisted_2$31, [_cache[5] || (_cache[5] = createBaseVNode("h3", { class: "pse-mc-title" }, "Massa voltooien", -1)), !__props.started && !__props.ready ? (openBlock(), createElementBlock("p", _hoisted_3$26, " Transport wordt gecontroleerd... ")) : !__props.started && tooFew.value ? (openBlock(), createElementBlock("p", _hoisted_4$22, " Overgeslagen: " + toDisplayString(excludedLabel.value) + ". Er blijft niets over om massaal af te ronden. ", 1)) : !__props.started && excluded.value > 0 ? (openBlock(), createElementBlock("p", _hoisted_5$22, " Opent " + toDisplayString(__props.amount) + " van de " + toDisplayString(__props.total) + " reserveringen in de achtergrond en rondt ze af. Overgeslagen: " + toDisplayString(excludedLabel.value) + ". ", 1)) : !__props.started ? (openBlock(), createElementBlock("p", _hoisted_6$19, " Opent " + toDisplayString(__props.amount) + " van de " + toDisplayString(__props.total) + " reserveringen in de achtergrond en rondt ze af. ", 1)) : !done.value ? (openBlock(), createElementBlock("p", _hoisted_7$17, toDisplayString(settled.value) + " van " + toDisplayString(__props.amount) + " afgerond — laat dit scherm openstaan. ", 1)) : __props.stopped ? (openBlock(), createElementBlock("p", _hoisted_8$15, " Gestopt na een mislukte reservering. " + toDisplayString(__props.finished) + " afgerond, de rest is niet geprobeerd — het tabblad met de fout staat nog open. ", 1)) : __props.failed > 0 ? (openBlock(), createElementBlock("p", _hoisted_9$14, toDisplayString(__props.finished) + " afgerond, " + toDisplayString(__props.failed) + " mislukt. Mislukte reserveringen staan hieronder. ", 1)) : (openBlock(), createElementBlock("p", _hoisted_10$13, " Alle " + toDisplayString(__props.finished) + " reserveringen zijn afgerond. ", 1))]),
					!__props.started && !tooFew.value ? (openBlock(), createElementBlock("div", _hoisted_11$11, [createBaseVNode("div", _hoisted_12$10, [
						createBaseVNode("button", {
							type: "button",
							class: "pse-mc-step",
							"aria-label": "Eén minder",
							disabled: !canStart.value || __props.amount <= 2,
							onClick: _cache[0] || (_cache[0] = ($event) => step(-1))
						}, "−", 8, _hoisted_13$10),
						createBaseVNode("input", {
							type: "number",
							class: "pse-mc-amount",
							value: __props.amount,
							inputmode: "numeric",
							"aria-label": "Aantal reserveringen",
							onInput: _cache[1] || (_cache[1] = ($event) => emit("update:amount", Number($event.target.value))),
							onFocusout: _cache[2] || (_cache[2] = ($event) => emit("update:amount", __props.amount))
						}, null, 40, _hoisted_14$9),
						createBaseVNode("button", {
							type: "button",
							class: "pse-mc-step",
							"aria-label": "Eén meer",
							disabled: !canStart.value || __props.amount >= Math.min(__props.max, __props.total),
							onClick: _cache[3] || (_cache[3] = ($event) => step(1))
						}, "+", 8, _hoisted_15$7)
					]), createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn pse-mc-start",
						disabled: !canStart.value,
						onClick: _cache[4] || (_cache[4] = ($event) => emit("start"))
					}, " Start voltooien ", 8, _hoisted_16$6)])) : __props.started ? (openBlock(), createElementBlock("div", _hoisted_17$5, [createBaseVNode("span", _hoisted_18$5, [createTextVNode(toDisplayString(settled.value), 1), createBaseVNode("span", _hoisted_19$5, "/" + toDisplayString(__props.amount), 1)]), createBaseVNode("span", _hoisted_20$5, toDisplayString(__props.stopped ? "gestopt" : done.value ? "klaar" : "afgerond"), 1)])) : createCommentVNode("", true)
				]), __props.started ? (openBlock(), createElementBlock("div", _hoisted_21$5, [createBaseVNode("div", {
					class: "pse-mc-progress-fill",
					style: normalizeStyle({ width: `${progress.value}%` })
				}, null, 4)])) : createCommentVNode("", true)], 2);
			};
		}
	}), [["__scopeId", "data-v-61d631cb"]]);
	var _hoisted_1$31 = { class: "pse-found" };
	var _hoisted_2$30 = { class: "pse-found-image" };
	var _hoisted_3$25 = ["src"];
	var _hoisted_4$21 = { class: "pse-found-text" };
	var _hoisted_5$21 = { class: "pse-found-name" };
	var _hoisted_6$18 = { class: "pse-found-barcode pse-copy-cell" };
	var _hoisted_7$16 = { class: "pse-found-count" };
	var _hoisted_8$14 = { class: "pse-found-count-number" };
	var _hoisted_9$13 = {
		key: 0,
		class: "pse-countdown"
	};
	var _hoisted_10$12 = {
		key: 0,
		class: "pse-group"
	};
	var _hoisted_11$10 = { class: "pse-group-head" };
	var _hoisted_12$9 = { class: "pse-group-title" };
	var _hoisted_13$9 = { class: "pse-group-count" };
	var _hoisted_14$8 = { class: "pse-rows" };
	var _hoisted_15$6 = {
		key: 1,
		class: "pse-group"
	};
	var _hoisted_16$5 = { class: "pse-group-head" };
	var _hoisted_17$4 = { class: "pse-group-title" };
	var _hoisted_18$4 = { class: "pse-group-count" };
	var _hoisted_19$4 = {
		key: 2,
		class: "pse-group"
	};
	var _hoisted_20$4 = { class: "pse-group-head" };
	var _hoisted_21$4 = { class: "pse-group-title" };
	var _hoisted_22$4 = { class: "pse-group-count" };
	var massCompleteMax = 50;
	var massCompleteThreshold = 2;
	var ReservationSelectionModal_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ReservationSelectionModal",
		props: { modalData: {} },
		emits: ["open", "close"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			const props = __props;
			const swToken = ref();
			const swCommentBoxesEnabled = ref(false);
			const countdown = ref(2);
			let saveTimeoutId;
			const massCompleteShowDialog = ref(false);
			const massCompleteStarted = ref(false);
			const massCompleteAmount = ref(100);
			const massCompleteStatus = ref();
			const pickupNumbers = ref(new Set());
			const unknownTransportNumbers = ref(new Set());
			const transportsKnown = ref(false);
			const massCompleteCandidates = computed(() => props.modalData.singleLineReservations.filter((reservation) => !isExcluded(reservation.reservationNumber)));
			const isPickup = (reservationNumber) => pickupNumbers.value.has(reservationNumber);
			const isExcluded = (reservationNumber) => isPickup(reservationNumber) || unknownTransportNumbers.value.has(reservationNumber);
			const slotReservations = props.modalData.validReservations.concat(props.modalData.invalidReservations);
			const slotHandles = new Map(slotReservations.map((reservation) => [reservation.reservationNumber, createSlotHandle()]));
			function slotsFor(reservationNumber) {
				return slotHandles.get(reservationNumber);
			}
			const massCompleteStopped = ref(false);
			initMassComplete();
			onMounted(() => {
				loadSlots();
				loadTransports();
				shopwareInitialize().then((token) => {
					swToken.value = token;
					retrieveCommentData();
					autoSelectReservationCountdown();
				});
			});
			function onSaveButtonClick(orderData, orderNumber) {
				if (swToken.value) saveOrderComment(swToken.value, orderData, orderNumber);
				swCommentBoxesEnabled.value = false;
				if (saveTimeoutId) clearTimeout(saveTimeoutId);
				saveTimeoutId = setTimeout(() => {
					swCommentBoxesEnabled.value = true;
				}, 250);
			}
			function identify(reservation) {
				if (reservation.url) return fetchReservationId(reservation.url);
				return findReservationId(String(reservation.reservationNumber)).catch((error) => {
					if (error instanceof ErpSignedOutError) throw error;
					console.error("Pack&Ship Extended could not find reservation " + reservation.reservationNumber + " in RetailVista.", error);
					return "";
				});
			}
			function loadSlots() {
				const reservations = slotReservations;
				if (reservations.length == 0) return;
				Promise.all(reservations.map(identify)).then(async (ids) => {
					const notes = await readReservationNotes(ids.filter(Boolean));
					reservations.forEach((reservation, index) => {
						slotHandles.get(reservation.reservationNumber)?.adopt(ids[index], String(reservation.reservationNumber), notes.get(ids[index]));
					});
				}).catch((error) => {
					if (error instanceof ErpSignedOutError) erpStore.reportSignedOut();
					console.error("Pack&Ship Extended could not read the rack bays of the listed reservations.", error);
					reservations.forEach((reservation) => {
						slotHandles.get(reservation.reservationNumber)?.adopt("", String(reservation.reservationNumber), void 0);
					});
				});
			}
			function retrieveCommentData() {
				const reservationsToFetch = props.modalData.invalidReservations.concat(props.modalData.validReservations);
				Promise.all(reservationsToFetch.map((reservation) => shopwareGetOrderData(swToken.value, reservation.saleOrderReference))).then((responses) => {
					responses.forEach((response, index) => {
						reservationsToFetch[index].swOrderData = response.data[0];
					});
				}).then(() => {
					swCommentBoxesEnabled.value = true;
				});
			}
			function autoSelectReservationCountdown() {
				if (!canAutoProceed()) return;
				let countdownInterval = setInterval(() => {
					countdown.value--;
					if (countdown.value <= 0) {
						clearInterval(countdownInterval);
						autoSelectReservation();
					}
				}, 1e3);
			}
			function autoSelectReservation() {
				if (props.modalData.singleLineReservations.length > 0) {
					emit("open", props.modalData.singleLineReservations[0].url);
					return;
				}
				if (props.modalData.validReservations.length > 0) {
					emit("open", props.modalData.validReservations[0].url);
					return;
				}
			}
			function canAutoProceed() {
				if (!Settings.autoMasterSwitch) return false;
				if (props.modalData.singleLineReservations.length <= 0 && props.modalData.validReservations.length <= 0) return false;
				if (massCompleteShowDialog.value == true) return false;
				return true;
			}
			function initMassComplete() {
				if (props.modalData.singleLineReservations && props.modalData.singleLineReservations.length >= massCompleteThreshold) {
					setMassCompleteAmount(props.modalData.singleLineReservations.length);
					massCompleteShowDialog.value = true;
				}
			}
			async function loadTransports() {
				const reservations = props.modalData.singleLineReservations;
				const transports = await Promise.all(reservations.map((reservation) => reservation.url ? fetchReservationTransport(reservation.url) : Promise.resolve("")));
				const pickups = new Set();
				const unknown = new Set();
				reservations.forEach((reservation, index) => {
					if (!transports[index]) unknown.add(reservation.reservationNumber);
					else if (isStorePickup(transports[index])) pickups.add(reservation.reservationNumber);
				});
				pickupNumbers.value = pickups;
				unknownTransportNumbers.value = unknown;
				transportsKnown.value = true;
				setMassCompleteAmount(massCompleteAmount.value);
			}
			function setMassCompleteAmount(value) {
				const totalReservations = massCompleteCandidates.value.length;
				massCompleteAmount.value = Math.min(Math.min(Math.max(2, value), massCompleteMax), totalReservations);
			}
			async function startMassComplete() {
				if (!transportsKnown.value) return;
				setMassCompleteAmount(massCompleteAmount.value);
				massCompleteStarted.value = true;
				let startedReservations = [];
				for (let i = 0; i < massCompleteAmount.value; i++) {
					const reservation = massCompleteCandidates.value[i];
					let tab = await _GM.openInTab(reservation.url, { active: false });
					const entry = {
						reservationNumber: String(reservation.reservationNumber),
						status: MassCompleteStatus.idle,
						close: tab.close
					};
					startedReservations.push(entry);
					monitorMassCompleteEntry(entry);
				}
				initMassCompleteStatus(startedReservations);
				massCompleteStatus.value = startedReservations;
			}
			function monitorMassCompleteEntry(entry) {
				_GM_addValueChangeListener(`PSE_MCEntry_${entry.reservationNumber}`, (_key, _oldValue, newValue, _remote) => {
					if (massCompleteStatus.value) {
						const entryIndex = massCompleteStatus.value.findIndex((statusEnt) => statusEnt.reservationNumber == entry.reservationNumber);
						if (entryIndex != -1) massCompleteStatus.value[entryIndex].status = newValue;
						if (newValue == MassCompleteStatus.finished) entry.close?.();
						if (newValue == MassCompleteStatus.failed) stopMassComplete(entry);
					}
				});
			}
			function stopMassComplete(failed) {
				if (massCompleteStopped.value) return;
				massCompleteStopped.value = true;
				for (const entry of massCompleteStatus.value ?? []) {
					if (entry.reservationNumber == failed.reservationNumber) continue;
					if (entry.status == MassCompleteStatus.finished || entry.status == MassCompleteStatus.failed) continue;
					entry.close?.();
					entry.status = MassCompleteStatus.stopped;
				}
			}
			function statusFor(reservationNumber) {
				return massCompleteStatus.value?.find((entry) => entry.reservationNumber == String(reservationNumber))?.status;
			}
			const massCompleteFinished = computed(() => countStatus(MassCompleteStatus.finished));
			const massCompleteFailed = computed(() => countStatus(MassCompleteStatus.failed));
			function countStatus(status) {
				return massCompleteStatus.value?.filter((entry) => entry.status == status).length ?? 0;
			}
			return (_ctx, _cache) => {
				return openBlock(), createBlock(ModalShell_default, {
					title: `${__props.modalData.searchProductAmount} reserveringen met dit product`,
					size: "xl",
					dismissable: false,
					onClose: _cache[4] || (_cache[4] = ($event) => emit("close"))
				}, {
					footer: withCtx(() => [createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn pse-dialog-btn-quiet",
						onClick: _cache[3] || (_cache[3] = ($event) => emit("close"))
					}, " Sluiten ")]),
					default: withCtx(() => [
						createBaseVNode("section", _hoisted_1$31, [
							createBaseVNode("div", _hoisted_2$30, [__props.modalData.searchProductImageUrl ? (openBlock(), createElementBlock("img", {
								key: 0,
								src: __props.modalData.searchProductImageUrl,
								alt: "",
								loading: "lazy"
							}, null, 8, _hoisted_3$25)) : createCommentVNode("", true)]),
							createBaseVNode("div", _hoisted_4$21, [createBaseVNode("h3", _hoisted_5$21, toDisplayString(__props.modalData.searchProductName), 1), createBaseVNode("p", _hoisted_6$18, [createTextVNode(toDisplayString(__props.modalData.searchProductBarcode) + " ", 1), createVNode(CopyButton_default, {
								value: __props.modalData.searchProductBarcode,
								label: "Barcode"
							}, null, 8, ["value"])])]),
							createBaseVNode("div", _hoisted_7$16, [createBaseVNode("span", _hoisted_8$14, toDisplayString(__props.modalData.searchProductAmount), 1), _cache[5] || (_cache[5] = createBaseVNode("span", { class: "pse-found-count-label" }, "reserveringen", -1))])
						]),
						createVNode(Transition, null, {
							default: withCtx(() => [canAutoProceed() ? (openBlock(), createElementBlock("p", _hoisted_9$13, [_cache[6] || (_cache[6] = createBaseVNode("span", {
								class: "pse-countdown-mark",
								"aria-hidden": "true"
							}, null, -1)), createTextVNode(" Gaat automatisch verder over " + toDisplayString(countdown.value) + " seconden... ", 1)])) : createCommentVNode("", true)]),
							_: 1
						}),
						__props.modalData.singleLineReservations.length > 0 ? (openBlock(), createElementBlock("section", _hoisted_10$12, [
							createBaseVNode("header", _hoisted_11$10, [createBaseVNode("h3", _hoisted_12$9, [_cache[7] || (_cache[7] = createTextVNode(" Singleline ", -1)), createBaseVNode("span", _hoisted_13$9, toDisplayString(__props.modalData.singleLineReservations.length), 1)]), _cache[8] || (_cache[8] = createBaseVNode("p", { class: "pse-group-note" }, "Deze reserveringen bevatten 1 stuk van het product.", -1))]),
							massCompleteShowDialog.value ? (openBlock(), createBlock(MassCompletePanel_default, {
								key: 0,
								total: massCompleteCandidates.value.length,
								max: massCompleteMax,
								amount: massCompleteAmount.value,
								started: massCompleteStarted.value,
								finished: massCompleteFinished.value,
								failed: massCompleteFailed.value,
								stopped: massCompleteStopped.value,
								ready: transportsKnown.value,
								pickups: pickupNumbers.value.size,
								unknown: unknownTransportNumbers.value.size,
								"onUpdate:amount": setMassCompleteAmount,
								onStart: _cache[0] || (_cache[0] = ($event) => startMassComplete())
							}, null, 8, [
								"total",
								"amount",
								"started",
								"finished",
								"failed",
								"stopped",
								"ready",
								"pickups",
								"unknown"
							])) : createCommentVNode("", true),
							createBaseVNode("div", _hoisted_14$8, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.modalData.singleLineReservations, (reservation) => {
								return openBlock(), createBlock(ReservationRow_default, {
									key: reservation.reservationNumber,
									reservation,
									status: statusFor(reservation.reservationNumber),
									pickup: isPickup(reservation.reservationNumber),
									"show-open": !massCompleteStarted.value,
									onOpen: _cache[1] || (_cache[1] = (url) => emit("open", url))
								}, null, 8, [
									"reservation",
									"status",
									"pickup",
									"show-open"
								]);
							}), 128))])
						])) : createCommentVNode("", true),
						__props.modalData.validReservations.length > 0 ? (openBlock(), createElementBlock("section", _hoisted_15$6, [createBaseVNode("header", _hoisted_16$5, [createBaseVNode("h3", _hoisted_17$4, [_cache[9] || (_cache[9] = createTextVNode(" Reserveringen ", -1)), createBaseVNode("span", _hoisted_18$4, toDisplayString(__props.modalData.validReservations.length), 1)]), _cache[10] || (_cache[10] = createBaseVNode("p", { class: "pse-group-note" }, "Klaar om verwerkt te worden.", -1))]), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.modalData.validReservations, (reservation) => {
							return openBlock(), createBlock(ReservationCard_default, {
								key: reservation.reservationNumber,
								reservation,
								"show-products": "",
								"show-open-button": !massCompleteStarted.value,
								"show-note": "",
								"note-enabled": swCommentBoxesEnabled.value,
								"slot-handle": slotsFor(reservation.reservationNumber),
								onOpen: _cache[2] || (_cache[2] = (url) => emit("open", url)),
								onSaveNote: ($event) => onSaveButtonClick(reservation.swOrderData, reservation.saleOrderReference)
							}, null, 8, [
								"reservation",
								"show-open-button",
								"note-enabled",
								"slot-handle",
								"onSaveNote"
							]);
						}), 128))])) : createCommentVNode("", true),
						__props.modalData.invalidReservations.length > 0 ? (openBlock(), createElementBlock("section", _hoisted_19$4, [createBaseVNode("header", _hoisted_20$4, [createBaseVNode("h3", _hoisted_21$4, [_cache[11] || (_cache[11] = createTextVNode(" Nog niet volledig geraapt ", -1)), createBaseVNode("span", _hoisted_22$4, toDisplayString(__props.modalData.invalidReservations.length), 1)]), _cache[12] || (_cache[12] = createBaseVNode("p", { class: "pse-group-note" }, " Deze reserveringen bevatten het product, maar hebben niet de juiste logistieke status of zijn nog niet volledig geraapt. Ze kunnen hier niet geopend worden. ", -1))]), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.modalData.invalidReservations, (reservation) => {
							return openBlock(), createBlock(ReservationCard_default, {
								key: reservation.reservationNumber,
								reservation,
								"show-products": "",
								"highlight-incomplete": "",
								"show-note": "",
								"note-enabled": swCommentBoxesEnabled.value,
								"slot-handle": slotsFor(reservation.reservationNumber),
								onSaveNote: ($event) => onSaveButtonClick(reservation.swOrderData, reservation.saleOrderReference)
							}, null, 8, [
								"reservation",
								"note-enabled",
								"slot-handle",
								"onSaveNote"
							]);
						}), 128))])) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["title"]);
			};
		}
	}), [["__scopeId", "data-v-120793a6"]]);
	var _hoisted_1$30 = { class: "pse-panel" };
	var _hoisted_2$29 = { class: "pse-panel-head" };
	var _hoisted_3$24 = {
		class: "pse-panel-icon",
		"aria-hidden": "true"
	};
	var _hoisted_4$20 = { class: "pse-panel-text" };
	var _hoisted_5$20 = { class: "pse-panel-title" };
	var _hoisted_6$17 = { class: "pse-panel-subtitle" };
	var SearchPanel_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "SearchPanel",
		props: {
			title: {},
			subtitle: {}
		},
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("section", _hoisted_1$30, [createBaseVNode("header", _hoisted_2$29, [createBaseVNode("span", _hoisted_3$24, [renderSlot(_ctx.$slots, "icon", {}, void 0, true)]), createBaseVNode("span", _hoisted_4$20, [createBaseVNode("h2", _hoisted_5$20, toDisplayString(__props.title), 1), createBaseVNode("p", _hoisted_6$17, toDisplayString(__props.subtitle), 1)])]), renderSlot(_ctx.$slots, "default", {}, void 0, true)]);
			};
		}
	}), [["__scopeId", "data-v-2ad9890a"]]);
	var _hoisted_1$29 = { class: "pse-field" };
	var _hoisted_2$28 = { class: "pse-field-label" };
	var _hoisted_3$23 = ["placeholder"];
	var SearchField_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "SearchField",
		props: mergeModels({
			label: {},
			placeholder: {},
			adopt: {}
		}, {
			"modelValue": {},
			"modelModifiers": {}
		}),
		emits: ["update:modelValue"],
		setup(__props) {
			const props = __props;
			const model = useModel(__props, "modelValue");
			const shell = useTemplateRef("shell");
			onMounted(() => {
				if (!props.adopt) return;
				adoptElement(shell.value, document.querySelector(props.adopt), "pse-input");
			});
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("label", _hoisted_1$29, [createBaseVNode("span", _hoisted_2$28, toDisplayString(__props.label), 1), createBaseVNode("span", {
					class: "pse-field-shell",
					ref_key: "shell",
					ref: shell
				}, [!__props.adopt ? withDirectives((openBlock(), createElementBlock("input", {
					key: 0,
					class: "pse-input",
					type: "text",
					autocomplete: "off",
					placeholder: __props.placeholder,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event)
				}, null, 8, _hoisted_3$23)), [[vModelText, model.value]]) : createCommentVNode("", true)], 512)]);
			};
		}
	}), [["__scopeId", "data-v-e35ea7a8"]]);
	var _hoisted_1$28 = { class: "pse-notice-text" };
	var _hoisted_2$27 = { class: "pse-notice-title" };
	var _hoisted_3$22 = {
		key: 0,
		class: "pse-notice-detail"
	};
	var SearchNotice_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "SearchNotice",
		props: {
			title: {},
			detail: {},
			tone: {}
		},
		emits: ["dismiss"],
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					class: normalizeClass(["pse-notice", `is-${__props.tone}`]),
					role: "status"
				}, [
					_cache[2] || (_cache[2] = createStaticVNode("<span class=\"pse-notice-icon\" aria-hidden=\"true\" data-v-0438713d><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" data-v-0438713d><circle cx=\"12\" cy=\"12\" r=\"8.5\" data-v-0438713d></circle><path d=\"M12 8v5\" data-v-0438713d></path><path d=\"M12 16.2v.1\" data-v-0438713d></path></svg></span>", 1)),
					createBaseVNode("span", _hoisted_1$28, [createBaseVNode("span", _hoisted_2$27, toDisplayString(__props.title), 1), __props.detail ? (openBlock(), createElementBlock("span", _hoisted_3$22, toDisplayString(__props.detail), 1)) : createCommentVNode("", true)]),
					createBaseVNode("button", {
						type: "button",
						class: "pse-notice-close",
						"aria-label": "Melding sluiten",
						onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("dismiss"))
					}, [..._cache[1] || (_cache[1] = [createBaseVNode("svg", {
						viewBox: "0 0 24 24",
						width: "16",
						height: "16",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2.2",
						"stroke-linecap": "round"
					}, [createBaseVNode("path", { d: "M6 6l12 12M18 6L6 18" })], -1)])])
				], 2);
			};
		}
	}), [["__scopeId", "data-v-0438713d"]]);
	var _hoisted_1$27 = ["disabled"];
	var _hoisted_2$26 = {
		class: "pse-resume-icon",
		"aria-hidden": "true"
	};
	var _hoisted_3$21 = { class: "pse-resume-text" };
	var _hoisted_4$19 = { class: "pse-resume-label" };
	var _hoisted_5$19 = { class: "pse-resume-number" };
	var ResumeButton_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ResumeButton",
		props: {
			label: {},
			reservationNumber: {},
			disabled: { type: Boolean }
		},
		emits: ["click"],
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("button", {
					type: "button",
					class: "pse-resume",
					disabled: __props.disabled,
					onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("click"))
				}, [
					createBaseVNode("span", _hoisted_2$26, [renderSlot(_ctx.$slots, "icon", {}, void 0, true)]),
					createBaseVNode("span", _hoisted_3$21, [createBaseVNode("span", _hoisted_4$19, toDisplayString(__props.label), 1), createBaseVNode("span", _hoisted_5$19, toDisplayString(__props.reservationNumber || "Nog geen"), 1)]),
					_cache[1] || (_cache[1] = createBaseVNode("svg", {
						class: "pse-resume-chevron",
						viewBox: "0 0 24 24",
						width: "18",
						height: "18",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2",
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"aria-hidden": "true"
					}, [createBaseVNode("path", { d: "M9 6l6 6-6 6" })], -1))
				], 8, _hoisted_1$27);
			};
		}
	}), [["__scopeId", "data-v-ead5c402"]]);
	var printerCache = new Map();
	async function parcelPrinterFor(environmentId) {
		const known = printerCache.get(environmentId);
		if (known != void 0) return known;
		const description = await erpTask(async (page) => {
			await page.open(`${ERP_PAGE_PATH}?pageId=${ERP_ENVIRONMENT_PAGE_ID}&itemId=${environmentId}`);
			const field = page.find(ERP_ENVIRONMENT_PARCEL_PRINTER_SELECTOR);
			if (!field) throw new Error(`The ERP did not show environment ${environmentId}'s record (served "${page.document.title.trim()}").`);
			return field.value.trim();
		});
		debug("Parcel service printer for this environment", {
			environmentId,
			description
		});
		if (description) printerCache.set(environmentId, description);
		return description;
	}
	async function printParcelLabel(reservationId, parcelId, environmentId) {
		const wanted = await parcelPrinterFor(environmentId);
		if (!wanted) throw new Error("This workplace has no parcel service printer configured in RetailVista.");
		return erpTask(async (page) => {
			await page.open(`${ERP_PAGE_PATH}?pageId=708&itemId=${reservationId}`);
			selectByValue(page, ERP_LABEL_PARCEL_SELECTOR, parcelId, "parcel");
			selectByText(page, ERP_LABEL_PRINTER_SELECTOR, wanted, "printer");
			const printButton = page.find(ERP_LABEL_PRINT_SELECTOR);
			if (!printButton) throw new Error("The ERP label dialog has no print control.");
			await page.press(printButton.id, "print");
			debug("Reprinted a parcel label.", {
				reservationId,
				parcelId,
				printer: wanted
			});
			return { printer: wanted };
		});
	}
	function selectByValue(page, selector, value, what) {
		const list = requireList(page, selector, what);
		const option = Array.from(list.options).find((candidate) => candidate.value == value);
		if (!option) throw new Error(`The ERP label dialog does not list ${what} ${value}.`);
		apply(list, option.index);
	}
	function selectByText(page, selector, text, what) {
		const list = requireList(page, selector, what);
		const option = Array.from(list.options).find((candidate) => candidate.text.trim() == text);
		if (!option) throw new Error(`The ERP label dialog does not list the ${what} "${text}".`);
		apply(list, option.index);
	}
	function requireList(page, selector, what) {
		const list = page.find(selector);
		if (!list) throw new Error(`The ERP label dialog has no ${what} list.`);
		return list;
	}
	function apply(list, index) {
		list.selectedIndex = index;
		list.dispatchEvent(new Event("change", { bubbles: true }));
	}
	async function reprintParcel(reservationId, parcel) {
		if (Settings.environmentId <= 0) {
			toast.error("Stel eerst de omgeving van deze werkplek in bij Instellingen.");
			return false;
		}
		const work = printParcelLabel(reservationId, parcel.id, Settings.environmentId);
		toast.promise(work, {
			pending: `Etiket ${parcel.barcode} wordt opnieuw geprint...`,
			success: ({ printer }) => `Etiket ${parcel.barcode} geprint op ${printer}.`,
			error: `Etiket ${parcel.barcode} kon niet opnieuw geprint worden.`
		});
		try {
			await work;
			return true;
		} catch (error) {
			if (error instanceof ErpSignedOutError) erpStore.reportSignedOut();
			console.error("Pack&Ship Extended could not reprint the parcel label.", error);
			playSound("error");
			return false;
		}
	}
	var _hoisted_1$26 = { class: "pse-picker-intro" };
	var _hoisted_2$25 = { class: "pse-picker-list" };
	var _hoisted_3$20 = [
		"disabled",
		"title",
		"onClick"
	];
	var _hoisted_4$18 = { class: "pse-picker-what" };
	var _hoisted_5$18 = { class: "pse-picker-barcode" };
	var _hoisted_6$16 = { class: "pse-picker-carrier" };
	var _hoisted_7$15 = {
		key: 0,
		class: "pse-picker-spinner",
		"aria-hidden": "true"
	};
	var _hoisted_8$13 = {
		key: 1,
		class: "material-icons pse-picker-icon",
		"aria-hidden": "true"
	};
	var ParcelPicker_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ParcelPicker",
		props: {
			reservationNumber: {},
			reservationId: {},
			parcels: {}
		},
		emits: ["close"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const printing = ref("");
			async function pick(parcel) {
				if (printing.value) return;
				printing.value = parcel.id;
				const printed = await reprintParcel(props.reservationId, parcel);
				printing.value = "";
				if (printed) emit("close");
			}
			return (_ctx, _cache) => {
				return openBlock(), createBlock(ModalShell_default, {
					title: `Etiket van reservering ${__props.reservationNumber}`,
					size: "sm",
					elevated: "",
					onClose: _cache[0] || (_cache[0] = ($event) => emit("close"))
				}, {
					default: withCtx(() => [createBaseVNode("p", _hoisted_1$26, " Deze reservering heeft " + toDisplayString(__props.parcels.length) + " etiketten. Kies welk etiket opnieuw geprint moet worden. ", 1), createBaseVNode("ul", _hoisted_2$25, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.parcels, (parcel) => {
						return openBlock(), createElementBlock("li", { key: parcel.id }, [createBaseVNode("button", {
							type: "button",
							class: "pse-picker-row",
							disabled: Boolean(printing.value),
							title: `Print het etiket van pakket ${parcel.barcode} opnieuw`,
							onClick: ($event) => pick(parcel)
						}, [createBaseVNode("span", _hoisted_4$18, [createBaseVNode("span", _hoisted_5$18, toDisplayString(parcel.barcode), 1), createBaseVNode("span", _hoisted_6$16, toDisplayString([parcel.number, parcel.carrier || parcel.service].filter(Boolean).join(" - ")), 1)]), printing.value == parcel.id ? (openBlock(), createElementBlock("span", _hoisted_7$15)) : (openBlock(), createElementBlock("span", _hoisted_8$13, "print"))], 8, _hoisted_3$20)]);
					}), 128))])]),
					_: 1
				}, 8, ["title"]);
			};
		}
	}), [["__scopeId", "data-v-585a06fb"]]);
	var _hoisted_1$25 = { class: "pse-history" };
	var _hoisted_2$24 = { class: "pse-history-head" };
	var _hoisted_3$19 = { class: "pse-history-text" };
	var _hoisted_4$17 = { class: "pse-history-subtitle" };
	var _hoisted_5$17 = { class: "pse-history-list" };
	var _hoisted_6$15 = ["title", "onClick"];
	var _hoisted_7$14 = { class: "pse-history-body" };
	var _hoisted_8$12 = { class: "pse-history-number" };
	var _hoisted_9$12 = {
		key: 0,
		class: "pse-history-customer"
	};
	var _hoisted_10$11 = { class: "pse-history-meta" };
	var _hoisted_11$9 = {
		key: 0,
		class: "pse-history-badge"
	};
	var _hoisted_12$8 = { key: 1 };
	var _hoisted_13$8 = [
		"disabled",
		"title",
		"onClick"
	];
	var _hoisted_14$7 = {
		key: 0,
		class: "pse-history-spinner",
		"aria-hidden": "true"
	};
	var _hoisted_15$5 = {
		key: 1,
		class: "material-icons pse-history-print-icon",
		"aria-hidden": "true"
	};
	var CompletedHistoryPanel_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "CompletedHistoryPanel",
		props: { entries: {} },
		emits: ["open", "clear"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const printing = ref("");
			const choice = ref();
			async function reprint(entry) {
				if (printing.value) return;
				printing.value = entry.number;
				try {
					const { reservationId, parcels } = await fetchReservationParcels(entry.number);
					const printable = parcels.filter((parcel) => parcel.barcode);
					if (!reservationId || printable.length == 0) {
						toast.info(`Reservering ${entry.number} heeft geen pakketdienst-etiket.`);
						return;
					}
					if (printable.length > 1) {
						choice.value = {
							reservationNumber: entry.number,
							reservationId,
							parcels: printable
						};
						return;
					}
					await reprintParcel(reservationId, printable[0]);
				} catch (error) {
					if (error instanceof ErpSignedOutError) erpStore.reportSignedOut();
					console.error("Pack&Ship Extended could not reprint from the completed log.", error);
					playSound("error");
				} finally {
					printing.value = "";
				}
			}
			const now = ref(Date.now());
			let tick;
			onMounted(() => {
				tick = window.setInterval(() => now.value = Date.now(), 6e4);
			});
			onBeforeUnmount(() => window.clearInterval(tick));
			const failedCount = computed(() => props.entries.filter((entry) => entry.failed).length);
			function ago(completedAt) {
				const minutes = Math.floor((now.value - completedAt) / 6e4);
				if (minutes < 1) return "Zojuist";
				if (minutes < 60) return `${minutes} min geleden`;
				const completed = new Date(completedAt);
				const time = completed.toLocaleTimeString("nl-NL", {
					hour: "2-digit",
					minute: "2-digit"
				});
				return isToday(completed) ? time : `${completed.toLocaleDateString("nl-NL", {
					day: "numeric",
					month: "short"
				})} ${time}`;
			}
			function isToday(date) {
				const today = new Date();
				return date.getDate() == today.getDate() && date.getMonth() == today.getMonth() && date.getFullYear() == today.getFullYear();
			}
			function parcelLabel(count) {
				return count == 1 ? "1 pakket" : `${count} pakketten`;
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("aside", _hoisted_1$25, [
					createBaseVNode("header", _hoisted_2$24, [
						_cache[3] || (_cache[3] = createBaseVNode("span", {
							class: "pse-history-icon",
							"aria-hidden": "true"
						}, [createBaseVNode("svg", {
							viewBox: "0 0 24 24",
							width: "18",
							height: "18",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round"
						}, [createBaseVNode("circle", {
							cx: "12",
							cy: "12",
							r: "8.5"
						}), createBaseVNode("path", { d: "M12 7.5V12l3 2" })])], -1)),
						createBaseVNode("span", _hoisted_3$19, [_cache[2] || (_cache[2] = createBaseVNode("h2", { class: "pse-history-title" }, "Afgerond", -1)), createBaseVNode("p", _hoisted_4$17, [createTextVNode(toDisplayString(__props.entries.length) + " " + toDisplayString(__props.entries.length == 1 ? "reservering" : "reserveringen"), 1), failedCount.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(", " + toDisplayString(failedCount.value) + " geweigerd", 1)], 64)) : createCommentVNode("", true)])]),
						createBaseVNode("button", {
							type: "button",
							class: "pse-history-clear",
							onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("clear"))
						}, "Wissen")
					]),
					createBaseVNode("ol", _hoisted_5$17, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.entries, (entry) => {
						return openBlock(), createElementBlock("li", {
							key: entry.number,
							class: "pse-history-item"
						}, [createBaseVNode("button", {
							type: "button",
							class: normalizeClass(["pse-history-row", { "pse-history-row-failed": entry.failed }]),
							title: `Pakket toevoegen aan reservering ${entry.number}${entry.customer ? ` -- ${entry.customer}` : ""}`,
							onClick: ($event) => _ctx.$emit("open", entry.number)
						}, [
							_cache[5] || (_cache[5] = createBaseVNode("span", {
								class: "pse-history-marker",
								"aria-hidden": "true"
							}, null, -1)),
							createBaseVNode("span", _hoisted_7$14, [
								createBaseVNode("span", _hoisted_8$12, toDisplayString(entry.number), 1),
								entry.customer ? (openBlock(), createElementBlock("span", _hoisted_9$12, toDisplayString(entry.customer), 1)) : createCommentVNode("", true),
								createBaseVNode("span", _hoisted_10$11, [
									entry.failed ? (openBlock(), createElementBlock("span", _hoisted_11$9, "Geweigerd")) : (openBlock(), createElementBlock("span", _hoisted_12$8, toDisplayString(parcelLabel(entry.parcels)), 1)),
									_cache[4] || (_cache[4] = createBaseVNode("span", {
										class: "pse-history-dot",
										"aria-hidden": "true"
									}, "·", -1)),
									createBaseVNode("span", null, toDisplayString(ago(entry.completedAt)), 1)
								])
							]),
							_cache[6] || (_cache[6] = createBaseVNode("svg", {
								class: "pse-history-add",
								viewBox: "0 0 24 24",
								width: "16",
								height: "16",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2",
								"stroke-linecap": "round",
								"stroke-linejoin": "round",
								"aria-hidden": "true"
							}, [
								createBaseVNode("path", { d: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" }),
								createBaseVNode("path", { d: "M4 7.5l8 4.5 8-4.5" }),
								createBaseVNode("path", { d: "M12 12v9" })
							], -1))
						], 10, _hoisted_6$15), !entry.failed && entry.parcels > 0 ? (openBlock(), createElementBlock("button", {
							key: 0,
							type: "button",
							class: "pse-history-print",
							disabled: Boolean(printing.value),
							title: `Print het etiket van reservering ${entry.number} opnieuw`,
							onClick: ($event) => reprint(entry)
						}, [printing.value == entry.number ? (openBlock(), createElementBlock("span", _hoisted_14$7)) : (openBlock(), createElementBlock("span", _hoisted_15$5, "print"))], 8, _hoisted_13$8)) : createCommentVNode("", true)]);
					}), 128))]),
					(openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal" }, {
						default: withCtx(() => [choice.value ? (openBlock(), createBlock(ParcelPicker_default, {
							key: 0,
							"reservation-number": choice.value.reservationNumber,
							"reservation-id": choice.value.reservationId,
							parcels: choice.value.parcels,
							onClose: _cache[1] || (_cache[1] = ($event) => choice.value = void 0)
						}, null, 8, [
							"reservation-number",
							"reservation-id",
							"parcels"
						])) : createCommentVNode("", true)]),
						_: 1
					})]))
				]);
			};
		}
	}), [["__scopeId", "data-v-0f4a5614"]]);
	var _hoisted_1$24 = { class: "pse-search" };
	var _hoisted_2$23 = { class: "pse-main" };
	var _hoisted_3$18 = { class: "pse-card" };
	var _hoisted_4$16 = ["disabled"];
	var _hoisted_5$16 = {
		key: 0,
		class: "pse-spinner",
		"aria-hidden": "true"
	};
	var _hoisted_6$14 = ["disabled"];
	var _hoisted_7$13 = { class: "pse-resume-row" };
	var RESERVATION_FORM_ID = "frmReservations";
	var RESERVATION_NUMBER_INPUT = "#ReservationNumber";
	var BARCODE_INPUT = "#Productbarcode";
	var SearchReservationsPage_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "SearchReservationsPage",
		setup(__props) {
			const showModal = ref(false);
			const modalData = ref();
			const lastOpenReservation = ref(getLastOpenReservation());
			const lastCompletedReservation = ref(getLastCompletedReservation());
			const completedHistory = ref(getCompletedHistory());
			const showHistory = ref(Settings.showCompletedHistory);
			const hasHistory = computed(() => showHistory.value && completedHistory.value.length > 0);
			const addParcelsNumber = ref("");
			const searchNumber = ref("");
			const searching = ref(false);
			const messages = useTemplateRef("messages");
			const notice = ref();
			const canReopen = computed(() => Boolean(lastOpenReservation.value?.id) && lastOpenReservation.value.id != lastCompletedReservation.value?.id);
			const canAddToCompleted = computed(() => Boolean(lastCompletedReservation.value?.id));
			onMounted(() => {
				replacePortalSearchBlock();
				document.addEventListener(SETTINGS_SAVED_EVENT, () => showHistory.value = Settings.showCompletedHistory);
				focusBarcodeInput();
			});
			const NOTICES = [{
				pattern: /reservation\s+(\d+)\s+is\s+not\s+processed\s+yet/i,
				notice: (match) => ({
					title: `Reservering ${match[1]} is nog niet ingepakt.`,
					detail: "Pak de reservering eerst in via \"Zoek reservering\". Pakketten toevoegen kan pas als de reservering is afgerond.",
					tone: "notice"
				})
			}];
			function readNotice() {
				const alert = messages.value?.querySelector(".alert");
				if (!alert) {
					notice.value = void 0;
					return;
				}
				const copy = alert.cloneNode(true);
				copy.querySelectorAll("button").forEach((button) => button.remove());
				const text = copy.textContent?.replace(/\s+/g, " ").trim();
				if (!text) {
					notice.value = void 0;
					return;
				}
				notice.value = NOTICES.map((entry) => {
					const match = text.match(entry.pattern);
					return match ? entry.notice(match) : void 0;
				}).find(Boolean) ?? {
					title: text,
					tone: alert.classList.contains("alert-danger") ? "alert" : "notice"
				};
				if (notice.value.tone == "alert") playSound("error");
			}
			function dismissNotice() {
				messages.value?.querySelector(".alert")?.remove();
				notice.value = void 0;
			}
			function closeModal() {
				showModal.value = false;
				focusBarcodeInput();
			}
			function replacePortalSearchBlock() {
				const block = getSearchBlock();
				if (!block) return;
				const portalMessages = (block.querySelector("#messages") ?? document.querySelector("#messages"))?.parentElement;
				if (portalMessages && messages.value) adoptElement(messages.value, portalMessages, "pse-portal-replaced");
				if (messages.value) {
					new MutationObserver(readNotice).observe(messages.value, {
						childList: true,
						subtree: true
					});
					readNotice();
				}
				block.classList.add("pse-portal-replaced");
				for (const selector of [BARCODE_INPUT]) {
					const input = document.querySelector(selector);
					if (!input) continue;
					input.setAttribute("form", RESERVATION_FORM_ID);
					input.addEventListener("keydown", (event) => {
						if (event.key != "Enter") return;
						event.preventDefault();
						onSearchReservation();
					});
				}
				document.querySelector("#frmReservations")?.addEventListener("submit", (e) => {
					e.preventDefault();
					e.stopImmediatePropagation();
					onSearchReservation();
				});
			}
			function buildSearchQuery() {
				const form = document.querySelector("#frmReservations");
				const params = new URLSearchParams();
				if (form) {
					for (const [key, value] of new FormData(form)) if (typeof value == "string") params.append(key, value);
				}
				const barcode = document.querySelector(BARCODE_INPUT);
				params.set(barcode?.name || BARCODE_INPUT.slice(1), barcode?.value ?? "");
				params.set(document.querySelector(RESERVATION_NUMBER_INPUT)?.name || RESERVATION_NUMBER_INPUT.slice(1), searchNumber.value);
				return params.toString();
			}
			let searchQuery = "";
			let finishedRun = false;
			function hasSearchCriteria(formData) {
				const params = new URLSearchParams(formData);
				const named = (selector, fallback) => params.get(document.querySelector(selector)?.name || fallback)?.trim() ?? "";
				return Boolean(named(BARCODE_INPUT, BARCODE_INPUT.slice(1)) || named(RESERVATION_NUMBER_INPUT, RESERVATION_NUMBER_INPUT.slice(1)));
			}
			async function onSearchReservation(retryOf) {
				if (searching.value && retryOf === void 0) return;
				const formData = retryOf ?? buildSearchQuery();
				if (!hasSearchCriteria(formData)) {
					notice.value = {
						title: "Geen zoekcriteria opgegeven.",
						detail: "Vul een reserveringsnummer in of scan een product.",
						tone: "notice"
					};
					focusBarcodeInput();
					return;
				}
				searching.value = true;
				searchQuery = formData;
				if (retryOf === void 0) finishedRun = false;
				clearSearchFields();
				focusBarcodeInput();
				try {
					await handleResponse(await reservationSearchRequest(formData));
				} catch (error) {
					debug("The reservation search failed:", error);
					notice.value = {
						title: "De zoekopdracht kon niet worden afgerond.",
						detail: "Probeer het opnieuw. Blijft het misgaan, ververs dan de pagina.",
						tone: "alert"
					};
					playSound("error");
					searching.value = false;
					setBusy(false);
				}
			}
			function clearSearchFields() {
				searchNumber.value = "";
				const barcode = document.querySelector(BARCODE_INPUT);
				if (barcode) barcode.value = "";
			}
			async function handleResponse(response) {
				const responseElement = document.createElement("div");
				responseElement.innerHTML = response;
				switch (evaluateSearchResponse(responseElement)) {
					case ReservationSearchResponseType.ContinueVerification:
						responseElement.setAttribute("hidden", "");
						document.body.append(responseElement);
						let responseOverview = responseElement.querySelector("#ReservationOverview");
						if (responseOverview) cacheReservationDetails(getReservationDetailsFromOverview(responseOverview));
						skipVerification(responseElement);
						break;
					case ReservationSearchResponseType.SelectionModal:
						modalData.value = retrieveModalData(responseElement);
						showModal.value = true;
						searching.value = false;
						setBusy(false);
						break;
					case ReservationSearchResponseType.RefreshMain:
						const alert = responseElement.querySelector("#alert") ?? responseElement.querySelector(".alert");
						const portalMessages = document.querySelector("#messages");
						if (portalMessages) portalMessages.innerHTML = alert?.outerHTML ?? "";
						if (!alert) notice.value = {
							title: "Geen reservering gevonden.",
							detail: "Controleer het reserveringsnummer of scan de barcode opnieuw.",
							tone: "notice"
						};
						searching.value = false;
						setBusy(false);
						break;
					case ReservationSearchResponseType.UnfinishedRun:
						if (finishedRun) {
							notice.value = {
								title: "De raapronde van deze reservering kon niet worden afgerond.",
								detail: "Rond de raapronde af in RetailVista en zoek de reservering daarna opnieuw.",
								tone: "alert"
							};
							playSound("error");
							searching.value = false;
							setBusy(false);
							break;
						}
						finishedRun = true;
						await handleUnfinishedRun(responseElement);
						await onSearchReservation(searchQuery);
						break;
				}
			}
			function reopenReservation(reservationId) {
				setBusy(true);
				window.location.href = `${PACKING_PORTAL_URL}/Parcels?reservationId=${reservationId}&allowCashOnDelivery=False`;
			}
			function openAddParcels(reservationNumber) {
				if (!reservationNumber) return;
				setBusy(true);
				window.location.href = `${PACKING_PORTAL_URL}/AddParcels/Search?ReservationNumber=${reservationNumber}`;
			}
			function clearHistory() {
				clearCompletedHistory();
				completedHistory.value = [];
			}
			async function openReservation(url) {
				try {
					await handleResponse(await fetchReservation(url));
				} catch (error) {
					debug("The reservation could not be opened:", error);
					notice.value = {
						title: "De reservering kon niet worden geopend.",
						detail: "Probeer het opnieuw. Blijft het misgaan, ververs dan de pagina.",
						tone: "alert"
					};
					playSound("error");
					searching.value = false;
					setBusy(false);
				}
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [(openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal" }, {
					default: withCtx(() => [showModal.value ? (openBlock(), createBlock(ReservationSelectionModal_default, {
						key: 0,
						"modal-data": modalData.value,
						onClose: _cache[0] || (_cache[0] = ($event) => closeModal()),
						onOpen: _cache[1] || (_cache[1] = (reservationId) => openReservation(reservationId))
					}, null, 8, ["modal-data"])) : createCommentVNode("", true)]),
					_: 1
				})])), createBaseVNode("div", _hoisted_1$24, [
					createBaseVNode("div", {
						class: "pse-messages",
						ref_key: "messages",
						ref: messages
					}, null, 512),
					notice.value ? (openBlock(), createBlock(SearchNotice_default, {
						key: 0,
						title: notice.value.title,
						detail: notice.value.detail,
						tone: notice.value.tone,
						onDismiss: _cache[2] || (_cache[2] = ($event) => dismissNotice())
					}, null, 8, [
						"title",
						"detail",
						"tone"
					])) : createCommentVNode("", true),
					createBaseVNode("div", { class: normalizeClass(["pse-layout", { "pse-layout-history": hasHistory.value }]) }, [createBaseVNode("div", _hoisted_2$23, [createBaseVNode("div", _hoisted_3$18, [
						createVNode(SearchPanel_default, {
							title: "Zoek reservering",
							subtitle: "Scan een product of vul een reserveringsnummer in."
						}, {
							icon: withCtx(() => [..._cache[12] || (_cache[12] = [createBaseVNode("svg", {
								viewBox: "0 0 24 24",
								width: "20",
								height: "20",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2",
								"stroke-linecap": "round",
								"stroke-linejoin": "round"
							}, [createBaseVNode("circle", {
								cx: "11",
								cy: "11",
								r: "7"
							}), createBaseVNode("path", { d: "M20 20l-3.6-3.6" })], -1)])]),
							default: withCtx(() => [
								createVNode(SearchField_default, {
									label: "Reservering nr",
									placeholder: "Bijv. 1234567",
									modelValue: searchNumber.value,
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => searchNumber.value = $event),
									onKeydown: _cache[4] || (_cache[4] = withKeys(withModifiers(($event) => onSearchReservation(), ["prevent"]), ["enter"]))
								}, null, 8, ["modelValue"]),
								createVNode(SearchField_default, {
									label: "Product barcode",
									adopt: BARCODE_INPUT
								}),
								createBaseVNode("button", {
									type: "button",
									class: "pse-submit pse-submit-end",
									disabled: searching.value,
									onClick: _cache[5] || (_cache[5] = ($event) => onSearchReservation())
								}, [searching.value ? (openBlock(), createElementBlock("span", _hoisted_5$16)) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(searching.value ? "Bezig met zoeken" : "Zoek"), 1)], 8, _hoisted_4$16)
							]),
							_: 1
						}),
						_cache[14] || (_cache[14] = createBaseVNode("span", {
							class: "pse-card-split",
							"aria-hidden": "true"
						}, null, -1)),
						createVNode(SearchPanel_default, {
							title: "Pakket toevoegen",
							subtitle: "Voor een reservering die al verwerkt is."
						}, {
							icon: withCtx(() => [..._cache[13] || (_cache[13] = [createBaseVNode("svg", {
								viewBox: "0 0 24 24",
								width: "20",
								height: "20",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "2",
								"stroke-linecap": "round",
								"stroke-linejoin": "round"
							}, [
								createBaseVNode("path", { d: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" }),
								createBaseVNode("path", { d: "M4 7.5l8 4.5 8-4.5" }),
								createBaseVNode("path", { d: "M12 12v9" })
							], -1)])]),
							default: withCtx(() => [createBaseVNode("form", {
								class: "pse-form",
								onSubmit: _cache[7] || (_cache[7] = withModifiers(($event) => openAddParcels(addParcelsNumber.value), ["prevent"]))
							}, [createVNode(SearchField_default, {
								label: "Reservering nr",
								placeholder: "Bijv. 1234567",
								modelValue: addParcelsNumber.value,
								"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => addParcelsNumber.value = $event)
							}, null, 8, ["modelValue"]), createBaseVNode("button", {
								type: "submit",
								class: "pse-submit pse-submit-end",
								disabled: !addParcelsNumber.value
							}, " Zoek ", 8, _hoisted_6$14)], 32)]),
							_: 1
						})
					]), createBaseVNode("div", _hoisted_7$13, [createVNode(ResumeButton_default, {
						label: "Laatst geopende reservering",
						"reservation-number": lastOpenReservation.value?.number,
						disabled: !canReopen.value,
						onClick: _cache[8] || (_cache[8] = ($event) => reopenReservation(lastOpenReservation.value.id))
					}, {
						icon: withCtx(() => [..._cache[15] || (_cache[15] = [createBaseVNode("svg", {
							viewBox: "0 0 24 24",
							width: "18",
							height: "18",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round"
						}, [createBaseVNode("path", { d: "M3.5 12a8.5 8.5 0 1 0 2.9-6.4" }), createBaseVNode("path", { d: "M3 4v4.5h4.5" })], -1)])]),
						_: 1
					}, 8, ["reservation-number", "disabled"]), createVNode(ResumeButton_default, {
						label: "Laatst voltooide reservering",
						"reservation-number": lastCompletedReservation.value?.number,
						disabled: !canAddToCompleted.value,
						onClick: _cache[9] || (_cache[9] = ($event) => openAddParcels(lastCompletedReservation.value.number))
					}, {
						icon: withCtx(() => [..._cache[16] || (_cache[16] = [createBaseVNode("svg", {
							viewBox: "0 0 24 24",
							width: "18",
							height: "18",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round"
						}, [createBaseVNode("circle", {
							cx: "12",
							cy: "12",
							r: "8.5"
						}), createBaseVNode("path", { d: "M12 8.5v7M8.5 12h7" })], -1)])]),
						_: 1
					}, 8, ["reservation-number", "disabled"])])]), hasHistory.value ? (openBlock(), createBlock(CompletedHistoryPanel_default, {
						key: 0,
						entries: completedHistory.value,
						onOpen: _cache[10] || (_cache[10] = (reservationNumber) => openAddParcels(reservationNumber)),
						onClear: _cache[11] || (_cache[11] = ($event) => clearHistory())
					}, null, 8, ["entries"])) : createCommentVNode("", true)], 2)
				])], 64);
			};
		}
	}), [["__scopeId", "data-v-149f9886"]]);
	var _hoisted_1$23 = { class: "pse-loading" };
	var _hoisted_2$22 = { class: "pse-loading-card" };
	var _hoisted_3$17 = { class: "pse-loading-text" };
	var _hoisted_4$15 = { class: "pse-loading-title" };
	var _hoisted_5$15 = {
		key: 0,
		class: "pse-loading-subtitle"
	};
	var LoadingPanel_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "LoadingPanel",
		props: {
			title: {},
			subtitle: {}
		},
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$23, [createBaseVNode("div", _hoisted_2$22, [_cache[0] || (_cache[0] = createBaseVNode("span", {
					class: "pse-loading-spinner",
					"aria-hidden": "true"
				}, null, -1)), createBaseVNode("div", _hoisted_3$17, [createBaseVNode("h2", _hoisted_4$15, toDisplayString(__props.title), 1), __props.subtitle ? (openBlock(), createElementBlock("p", _hoisted_5$15, toDisplayString(__props.subtitle), 1)) : createCommentVNode("", true)])])]);
			};
		}
	}), [["__scopeId", "data-v-38d33d98"]]);
	var VerifyProductsPage_default = defineComponent({
		__name: "VerifyProductsPage",
		setup(__props) {
			try {
				const reservationDetails = getReservationDetailsFromOverview();
				if (reservationDetails) cacheReservationDetails(reservationDetails);
			} catch (error) {
				console.error("Pack&Ship Extended failed to cache the reservation.", error);
			}
			onMounted(() => {
				document.querySelector("#ReservationOverview")?.classList.add("pse-portal-replaced");
				document.querySelector(VENDOR_BAND_LOGO_SELECTOR)?.closest(".row")?.classList.add("pse-portal-replaced");
				afterReveal(() => afterPaint(submit));
			});
			function submit() {
				try {
					skipVerification(document.body);
				} catch (error) {
					console.error("Pack&Ship Extended failed to skip the verification step.", error);
				}
			}
			return (_ctx, _cache) => {
				return openBlock(), createBlock(LoadingPanel_default, {
					title: "Reservering wordt geopend",
					subtitle: "Producten worden gecontroleerd."
				});
			};
		}
	});
	var add_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20height='24px'%20viewBox='0%20-960%20960%20960'%20width='24px'%20fill='ffffff'%3e%3cpath%20d='M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z'/%3e%3c/svg%3e";
	var image_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20height='24px'%20viewBox='0%20-960%20960%20960'%20width='24px'%20fill='ffffff'%3e%3cpath%20d='M200-120q-33%200-56.5-23.5T120-200v-560q0-33%2023.5-56.5T200-840h560q33%200%2056.5%2023.5T840-760v560q0%2033-23.5%2056.5T760-120H200Zm0-80h560v-560H200v560Zm40-80h480L570-480%20450-320l-90-120-120%20160Zm-40%2080v-560%20560Z'/%3e%3c/svg%3e";
	var handle = createSlotHandle();
	var singleUnit = ref(false);
	var lastReservationId = "";
	function attachReservation(id, number) {
		lastReservationId = id;
		return handle.attach(id, number);
	}
	erpStore.onRestored(() => {
		if (lastReservationId) attachReservation(lastReservationId, handle.reservationNumber.value);
	});
	var slotStore = {
		slots: handle.slots,
		scope: slotScope,
		saving: handle.saving,
		orderNumber: handle.reservationNumber,
		ready: handle.ready,
		loading: handle.loading,
		hasOrderSlot: handle.hasOrderSlot,
		hasLineSlots: handle.hasLineSlots,
		showSlots: computed(() => !singleUnit.value || handle.hasOrderSlot.value || handle.hasLineSlots.value),
		attachReservation,
		setSingleUnit(value) {
			singleUnit.value = value;
		},
		setOrderSlot: handle.setOrderSlot,
		setLineSlot: handle.setLineSlot,
		lineSlot: handle.lineSlot,
		takenBy: handle.takenBy
	};
	var _hoisted_1$22 = { class: "pse-slotcard" };
	var _hoisted_2$21 = { class: "pse-slotcard-head" };
	var _hoisted_3$16 = { class: "pse-slotcard-title" };
	var _hoisted_4$14 = {
		key: 0,
		class: "pse-slotcard-spinner",
		role: "status",
		"aria-label": "Vak wordt opgehaald"
	};
	var _hoisted_5$14 = { class: "pse-slotcard-body" };
	var _hoisted_6$13 = {
		key: 0,
		class: "pse-slotcard-caption"
	};
	var _hoisted_7$12 = ["disabled", "title"];
	var _hoisted_8$11 = {
		key: 0,
		class: "pse-slot-chip-label"
	};
	var _hoisted_9$11 = {
		key: 1,
		class: "pse-slot-chip-empty"
	};
	var _hoisted_10$10 = {
		key: 2,
		class: "pse-slot-chip-empty"
	};
	var _hoisted_11$8 = {
		key: 3,
		class: "pse-slot-chip-empty"
	};
	var _hoisted_12$7 = {
		key: 1,
		class: "pse-slotcard-hint"
	};
	var _hoisted_13$7 = {
		key: 0,
		class: "pse-slotcard-caption is-spaced"
	};
	var _hoisted_14$6 = {
		key: 1,
		class: "pse-slotcard-list"
	};
	var _hoisted_15$4 = { class: "pse-slot-chip-label" };
	var _hoisted_16$4 = {
		key: 2,
		class: "pse-slotcard-hint"
	};
	var SlotCard_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "SlotCard",
		setup(__props) {
			const showPicker = ref(false);
			const slot = computed(() => slotStore.slots.order);
			const loading = computed(() => slotStore.loading.value);
			const unavailable = computed(() => !loading.value && !slotStore.ready.value);
			const lineSlots = computed(() => {
				return [...new Set(Object.values(slotStore.slots.lines).filter(Boolean))].sort();
			});
			const showOrderSlot = computed(() => slotStore.scope.value == "order" || slotStore.hasOrderSlot.value);
			const showLineSlots = computed(() => slotStore.scope.value == "line" || slotStore.hasLineSlots.value);
			const showBoth = computed(() => showOrderSlot.value && showLineSlots.value);
			const canAssignLines = computed(() => slotStore.scope.value == "line");
			function onPick(picked) {
				showPicker.value = false;
				slotStore.setOrderSlot(picked);
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [(openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal" }, {
					default: withCtx(() => [showPicker.value ? (openBlock(), createBlock(SlotPicker_default, {
						key: 0,
						subject: `Reservering ${unref(slotStore).orderNumber.value}`,
						current: slot.value,
						onPick,
						onClose: _cache[0] || (_cache[0] = ($event) => showPicker.value = false)
					}, null, 8, ["subject", "current"])) : createCommentVNode("", true)]),
					_: 1
				})])), createBaseVNode("section", _hoisted_1$22, [createBaseVNode("header", _hoisted_2$21, [
					_cache[2] || (_cache[2] = createBaseVNode("span", {
						class: "material-icons pse-slotcard-icon",
						"aria-hidden": "true"
					}, "inventory_2", -1)),
					createBaseVNode("h3", _hoisted_3$16, toDisplayString(showLineSlots.value ? "Vakken" : "Vak"), 1),
					loading.value ? (openBlock(), createElementBlock("span", _hoisted_4$14)) : createCommentVNode("", true)
				]), createBaseVNode("div", _hoisted_5$14, [showOrderSlot.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					showBoth.value ? (openBlock(), createElementBlock("span", _hoisted_6$13, "Hele order")) : createCommentVNode("", true),
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["pse-slot-chip is-large", { "is-empty": !slot.value }]),
						disabled: !unref(slotStore).ready.value || unref(slotStore).saving.value,
						title: slot.value ? `Deze order staat in vak ${slot.value}` : "Kies een vak voor deze order",
						onClick: _cache[1] || (_cache[1] = ($event) => showPicker.value = true)
					}, [slot.value ? (openBlock(), createElementBlock("span", _hoisted_8$11, toDisplayString(slot.value), 1)) : loading.value ? (openBlock(), createElementBlock("span", _hoisted_9$11, "Ophalen...")) : unavailable.value ? (openBlock(), createElementBlock("span", _hoisted_10$10, "Niet beschikbaar")) : (openBlock(), createElementBlock("span", _hoisted_11$8, [..._cache[3] || (_cache[3] = [createBaseVNode("span", {
						class: "material-icons pse-slot-chip-empty-icon",
						"aria-hidden": "true"
					}, "add", -1), createTextVNode(" Vak kiezen ", -1)])]))], 10, _hoisted_7$12),
					!showBoth.value && !loading.value ? (openBlock(), createElementBlock("p", _hoisted_12$7, toDisplayString(unavailable.value ? "Geen verbinding met RetailVista, dus het vak van deze order is niet bekend." : slot.value ? "Alles van deze order staat hier tot de rest binnen is." : "Kies een vak zodra je deze order wegzet."), 1)) : createCommentVNode("", true)
				], 64)) : createCommentVNode("", true), showLineSlots.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
					showBoth.value ? (openBlock(), createElementBlock("span", _hoisted_13$7, "Losse regels")) : createCommentVNode("", true),
					lineSlots.value.length ? (openBlock(), createElementBlock("div", _hoisted_14$6, [(openBlock(true), createElementBlock(Fragment, null, renderList(lineSlots.value, (used) => {
						return openBlock(), createElementBlock("span", {
							key: used,
							class: "pse-slot-chip is-static"
						}, [createBaseVNode("span", _hoisted_15$4, toDisplayString(used), 1)]);
					}), 128))])) : createCommentVNode("", true),
					!loading.value && !unavailable.value ? (openBlock(), createElementBlock("p", _hoisted_16$4, toDisplayString(canAssignLines.value ? lineSlots.value.length ? "Vakken waar losse producten van deze order staan. Kies ze per regel in de productlijst." : "Kies per regel in de productlijst een vak zodra je iets wegzet." : "Losse regels van deze order zijn elders per regel weggezet. Deze werkplek zet één vak per order."), 1)) : createCommentVNode("", true)
				], 64)) : createCommentVNode("", true)])])], 64);
			};
		}
	}), [["__scopeId", "data-v-7e6e3d84"]]);
	var RENDER_TIMEOUT = 2e4;
	var POLL_INTERVAL = 150;
	async function printRaaplijst(reservationId) {
		return print(await renderRaaplijst(reservationId));
	}
	async function renderRaaplijst(reservationId) {
		return erpTask(async (page) => {
			await page.open(`${ERP_PAGE_PATH}?pageId=335&ReadOnly=1&reportPageId=374&itemId=${encodeURIComponent(reservationId)}`);
			const list = page.find(ERP_REPORT_SELECTOR);
			if (!list) throw new Error("The ERP report dialog has no report list.");
			const option = Array.from(list.options).find((candidate) => candidate.text.trim().startsWith(ERP_RAAPLIJST_REPORT_PREFIX));
			if (!option) throw new Error(`The ERP report dialog does not offer report ${ERP_RAAPLIJST_REPORT_PREFIX}.`);
			list.selectedIndex = option.index;
			list.dispatchEvent(new Event("change", { bubbles: true }));
			const ok = page.find(ERP_REPORT_OK_SELECTOR);
			if (!ok) throw new Error("The ERP report dialog has no Ok control.");
			await page.press(ok.id, "report dialog Ok");
			debug("Asked the ERP for the raaplijst.", {
				reservationId,
				report: option.text.trim()
			});
			return await readRenderedReport(page.document);
		});
	}
	async function readRenderedReport(document) {
		const deadline = Date.now() + RENDER_TIMEOUT;
		while (Date.now() < deadline) {
			const rendered = document.querySelector(ERP_REPORT_CONTENT_FRAME_SELECTOR)?.contentDocument;
			if (rendered?.body?.firstElementChild) return rendered.documentElement.outerHTML;
			await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL));
		}
		throw new Error("The ERP report viewer did not render the raaplijst in time.");
	}
	async function print(reportHtml) {
		const frame = document.createElement("iframe");
		frame.setAttribute("aria-hidden", "true");
		frame.tabIndex = -1;
		frame.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;height:297mm;border:0;";
		document.body.append(frame);
		try {
			const inner = await write(frame, reportHtml);
			const title = inner.document.body.innerText.trim().split("\n")[0]?.trim() ?? "";
			inner.focus();
			inner.print();
			debug("Printed the raaplijst.", { title });
			return { title };
		} finally {
			setTimeout(() => frame.remove(), 1e3);
		}
	}
	function write(frame, reportHtml) {
		return new Promise((resolve, reject) => {
			const inner = frame.contentWindow;
			const document = frame.contentDocument;
			if (!inner || !document) {
				reject(new Error("The print frame has no document."));
				return;
			}
			document.open();
			document.write(reportHtml.replace(/<head(\s[^>]*)?>/i, `$&<base href="${ERP_URL}/">`));
			document.close();
			if (document.readyState == "complete") {
				resolve(inner);
				return;
			}
			const done = () => resolve(inner);
			inner.addEventListener("load", done, { once: true });
			setTimeout(done, 3e3);
		});
	}
	var _hoisted_1$21 = ["disabled"];
	var _hoisted_2$20 = {
		key: 0,
		class: "pse-raaplijst-spinner",
		"aria-hidden": "true"
	};
	var _hoisted_3$15 = {
		key: 1,
		class: "material-icons pse-raaplijst-icon",
		"aria-hidden": "true"
	};
	var RaaplijstButton_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "RaaplijstButton",
		props: { reservationId: {} },
		setup(__props) {
			const props = __props;
			const printing = ref(false);
			async function print() {
				if (printing.value) return;
				printing.value = true;
				try {
					await printRaaplijst(props.reservationId);
				} catch (error) {
					if (error instanceof ErpSignedOutError) erpStore.reportSignedOut();
					console.error("Pack&Ship Extended could not print the raaplijst.", error);
					toast.error("De raaplijst kon niet opgehaald worden.");
					playSound("error");
				} finally {
					printing.value = false;
				}
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("button", {
					type: "button",
					class: "pse-raaplijst",
					disabled: printing.value,
					title: "Print raaplijst 110.1 van deze reservering",
					onClick: _cache[0] || (_cache[0] = ($event) => print())
				}, [printing.value ? (openBlock(), createElementBlock("span", _hoisted_2$20)) : (openBlock(), createElementBlock("span", _hoisted_3$15, "print")), createTextVNode(" " + toDisplayString(printing.value ? "Raaplijst wordt opgehaald..." : "Raaplijst printen"), 1)], 8, _hoisted_1$21);
			};
		}
	}), [["__scopeId", "data-v-b128cb53"]]);
	var _hoisted_1$20 = { class: "pse-sidebar" };
	var _hoisted_2$19 = { class: "pse-sidebar-card" };
	var _hoisted_3$14 = { class: "pse-sidebar-head" };
	var _hoisted_4$13 = { class: "pse-sidebar-heading-row" };
	var _hoisted_5$13 = { class: "pse-sidebar-heading" };
	var _hoisted_6$12 = {
		key: 0,
		class: "pse-sidebar-chips"
	};
	var _hoisted_7$11 = ["title"];
	var _hoisted_8$10 = { class: "pse-sidebar-rows" };
	var _hoisted_9$10 = { class: "pse-sidebar-label" };
	var _hoisted_10$9 = { class: "pse-sidebar-value" };
	var _hoisted_11$7 = { class: "pse-sidebar-value-text" };
	var _hoisted_12$6 = {
		key: 0,
		class: "pse-sidebar-address"
	};
	var _hoisted_13$6 = { class: "pse-sidebar-label" };
	var _hoisted_14$5 = { class: "pse-sidebar-address-body" };
	var ReservationSidebar_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ReservationSidebar",
		props: { showRaaplijst: { type: Boolean } },
		setup(__props) {
			const CHIP_PATTERNS = [/^status$/i, /^logisti/i];
			const isChip = (label) => CHIP_PATTERNS.some((pattern) => pattern.test(label));
			const heading = ref("");
			const fields = ref([]);
			const addressLabel = ref("");
			const address = ref([]);
			const chips = computed(() => fields.value.filter((field) => isChip(field.label)));
			const rows = computed(() => fields.value.filter((field) => !isChip(field.label)));
			const REFERENCE_PATTERN = /referen(tie|ce)/i;
			const isCopyable = (label) => REFERENCE_PATTERN.test(label);
			const reservationNumber = computed(() => heading.value.match(/\d{3,}/)?.[0] ?? "");
			const orderNumber = readOrderNumber();
			const hasShopwareOrder = Boolean(orderNumber) && matchShopwareOrderNumber(orderNumber);
			const orderEntry = ref();
			const noteEnabled = ref(false);
			let token;
			let saveTimeoutId;
			readPortalSummary();
			const props = __props;
			const reservationId = readReservationId();
			slotStore.attachReservation(reservationId, reservationNumber.value);
			function readReservationId() {
				try {
					return getCurrentReservationId();
				} catch (error) {
					debug("No reservation id in the portal's summary block.", error);
					return "";
				}
			}
			onMounted(() => {
				document.querySelector(RESERVATION_SUMMARY_SELECTOR)?.classList.add("pse-portal-replaced");
				if (hasShopwareOrder) loadNote();
			});
			function readPortalSummary() {
				const block = document.querySelector(RESERVATION_SUMMARY_SELECTOR);
				if (!block) return;
				for (const row of Array.from(block.children)) {
					if (row.tagName == "INPUT") continue;
					const lines = readLines(row);
					if (lines.length == 0) continue;
					if (!heading.value && row.classList.contains("lead")) {
						heading.value = lines.join(" ");
						continue;
					}
					const text = lines.join(" ");
					const separator = text.indexOf(":");
					if (separator < 0) {
						address.value.push(...lines);
						continue;
					}
					const label = text.slice(0, separator).trim();
					const value = text.slice(separator + 1).trim();
					if (!value) {
						addressLabel.value = label;
						continue;
					}
					fields.value.push({
						label,
						value
					});
				}
			}
			function readLines(element) {
				const lines = [];
				let current = "";
				for (const node of Array.from(element.childNodes)) {
					if (node.nodeName == "BR") {
						lines.push(current.trim());
						current = "";
						continue;
					}
					current += node.textContent ?? "";
				}
				lines.push(current.trim());
				return lines.filter(Boolean);
			}
			function readOrderNumber() {
				try {
					return getCurrentOrderNumber();
				} catch (error) {
					debug("No sale order reference in the reservation summary.", error);
					return "";
				}
			}
			function loadNote() {
				shopwareInitialize().then(async (shopwareToken) => {
					token = shopwareToken;
					orderEntry.value = (await shopwareGetOrderData(shopwareToken, orderNumber)).data[0];
					noteEnabled.value = true;
				}).catch((error) => {
					console.error("Pack&Ship Extended failed to load the Shopware note.", error);
				});
			}
			function onSave() {
				if (!token || !orderEntry.value) return;
				saveOrderComment(token, orderEntry.value, orderNumber);
				noteEnabled.value = false;
				clearTimeout(saveTimeoutId);
				saveTimeoutId = setTimeout(() => noteEnabled.value = true, 250);
			}
			function onOpen() {
				if (!orderEntry.value) return;
				window.open(`${SHOPWARE_URL}/admin#/sw/order/detail/${orderEntry.value.id}/general`, "_blank")?.focus();
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("aside", _hoisted_1$20, [
					unref(hasShopwareOrder) ? (openBlock(), createBlock(ShopwareNote_default, {
						key: 0,
						"order-data": orderEntry.value,
						enabled: noteEnabled.value,
						"show-open": "",
						"show-alert": "",
						onSave,
						onOpen
					}, null, 8, ["order-data", "enabled"])) : createCommentVNode("", true),
					unref(slotStore).showSlots.value ? (openBlock(), createBlock(SlotCard_default, { key: 1 })) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_2$19, [
						createBaseVNode("header", _hoisted_3$14, [createBaseVNode("div", _hoisted_4$13, [createBaseVNode("h2", _hoisted_5$13, toDisplayString(heading.value), 1), reservationNumber.value ? (openBlock(), createBlock(CopyButton_default, {
							key: 0,
							value: reservationNumber.value,
							label: `Reserveringsnummer ${reservationNumber.value}`
						}, null, 8, ["value", "label"])) : createCommentVNode("", true)]), chips.value.length ? (openBlock(), createElementBlock("div", _hoisted_6$12, [(openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
							return openBlock(), createElementBlock("span", {
								key: chip.label,
								class: "pse-sidebar-chip",
								title: `${chip.label}: ${chip.value}`
							}, toDisplayString(chip.value), 9, _hoisted_7$11);
						}), 128))])) : createCommentVNode("", true)]),
						createBaseVNode("dl", _hoisted_8$10, [(openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
							return openBlock(), createElementBlock(Fragment, { key: row.label }, [createBaseVNode("dt", _hoisted_9$10, toDisplayString(row.label), 1), createBaseVNode("dd", _hoisted_10$9, [createBaseVNode("span", _hoisted_11$7, toDisplayString(row.value), 1), isCopyable(row.label) ? (openBlock(), createBlock(CopyButton_default, {
								key: 0,
								value: row.value,
								label: row.label
							}, null, 8, ["value", "label"])) : createCommentVNode("", true)])], 64);
						}), 128))]),
						address.value.length ? (openBlock(), createElementBlock("div", _hoisted_12$6, [createBaseVNode("span", _hoisted_13$6, toDisplayString(addressLabel.value), 1), createBaseVNode("p", _hoisted_14$5, [(openBlock(true), createElementBlock(Fragment, null, renderList(address.value, (line, index) => {
							return openBlock(), createElementBlock("span", { key: index }, toDisplayString(line), 1);
						}), 128))])])) : createCommentVNode("", true),
						props.showRaaplijst && unref(reservationId) ? (openBlock(), createBlock(RaaplijstButton_default, {
							key: 1,
							"reservation-id": unref(reservationId)
						}, null, 8, ["reservation-id"])) : createCommentVNode("", true)
					]),
					renderSlot(_ctx.$slots, "default", {}, void 0, true)
				]);
			};
		}
	}), [["__scopeId", "data-v-c2a51d0e"]]);
	function getRenderedParcels(target = document) {
		return Array.from(target.querySelectorAll(PARCEL_PANE_SELECTOR)).map((pane) => ({
			id: pane.id.slice(PARCEL_PANE_PREFIX.length),
			number: (pane.querySelector(".card-title")?.textContent ?? "").split("/")[0].trim()
		}));
	}
	function getParcelCarriers(target = document) {
		return Array.from(target.querySelectorAll(PARCEL_PANE_SELECTOR)).map((pane) => {
			const title = pane.querySelector(".card-title")?.textContent ?? "";
			const provider = title.includes("/") ? title.slice(title.indexOf("/") + 1).trim() : "";
			let service = "";
			for (const cell of Array.from(pane.querySelectorAll(".card-text"))) {
				const text = cell.textContent?.replace(/\s+/g, " ").trim() ?? "";
				const separator = text.indexOf(":");
				if (separator > 0 && /carrier/i.test(text.slice(0, separator))) {
					service = text.slice(separator + 1).trim();
					break;
				}
			}
			return {
				provider,
				service
			};
		}).filter((parcel) => parcel.provider || parcel.service);
	}
	function isParcelFormStale(target = document) {
		return Array.from(target.querySelectorAll(PARCEL_PANE_SELECTOR)).some((pane) => {
			const own = pane.querySelector("input[name^='Items['][name$='.ItemId']");
			return own != null && own.value != pane.id.slice(16);
		});
	}
	async function reloadParcelArea() {
		const container = document.querySelector(PARCEL_CONTAINER_SELECTOR);
		if (!container) return;
		const response = await fetch(window.location.pathname + window.location.search, { cache: "no-store" });
		if (!response.ok) throw new Error(`The parcels page answered ${response.status}.`);
		const holder = document.createElement("div");
		holder.innerHTML = await response.text();
		const fresh = holder.querySelector(PARCEL_CONTAINER_SELECTOR);
		if (!fresh) throw new Error("The parcels page came back without its parcel area.");
		container.innerHTML = fresh.innerHTML;
		location.href = "javascript:void(init());";
	}
	async function parcelExists(parcelId) {
		try {
			const response = await fetch(`${PACKING_PORTAL_URL}/Parcels/Edit?itemid=${encodeURIComponent(parcelId)}&cashOnDelivery=false`, { cache: "no-store" });
			if (response.ok) return (await response.text()).includes("parcelForm");
			return response.status >= 500 ? false : void 0;
		} catch {
			return;
		}
	}
	function parcelHasItems(parcelId) {
		const index = Array.from(document.querySelectorAll(`#${PARCEL_PANE_PREFIX}${parcelId} input[name^='Items['][name$='.ItemId']`)).map((input) => input.name.match(/^Items\[(\d+)\]\.ItemId$/)?.[1]).find((found) => found !== void 0);
		if (index === void 0) return;
		return Array.from(document.querySelectorAll(`input[name^='Items[${index}].Items['][name$='].Amount']`)).some((input) => (Number(input.value.split(",").shift()) || 0) > 0);
	}
	var repairing = null;
	var gaveUp = false;
	function isRepairingParcelArea() {
		return repairing != null;
	}
	function keepParcelFormInStep() {
		const container = document.querySelector(PARCEL_CONTAINER_SELECTOR);
		if (!container) return;
		let queued = false;
		const check = () => {
			queued = false;
			if (repairing) return;
			if (!isParcelFormStale()) {
				gaveUp = false;
				return;
			}
			if (gaveUp) return;
			debug("The parcel form is out of step with its parcels, reloading the parcel area");
			repairing = reloadParcelArea().catch((error) => console.error("Pack&Ship Extended could not reload the parcel area.", error)).finally(() => {
				repairing = null;
				if (isParcelFormStale()) {
					gaveUp = true;
					console.error("Pack&Ship Extended: the parcel area is still out of step after reloading it.");
				}
			});
		};
		new MutationObserver(() => {
			if (!queued) {
				queued = true;
				setTimeout(check, 0);
			}
		}).observe(container, {
			childList: true,
			subtree: true
		});
		check();
	}
	async function parcelAreaSettled() {
		while (repairing) await repairing;
	}
	var ShippingAdviceError = class extends Error {};
	var COUNTRIES = {
		nederland: "NL",
		netherlands: "NL",
		"the netherlands": "NL",
		belgie: "BE",
		belgië: "BE",
		belgium: "BE",
		duitsland: "DE",
		deutschland: "DE",
		germany: "DE",
		luxemburg: "LU",
		luxembourg: "LU"
	};
	var MAX_LINES = 50;
	var TIMEOUT_MS$2 = 8e3;
	function isConfigured() {
		return Boolean(Settings.shippingAdviceUser.trim() && Settings.shippingAdvicePassword);
	}
	function readDestination(addressLines) {
		const lines = addressLines.map((line) => line.trim()).filter(Boolean);
		if (lines.length < 2) return null;
		const country = COUNTRIES[lines[lines.length - 1].toLowerCase()];
		if (!country) return null;
		const postcode = lines[lines.length - 2].match(/^(\d{4,5})\s?([A-Z]{2}\b)?/i);
		return {
			country,
			postcode: postcode ? (postcode[1] + (postcode[2] ?? "")).toUpperCase() : ""
		};
	}
	function shippingLines(products) {
		const lines = new Map();
		for (const product of products) {
			const ean = product.mainBarcode.trim();
			if (!ean || product.requiredQuantity <= 0 || /verzendkosten/i.test(product.description)) continue;
			lines.set(ean, (lines.get(ean) ?? 0) + product.requiredQuantity);
		}
		return Array.from(lines, ([ean, quantity]) => ({
			ean,
			quantity
		}));
	}
	async function requestShippingAdvice(lines, destination, order) {
		if (lines.length == 0) throw new ShippingAdviceError("Geen producten om naar te vragen.");
		if (lines.length > MAX_LINES) throw new ShippingAdviceError(`Meer dan ${MAX_LINES} regels; het verzendadvies neemt er niet meer.`);
		const query = new URLSearchParams({
			regels: lines.map((line) => `${line.ean}:${line.quantity}`).join(","),
			land: destination.country
		});
		if (destination.postcode) query.set("postcode", destination.postcode);
		if (order) query.set("order", order);
		const key = `${CACHE_PREFIX}${query}`;
		const cached = readCached(key);
		if (cached) return cached;
		const advice = await ask(query);
		writeCached(key, advice);
		return advice;
	}
	var CACHE_PREFIX = "PSE_ShippingAdvice_";
	var CACHE_LIFETIME_MS = 900 * 1e3;
	function readCached(key) {
		try {
			const stored = sessionStorage.getItem(key);
			const parsed = stored ? JSON.parse(stored) : null;
			if (typeof parsed?.at != "number" || Date.now() - parsed.at > CACHE_LIFETIME_MS || !isAdvice(parsed.advice)) {
				sessionStorage.removeItem(key);
				return null;
			}
			return parsed.advice;
		} catch {
			return null;
		}
	}
	function writeCached(key, advice) {
		try {
			sessionStorage.setItem(key, JSON.stringify({
				at: Date.now(),
				advice
			}));
		} catch {}
	}
	function ask(query) {
		return new Promise((resolve, reject) => {
			_GM_xmlhttpRequest({
				method: "GET",
				url: `${SHIPPING_ADVICE_URL}?${query}`,
				timeout: TIMEOUT_MS$2,
				anonymous: true,
				headers: {
					Accept: "application/json",
					Authorization: basicAuth(Settings.shippingAdviceUser.trim(), Settings.shippingAdvicePassword)
				},
				onload: (response) => {
					if (response.status == 401) {
						reject(new ShippingAdviceError("De inlog voor het verzendadvies klopt niet."));
						return;
					}
					let body;
					try {
						body = JSON.parse(response.responseText);
					} catch {
						reject(new ShippingAdviceError(`Het verzendadvies antwoordde ${response.status}.`));
						return;
					}
					if (response.status == 400) {
						const fout = body?.fout;
						reject(new ShippingAdviceError(typeof fout == "string" && fout ? fout : "Het verzendadvies weigerde de vraag."));
						return;
					}
					if (response.status < 200 || response.status >= 300 || !isAdvice(body)) {
						reject(new ShippingAdviceError(`Het verzendadvies antwoordde ${response.status}.`));
						return;
					}
					resolve(body);
				},
				onerror: () => reject(new ShippingAdviceError("Het verzendadvies is niet bereikbaar.")),
				ontimeout: () => reject(new ShippingAdviceError("Het verzendadvies reageert niet."))
			});
		});
	}
	function unknownEans(advice) {
		return (advice.onbekend ?? []).map((entry) => typeof entry == "string" || typeof entry == "number" ? String(entry) : String(entry?.ean ?? "")).filter(Boolean);
	}
	function isAdvice(body) {
		if (!body || typeof body != "object") return false;
		const advies = body.advies;
		return advies === null || advies == "PostNL" || advies == "Smilda";
	}
	function basicAuth(user, password) {
		const bytes = new TextEncoder().encode(`${user}:${password}`);
		return "Basic " + btoa(String.fromCharCode(...bytes));
	}
	var _hoisted_1$19 = {
		key: 0,
		class: "pse-advice-banner",
		role: "status"
	};
	var _hoisted_2$18 = { class: "pse-advice-banner-text" };
	var _hoisted_3$13 = { class: "pse-advice-banner-title" };
	var _hoisted_4$12 = {
		key: 0,
		class: "pse-advice-banner-against"
	};
	var _hoisted_5$12 = {
		key: 0,
		class: "pse-advice-banner-detail"
	};
	var _hoisted_6$11 = {
		key: 1,
		class: "pse-advice-banner-detail pse-advice-banner-flag"
	};
	var _hoisted_7$10 = {
		key: 1,
		class: "pse-advice-quiet"
	};
	var _hoisted_8$9 = {
		key: 2,
		class: "pse-advice-quiet"
	};
	var _hoisted_9$9 = {
		key: 3,
		class: "pse-advice-quiet"
	};
	var ShippingAdviceBanner_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ShippingAdviceBanner",
		setup(__props) {
			const state = ref("hidden");
			const advice = ref();
			const failure = ref("");
			const transport = ref("");
			const parcelCarriers = ref([]);
			const unknown = computed(() => advice.value ? unknownEans(advice.value) : []);
			const onParcels = computed(() => parcelCarriers.value.length > 0);
			const compared = computed(() => onParcels.value ? parcelCarriers.value.map((parcel) => ({
				text: `${parcel.provider} ${parcel.service}`,
				label: parcelLabel(parcel)
			})) : transport.value ? [{
				text: transport.value,
				label: transport.value
			}] : []);
			function parcelLabel(parcel) {
				if (/postnl|smilda/i.test(parcel.service) || !parcel.provider) return parcel.service || parcel.provider;
				return parcel.service ? `${parcel.provider} (${parcel.service})` : parcel.provider;
			}
			const mismatched = computed(() => {
				const carrier = advice.value?.advies?.toLowerCase();
				return carrier ? compared.value.filter((entry) => !entry.text.toLowerCase().includes(carrier)) : [];
			});
			const differs = computed(() => mismatched.value.length > 0);
			const against = computed(() => {
				const names = [...new Set(mismatched.value.map((entry) => entry.label))].join(", ");
				if (!onParcels.value) return `reservering staat op ${names}`;
				if (compared.value.length == 1) return `pakket staat op ${names}`;
				return mismatched.value.length == compared.value.length ? `pakketten staan op ${names}` : `${mismatched.value.length} van de ${compared.value.length} pakketten ${mismatched.value.length == 1 ? "staat" : "staan"} op ${names}`;
			});
			const localCarrier = computed(() => Boolean(advice.value?.lokale_vervoerder));
			const standsOut = computed(() => state.value == "ready" && (differs.value || localCarrier.value));
			const costs = computed(() => {
				const postnl = amount(advice.value?.postnl?.totaal);
				const smilda = amount(advice.value?.smilda?.kosten);
				return postnl != null && smilda != null ? {
					PostNL: postnl,
					Smilda: smilda
				} : null;
			});
			const headline = computed(() => {
				const carrier = advice.value?.advies;
				if (!carrier) return "";
				if (!differs.value) return `${carrier} blijft het advies`;
				const other = carrier == "PostNL" ? "Smilda" : "PostNL";
				const saving = costs.value ? costs.value[other] - costs.value[carrier] : 0;
				return saving > 0 ? `${carrier} is ${euro(saving)} goedkoper` : `Advies: verstuur met ${carrier}`;
			});
			const euroFormat = new Intl.NumberFormat("nl-NL", {
				style: "currency",
				currency: "EUR"
			});
			function euro(value) {
				return euroFormat.format(value);
			}
			function amount(value) {
				const number = typeof value == "string" ? Number(value.replace(",", ".")) : value;
				return typeof number == "number" && isFinite(number) ? number : null;
			}
			async function load() {
				await domReady();
				transport.value = getCurrentTransport();
				if (!isConfigured() || isStorePickup(transport.value)) {
					state.value = "hidden";
					return;
				}
				const destination = readDestination(getDeliveryAddressLines());
				const lines = shippingLines(getVerificationRows());
				if (!destination || lines.length == 0) {
					debug("No shipping advice asked: destination or products not readable.", {
						destination,
						lines
					});
					state.value = "hidden";
					return;
				}
				state.value = "loading";
				try {
					advice.value = await requestShippingAdvice(lines, destination, getSaleOrderReference() || safeOrderNumber());
					state.value = "ready";
				} catch (error) {
					failure.value = error instanceof Error ? error.message : String(error);
					state.value = "failed";
				}
			}
			function safeOrderNumber() {
				try {
					return getCurrentOrderNumber() ?? "";
				} catch {
					return "";
				}
			}
			function onSettingsSaved() {
				load();
			}
			let parcelObserver;
			function watchParcels() {
				const read = () => {
					const carriers = getParcelCarriers();
					if (JSON.stringify(carriers) != JSON.stringify(parcelCarriers.value)) parcelCarriers.value = carriers;
				};
				read();
				const container = document.querySelector(PARCEL_CONTAINER_SELECTOR);
				if (container) {
					parcelObserver = new MutationObserver(read);
					parcelObserver.observe(container, {
						childList: true,
						subtree: true
					});
				}
			}
			onMounted(() => {
				document.addEventListener(SETTINGS_SAVED_EVENT, onSettingsSaved);
				domReady().then(watchParcels);
				load();
			});
			onBeforeUnmount(() => {
				document.removeEventListener(SETTINGS_SAVED_EVENT, onSettingsSaved);
				parcelObserver?.disconnect();
			});
			return (_ctx, _cache) => {
				return standsOut.value && advice.value ? (openBlock(), createElementBlock("div", _hoisted_1$19, [_cache[1] || (_cache[1] = createBaseVNode("span", {
					class: "material-icons pse-advice-banner-icon",
					"aria-hidden": "true"
				}, "local_shipping", -1)), createBaseVNode("div", _hoisted_2$18, [
					createBaseVNode("p", _hoisted_3$13, [createTextVNode(toDisplayString(headline.value) + " ", 1), differs.value ? (openBlock(), createElementBlock("span", _hoisted_4$12, toDisplayString(against.value), 1)) : createCommentVNode("", true)]),
					advice.value.melding ? (openBlock(), createElementBlock("p", _hoisted_5$12, toDisplayString(advice.value.melding), 1)) : createCommentVNode("", true),
					localCarrier.value ? (openBlock(), createElementBlock("p", _hoisted_6$11, [..._cache[0] || (_cache[0] = [createBaseVNode("span", {
						class: "material-icons pse-advice-banner-flag-icon",
						"aria-hidden": "true"
					}, "priority_high", -1), createTextVNode(" Een artikel in deze order heeft een lokale vervoerder. ", -1)])])) : createCommentVNode("", true)
				])])) : state.value == "failed" ? (openBlock(), createElementBlock("p", _hoisted_7$10, [_cache[2] || (_cache[2] = createBaseVNode("span", {
					class: "material-icons pse-advice-quiet-icon",
					"aria-hidden": "true"
				}, "local_shipping", -1)), createTextVNode(" Geen verzendadvies: " + toDisplayString(failure.value), 1)])) : state.value == "ready" && advice.value?.advies ? (openBlock(), createElementBlock("p", _hoisted_8$9, [_cache[3] || (_cache[3] = createBaseVNode("span", {
					class: "material-icons pse-advice-quiet-icon",
					"aria-hidden": "true"
				}, "local_shipping", -1)), createBaseVNode("span", null, [createTextVNode(" Verzendadvies: " + toDisplayString(advice.value.advies) + ", zoals " + toDisplayString(onParcels.value ? "de pakketten" : "de reservering"), 1), advice.value.reden ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" · " + toDisplayString(advice.value.reden), 1)], 64)) : createCommentVNode("", true)])])) : state.value == "ready" && !advice.value?.advies && unknown.value.length ? (openBlock(), createElementBlock("p", _hoisted_9$9, [_cache[4] || (_cache[4] = createBaseVNode("span", {
					class: "material-icons pse-advice-quiet-icon",
					"aria-hidden": "true"
				}, "local_shipping", -1)), createTextVNode(" Geen verzendadvies: van " + toDisplayString(unknown.value.join(", ")) + " is geen maat bekend. ", 1)])) : createCommentVNode("", true);
			};
		}
	}), [["__scopeId", "data-v-efedbac6"]]);
	var _hoisted_1$18 = {
		key: 0,
		class: "pse-pickup-point-warning",
		role: "alert"
	};
	var _hoisted_2$17 = { class: "pse-pickup-point-warning-detail" };
	var PickupPointWarning_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "PickupPointWarning",
		setup(__props) {
			const transport = ref("");
			const parcelCarriers = ref([]);
			const onSmilda = computed(() => parcelCarriers.value.filter((parcel) => /smilda/i.test(`${parcel.provider} ${parcel.service}`)));
			const raised = computed(() => isPickupPoint(transport.value) && onSmilda.value.length > 0);
			const which = computed(() => {
				const total = parcelCarriers.value.length;
				const count = onSmilda.value.length;
				if (total == 1) return "Het pakket staat op Smilda.";
				return count == total ? "De pakketten staan op Smilda." : `${count} van de ${total} pakketten ${count == 1 ? "staat" : "staan"} op Smilda.`;
			});
			let parcelObserver;
			function watchParcels() {
				transport.value = getCurrentTransport();
				if (!isPickupPoint(transport.value)) return;
				const read = () => {
					const carriers = getParcelCarriers();
					if (JSON.stringify(carriers) != JSON.stringify(parcelCarriers.value)) parcelCarriers.value = carriers;
				};
				read();
				const container = document.querySelector(PARCEL_CONTAINER_SELECTOR);
				if (container) {
					parcelObserver = new MutationObserver(read);
					parcelObserver.observe(container, {
						childList: true,
						subtree: true
					});
				}
			}
			onMounted(() => {
				domReady().then(watchParcels);
			});
			onBeforeUnmount(() => {
				parcelObserver?.disconnect();
			});
			return (_ctx, _cache) => {
				return raised.value ? (openBlock(), createElementBlock("div", _hoisted_1$18, [_cache[1] || (_cache[1] = createBaseVNode("span", {
					class: "material-icons pse-pickup-point-warning-icon",
					"aria-hidden": "true"
				}, "warning", -1)), createBaseVNode("div", null, [_cache[0] || (_cache[0] = createBaseVNode("p", { class: "pse-pickup-point-warning-title" }, "Smilda levert niet bij een afhaalpunt", -1)), createBaseVNode("p", _hoisted_2$17, " Deze reservering gaat naar een afhaalpunt (" + toDisplayString(transport.value) + "). " + toDisplayString(which.value) + " Zet de vervoerder terug op PostNL. ", 1)])])) : createCommentVNode("", true);
			};
		}
	}), [["__scopeId", "data-v-27e8848c"]]);
	var _hoisted_1$17 = { class: "pse-image" };
	var _hoisted_2$16 = ["src"];
	var ImageModal_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ImageModal",
		props: { imageUrl: {} },
		emits: ["close"],
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createBlock(ModalShell_default, {
					title: "Productafbeelding",
					size: "lg",
					onClose: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("close"))
				}, {
					footer: withCtx(() => [createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn pse-dialog-btn-quiet",
						onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("close"))
					}, " Sluiten ")]),
					default: withCtx(() => [createBaseVNode("div", _hoisted_1$17, [createBaseVNode("img", {
						class: "pse-image-photo",
						src: __props.imageUrl,
						alt: ""
					}, null, 8, _hoisted_2$16)])]),
					_: 1
				});
			};
		}
	}), [["__scopeId", "data-v-367f2428"]]);
	var INSTRUCTIONS = [
		{
			title: "Bestelling nog niet compleet?",
			text: "Vermeld het vak waar je het product in legt in de Shopware notitie en vergeet niet op opslaan te klikken."
		},
		{
			title: "Geeft het product \"geen resultaat\"?",
			text: "Geef het aan de shiftleader voor controle."
		},
		{ text: "Krijg je bij het afhandelen van een order een foutmelding of geen label uit de printer? Vraag de shiftleader om hulp." },
		{ text: "Verpak steen, glas, breekbare en vloeibare producten altijd in een doos met opvulpapier en/of bubbelplastic." },
		{ text: "Controleer kleding met de kledingscanner op beveiligingstags." },
		{ text: "Haal de prijskaartjes van kleding." },
		{ text: "Je hebt recht op een kwartier en een half uur pauze per dag." }
	];
	var FLYER_REMINDER = "Denk om het toevoegen van de \"Bedankt voor je bestelling\" flyer!";
	function instructionsDue() {
		const loggedInAt = getCurrentUser()?.loggedInAt;
		return loggedInAt !== void 0 && _GM_getValue(STORAGE_KEYS.instructionsSeen, void 0) !== loggedInAt;
	}
	function markInstructionsSeen() {
		const loggedInAt = getCurrentUser()?.loggedInAt;
		if (loggedInAt !== void 0) _GM_setValue(STORAGE_KEYS.instructionsSeen, loggedInAt);
	}
	var PutWallError = class extends Error {};
	var TIMEOUT_MS$1 = 8e3;
	async function getReservationBins(reservationId) {
		return (await (await send(`reservations/${reservationId}/bins`, "GET")).json()).bins ?? [];
	}
	function claimBin(bin, claim) {
		return post(bin, "claim", claim);
	}
	function reportBinTracking(bin, reservationId, tracking, itemCount) {
		return post(bin, "tracking", {
			reservationId,
			tracking,
			itemCount
		});
	}
	function unclaimBin(bin, reservationId) {
		return post(bin, "unclaim", { reservationId });
	}
	async function post(bin, action, body) {
		await send(`bins/${encodeURIComponent(bin)}/${action}`, "POST", body, binLabel(bin));
		debug(`Put wall: ${action} ${bin}`, body);
	}
	async function send(route, method, body, subject = "het verzoek") {
		const base = Settings.putWallUrl.trim().replace(/\/+$/, "");
		if (!base || !Settings.putWallToken.trim()) throw new PutWallError("De sorteerwand is niet ingesteld op deze werkplek.");
		let response;
		try {
			response = await fetch(`${base}/api/plugin/${route}`, {
				method,
				headers: {
					"Authorization": `Bearer ${Settings.putWallToken.trim()}`,
					...body ? { "Content-Type": "application/json" } : {}
				},
				body: body ? JSON.stringify(body) : void 0,
				signal: AbortSignal.timeout(TIMEOUT_MS$1)
			});
		} catch (error) {
			console.error("Pack&Ship Extended could not reach the put wall.", error);
			throw new PutWallError("De sorteerwand is niet bereikbaar.");
		}
		if (response.ok) return response;
		const answer = await response.json().catch(() => null);
		throw new PutWallError(answer?.error ? withBinLabels(answer.error) : `De sorteerwand weigerde ${subject} (${response.status}).`);
	}
	var pickerStyle$1;
	function hideEnvironmentPicker() {
		setPickerStyle(`${ENVIRONMENT_SELECT_SELECTOR} { display: none !important; }`);
	}
	function setPickerStyle(rule) {
		if (!pickerStyle$1) {
			pickerStyle$1 = document.createElement("style");
			document.documentElement.append(pickerStyle$1);
		}
		pickerStyle$1.textContent = rule;
	}
	function showEnvironmentPicker() {
		setPickerStyle(`${ENVIRONMENT_SELECT_SELECTOR} { display: inline-block !important; }`);
	}
	function getEnvironmentSelect() {
		return document.querySelector(ENVIRONMENT_SELECT_SELECTOR);
	}
	function getEnvironmentOptions() {
		const select = getEnvironmentSelect();
		if (!select) return [];
		return Array.from(select.options).map((option) => ({
			id: Number(option.value),
			name: option.text.trim()
		})).filter((option) => option.id > 0 && option.name.length > 0);
	}
	function getEnvironmentName(environmentId) {
		return getEnvironmentOptions().find((option) => option.id == environmentId)?.name;
	}
	function lockEnvironmentPicker() {
		const select = getEnvironmentSelect();
		if (select) syncEnvironmentPicker(select, Settings.environmentId);
	}
	function applyConfiguredEnvironment() {
		const select = getEnvironmentSelect();
		if (!select) return;
		const configured = Settings.environmentId;
		syncEnvironmentPicker(select, configured);
		if (!(configured > 0)) return;
		if (Number(select.value) == configured) return;
		if (!Array.from(select.options).some((option) => Number(option.value) == configured)) {
			console.warn(`Configured environment (${configured}) is not offered by the portal, leaving the session as it is.`);
			return;
		}
		debug(`Applying configured environment (${configured}), was (${select.value}).`);
		select.value = String(configured);
		$(select).trigger("change");
	}
	async function switchSessionEnvironment(environmentId) {
		const form = document.querySelector(ENVIRONMENT_FORM_SELECTOR);
		if (!form) throw new Error("This page has no environment form to post.");
		const body = new URLSearchParams();
		for (const [name, value] of new FormData(form)) body.append(name, String(value));
		body.set("EnviromentId", String(environmentId));
		const response = await fetch(`${PACKING_PORTAL_URL}/Home/SetEnviroment`, {
			method: "POST",
			body
		});
		if (!response.ok) throw new Error(`The portal refused environment ${environmentId} (${response.status}).`);
		debug(`Session environment set to (${environmentId}) for this announcement.`);
	}
	var CVP_ENVIRONMENT_NAME = "INTG_CVP_BRIDGE_IMMEDIATE";
	function getSessionEnvironmentName(root = document) {
		if (root == document && Settings.environmentId > 0) return Settings.environmentName || getEnvironmentName(Settings.environmentId) || "";
		const select = root.querySelector(ENVIRONMENT_SELECT_SELECTOR);
		return (select?.querySelector("option[selected]") ?? select?.selectedOptions?.[0])?.textContent?.trim() ?? "";
	}
	function isCvpEnvironment(name) {
		return name.trim().toUpperCase() == CVP_ENVIRONMENT_NAME;
	}
	function isCvpStation() {
		return isCvpEnvironment(getSessionEnvironmentName());
	}
	function environmentLabel(environmentId) {
		if (Settings.environmentName) return Settings.environmentName;
		const name = getEnvironmentName(environmentId);
		if (name) {
			Settings.environmentName = name;
			Settings.save();
		}
		return name ?? `#${environmentId}`;
	}
	function syncEnvironmentPicker(select, environmentId) {
		const container = select.closest("form#selectEnviroment") ?? select.parentElement;
		if (!container) return;
		let label = container.querySelector(".pse-environment-locked");
		if (!(environmentId > 0)) {
			showEnvironmentPicker();
			label?.remove();
			return;
		}
		hideEnvironmentPicker();
		if (!label) {
			label = document.createElement("span");
			label.className = "pse-environment-locked";
			label.title = "Vastgezet in de Pack&Ship Extended instellingen";
			select.insertAdjacentElement("afterend", label);
		}
		label.textContent = environmentLabel(environmentId);
	}
	function getBinRecord(reservationId) {
		return _GM_getValue(binParcelsKey(reservationId), void 0);
	}
	function saveBinRecord(reservationId, record) {
		_GM_setValue(binParcelsKey(reservationId), record);
	}
	function clearBinRecord(reservationId) {
		_GM_deleteValue(binParcelsKey(reservationId));
	}
	function emptyRecord(reservationNumber) {
		return {
			reservationNumber,
			bins: [],
			parcels: [],
			printed: [],
			reported: [],
			declined: []
		};
	}
	var SCAN_INPUT$1 = "#productBarcode";
	var SCAN_BUTTON = "#verifyProduct";
	var BIN_TAB_CLASS = "pse-bin-tab";
	var BIN_CODE_CLASS = "pse-bin-code";
	var BIN_DIVIDER_CLASS = "pse-bin-divider";
	var BIN_HINT_CLASS = "pse-bin-hint";
	var SCAN_PLACEHOLDER = "Scan een artikel of bak";
	var BIN_CARD_CLASS = "pse-bin-card";
	var BIN_NOTE_CLASS = "pse-bin-note";
	var NEW_PARCEL_TIMEOUT_MS = 1e4;
	var HAND_BACK_RETRY_MS = 3e4;
	var RECHECK_PAUSE_MS = 250;
	var RECHECK_LIMIT = 20;
	function armBins() {
		if (!Settings.binsEnabled) return { busy: () => false };
		const reservationId = getCurrentReservationId();
		const reservationNumber = getCurrentReservationNumber();
		if (!reservationId || isMassCompleteReservation(reservationNumber)) return { busy: () => false };
		let adding = false;
		let looking = false;
		let announcing = false;
		const handingBack = new Map();
		const handBackFailedAt = new Map();
		let recheckQueued = false;
		let rechecks = 0;
		const record = () => getBinRecord(reservationId) ?? emptyRecord(reservationNumber);
		const takeBinScan = (event) => {
			const input = document.querySelector(SCAN_INPUT$1);
			const code = input?.value.trim().toUpperCase() ?? "";
			if (!BIN_CODE_PATTERN.test(code)) return;
			event.preventDefault();
			event.stopImmediatePropagation();
			input.value = "";
			addBin(code);
		};
		document.addEventListener("keypress", (event) => {
			if (event.key == "Enter" && event.target == document.querySelector(SCAN_INPUT$1)) takeBinScan(event);
		}, true);
		document.addEventListener("click", (event) => {
			if (event.target?.closest?.(SCAN_BUTTON)) takeBinScan(event);
		}, true);
		function readyForBins() {
			const missing = Settings.binsMissing();
			if (missing.length == 0) return true;
			playSound("warning");
			toast.error(`Bakken zijn nog niet ingesteld. Vul in bij Instellingen: ${missing.join(", ")}.`);
			return false;
		}
		async function addBin(code, automatic = false) {
			if (!readyForBins()) return;
			if (adding) {
				toast.info("Er wordt al een bak toegevoegd.");
				return;
			}
			await parcelAreaSettled();
			const existing = record().bins.find((entry) => entry.bin == code);
			if (existing) {
				if (getRenderedParcels().some((parcel) => parcel.id == existing.parcelId)) {
					showParcel(existing.parcelId);
					return;
				}
				await handBack(existing);
				if (record().bins.some((entry) => entry.bin == code)) {
					toast.error(`${binLabel(code)} hoort nog bij een pakket dat niet meer te zien is. Laad de pagina opnieuw.`);
					return;
				}
			}
			adding = true;
			setBusy(true);
			try {
				await claimBin(code, {
					reservationId: Number(reservationId),
					reservationNumber: Number(reservationNumber),
					orderReference: getCurrentOrderNumber() ?? "",
					customer: getCurrentCustomerName()
				});
			} catch (error) {
				adding = false;
				setBusy(false);
				playSound("warning");
				toast.error(error.message);
				return;
			}
			try {
				const parcelId = await createParcel();
				const current = record();
				current.bins.push({
					bin: code,
					parcelId
				});
				saveBinRecord(reservationId, current);
				debug(`Bin ${code} is parcel ${parcelId}`);
				decorate();
				showParcel(parcelId);
				playSound("success");
				toast.success(automatic ? `${binLabel(code)} hoort bij deze reservering en is toegevoegd. Scan wat erin gaat naar de CVP.` : `${binLabel(code)} toegevoegd. Scan wat erin gaat.`);
			} catch (error) {
				console.error("Pack&Ship Extended could not add a parcel for the bin.", error);
				playSound("error");
				toast.error(`Er kon geen pakket voor ${binLabel(code)} gemaakt worden.`);
				unclaimBin(code, Number(reservationId)).catch((unclaimError) => console.error("Pack&Ship Extended could not hand the bin back.", unclaimError));
			} finally {
				adding = false;
				setBusy(false);
				focusBarcodeInput(SCAN_INPUT$1);
			}
		}
		function decorate() {
			const tabs = document.querySelector(PARCEL_TABS_SELECTOR);
			if (!tabs || tabs.childElementCount == 0) return;
			const current = record();
			lookForDeletedBins(current);
			let divider = tabs.querySelector(`.${BIN_DIVIDER_CLASS}`);
			if (!divider) {
				divider = document.createElement("li");
				divider.className = `nav-item ${BIN_DIVIDER_CLASS}`;
				divider.setAttribute("role", "presentation");
				divider.textContent = "Bakken";
			}
			let hint = tabs.querySelector(`.${BIN_HINT_CLASS}`);
			if (!hint) {
				hint = document.createElement("li");
				hint.className = `nav-item ${BIN_HINT_CLASS}`;
				hint.setAttribute("role", "presentation");
				hint.innerHTML = "<span class=\"material-icons\" aria-hidden=\"true\">qr_code_scanner</span>Scan een bak om hem toe te voegen";
			}
			const input = document.querySelector(SCAN_INPUT$1);
			if (input && input.placeholder != SCAN_PLACEHOLDER) input.placeholder = SCAN_PLACEHOLDER;
			const binItems = current.bins.map((entry) => markBinTab(entry)).filter((item) => Boolean(item));
			const wanted = [
				divider,
				...binItems,
				hint
			];
			const tail = Array.from(tabs.children).slice(-wanted.length);
			if (wanted.some((item, index) => tail[index] != item)) tabs.append(...wanted);
			for (const entry of current.bins) markBinCard(entry);
		}
		function markBinTab(entry) {
			const tab = document.querySelector(`#parcel-nav-${entry.parcelId}`);
			if (!tab) return null;
			if (!tab.classList.contains(BIN_TAB_CLASS)) tab.classList.add(BIN_TAB_CLASS);
			if (!tab.querySelector(`.${BIN_CODE_CLASS}`)) {
				const code = document.createElement("span");
				code.className = BIN_CODE_CLASS;
				code.textContent = binLabel(entry.bin);
				tab.append(code);
			}
			return tab.closest("li");
		}
		function markBinCard(entry) {
			const card = document.querySelector(`#parcels-content-${entry.parcelId}`)?.querySelector(".card");
			const title = card?.querySelector(".card-header .card-title");
			if (!card || !title) return;
			if (!card.classList.contains(BIN_CARD_CLASS)) card.classList.add(BIN_CARD_CLASS);
			if (!card.querySelector(`.${BIN_NOTE_CLASS}`)) {
				const note = document.createElement("div");
				note.className = `card-text ${BIN_NOTE_CLASS}`;
				note.textContent = `${binLabel(entry.bin)} · label naar de CVP`;
				title.insertAdjacentElement("afterend", note);
			}
		}
		function lookForDeletedBins(current) {
			if (isRepairingParcelArea() || isParcelFormStale()) {
				if (!recheckQueued && rechecks < RECHECK_LIMIT) {
					recheckQueued = true;
					rechecks++;
					parcelAreaSettled().then(() => new Promise((resolve) => setTimeout(resolve, RECHECK_PAUSE_MS))).then(() => {
						recheckQueued = false;
						decorate();
					});
				}
				return;
			}
			rechecks = 0;
			const present = new Set(getRenderedParcels().map((parcel) => parcel.id));
			const now = performance.now();
			for (const entry of current.bins) {
				if (present.has(entry.parcelId) || handingBack.has(entry.bin)) continue;
				if (now - (handBackFailedAt.get(entry.bin) ?? -Infinity) < HAND_BACK_RETRY_MS) continue;
				handBack(entry);
			}
		}
		function handBack(entry) {
			const running = handingBack.get(entry.bin);
			if (running) return running;
			const work = (async () => {
				if (await parcelExists(entry.parcelId) !== false) return;
				debug(`Bin ${entry.bin} lost its parcel ${entry.parcelId}, handing it back`);
				try {
					await unclaimBin(entry.bin, Number(reservationId));
				} catch (error) {
					handBackFailedAt.set(entry.bin, performance.now());
					toast.error(`${binLabel(entry.bin)} kon niet vrijgegeven worden: ${error.message}`);
					return;
				}
				handBackFailedAt.delete(entry.bin);
				const current = record();
				current.bins = current.bins.filter((candidate) => candidate.bin != entry.bin);
				current.declined = [...new Set([...current.declined ?? [], entry.bin])];
				saveBinRecord(reservationId, current);
				toast.info(`${binLabel(entry.bin)} is weer vrij.`);
				decorate();
			})().finally(() => handingBack.delete(entry.bin));
			handingBack.set(entry.bin, work);
			return work;
		}
		const container = document.querySelector(PARCEL_CONTAINER_SELECTOR);
		if (container) {
			new MutationObserver(decorate).observe(container, {
				childList: true,
				subtree: true
			});
			decorate();
			adoptOrderBin();
		}
		async function adoptOrderBin() {
			if (Settings.binsMissing().length > 0 || isStorePickup()) return;
			let bins;
			looking = true;
			try {
				bins = await getReservationBins(Number(reservationId));
			} catch (error) {
				console.warn("Pack&Ship Extended could not ask the put wall for the order's bins.", error);
				return;
			} finally {
				looking = false;
			}
			const current = record();
			const known = new Set([...current.bins.map((entry) => entry.bin), ...current.declined ?? []]);
			for (const entry of bins) if (entry.source == "packship" && entry.state == "packing" && !known.has(entry.bin)) {
				playSound("warning");
				toast.error(`${binLabel(entry.bin)} is al voor deze reservering geclaimd op een andere werkplek.`);
			}
			if (current.bins.length > 0) return;
			const own = bins.find((entry) => entry.source == "wall" && (entry.state == "complete" || entry.state == "filling") && !known.has(entry.bin));
			if (own) {
				debug(`Reservation ${reservationNumber} came from the wall in ${own.bin}, adding it`);
				await addBin(own.bin, true);
			}
		}
		document.addEventListener("click", (event) => {
			const button = event.target?.closest?.("button");
			const announce = document.querySelector(PARCEL_CONTAINER_SELECTOR)?.querySelector(PARCELS_ANNOUNCE_BUTTON_SELECTOR);
			if (!button || button != announce || announcing) return;
			if (record().bins.length == 0) return;
			event.preventDefault();
			event.stopImmediatePropagation();
			if (!readyForBins()) return;
			setBusy(true);
			parcelAreaSettled().then(() => {
				const settled = record();
				const empty = settled.bins.filter((entry) => parcelHasItems(entry.parcelId) === false);
				if (empty.length > 0) {
					const names = empty.map((entry) => binLabel(entry.bin)).join(" en ");
					setBusy(false);
					playSound("warning");
					toast.error(`${names} ${empty.length == 1 ? "is" : "zijn"} leeg. Scan er iets in, of verwijder het pakket.`);
					return false;
				}
				settled.parcels = getRenderedParcels();
				saveBinRecord(reservationId, settled);
				return switchSessionEnvironment(Settings.noPrintEnvironmentId).then(() => true);
			}).then((go) => {
				if (!go) return;
				announcing = true;
				announce?.click();
			}).catch((error) => {
				console.error("Pack&Ship Extended could not switch to the NOPRINT environment.", error);
				setBusy(false);
				playSound("error");
				toast.error("Aanmelden is gestopt: de omgeving zonder printer kon niet gekozen worden.");
			});
		}, true);
		return { busy: () => adding || looking };
	}
	function showParcel(parcelId) {
		document.querySelector(`#parcel-nav-${parcelId}`)?.click();
	}
	async function createParcel() {
		await parcelAreaSettled();
		const before = new Set(getRenderedParcels().map((parcel) => parcel.id));
		const args = newParcelArguments();
		if (!args) throw new Error("The portal's add-parcel button is not on this page.");
		const query = new URLSearchParams({
			reservationId: args.reservationId,
			parcelServiceId: args.parcelServiceId,
			parcelServiceCarrierId: args.parcelServiceCarrierId,
			cashOnDelivery: args.cashOnDelivery
		});
		const created = await fetch(`${PACKING_PORTAL_URL}/Parcels/Create?${query}`);
		if (!created.ok) throw new Error(`Parcels/Create answered ${created.status}.`);
		const holder = document.createElement("div");
		holder.innerHTML = await created.text();
		const form = holder.querySelector("#parcelForm");
		if (!form) throw new Error("Parcels/Create served no parcel form.");
		const body = new URLSearchParams();
		for (const [name, value] of new FormData(form)) body.append(name, String(value));
		if (!body.get("GrossWeightGrams")) {
			const known = document.querySelector("input[name$='.GrossWeightGrams']")?.value;
			body.set("GrossWeightGrams", known || "1000");
		}
		const saved = await fetch(`${PACKING_PORTAL_URL}/Parcels/Edit`, {
			method: "POST",
			body
		});
		if (!saved.ok) throw new Error(`Parcels/Edit answered ${saved.status}.`);
		const appeared = waitForNewParcel(before);
		location.href = "javascript:void(refresh());";
		return appeared;
	}
	function waitForNewParcel(before) {
		const container = document.querySelector(PARCEL_CONTAINER_SELECTOR);
		return new Promise((resolve, reject) => {
			if (!container) {
				reject(new Error("There is no parcel area on this page."));
				return;
			}
			const observer = new MutationObserver(() => {
				const added = getRenderedParcels().find((parcel) => !before.has(parcel.id));
				if (added) {
					observer.disconnect();
					clearTimeout(timer);
					resolve(added.id);
				}
			});
			const timer = setTimeout(() => {
				observer.disconnect();
				reject(new Error("The new parcel did not appear."));
			}, NEW_PARCEL_TIMEOUT_MS);
			observer.observe(container, {
				childList: true,
				subtree: true
			});
		});
	}
	function newParcelArguments() {
		const match = (document.querySelector("#add-parcel")?.getAttribute("href") ?? "").match(/newParcel\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\w+)\s*\)/);
		if (!match) return null;
		return {
			reservationId: match[1],
			parcelServiceId: match[2],
			parcelServiceCarrierId: match[3],
			cashOnDelivery: match[4]
		};
	}
	var _hoisted_1$16 = { class: "pse-products" };
	var _hoisted_2$15 = { class: "pse-products-head" };
	var _hoisted_3$12 = ["href"];
	var _hoisted_4$11 = { class: "pse-products-card" };
	var _hoisted_5$11 = { class: "pse-table" };
	var _hoisted_6$10 = {
		key: 0,
		class: "pse-table-centre"
	};
	var _hoisted_7$9 = { key: 0 };
	var _hoisted_8$8 = { class: "pse-cell-description" };
	var _hoisted_9$8 = { class: "pse-cell-barcode" };
	var _hoisted_10$8 = { class: "pse-copy-cell" };
	var _hoisted_11$6 = { class: "pse-table-centre" };
	var _hoisted_12$5 = {
		key: 0,
		class: "material-icons pse-mark pse-mark-done"
	};
	var _hoisted_13$5 = {
		key: 1,
		class: "material-icons pse-mark pse-mark-open"
	};
	var _hoisted_14$4 = {
		key: 0,
		class: "pse-table-centre"
	};
	var _hoisted_15$3 = [
		"disabled",
		"title",
		"onClick"
	];
	var _hoisted_16$3 = {
		key: 0,
		class: "pse-slot-chip-label"
	};
	var _hoisted_17$3 = {
		key: 1,
		class: "pse-slot-chip-empty"
	};
	var _hoisted_18$3 = { class: "pse-table-right" };
	var _hoisted_19$3 = { class: "pse-actions" };
	var _hoisted_20$3 = ["disabled", "onClick"];
	var _hoisted_21$3 = ["src"];
	var _hoisted_22$3 = ["onClick"];
	var _hoisted_23$3 = ["src"];
	var _hoisted_24$3 = {
		key: 1,
		"aria-hidden": "true"
	};
	var SCAN_INPUT = "#productBarcode";
	var SOUND_TAIL_MS = 150;
	var ANNOUNCING_CLASS = "pse-announcing";
	var BIN_HOLD_MS = 400;
	var CreateParcelsPage_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "CreateParcelsPage",
		setup(__props) {
			const showRows = ref(false);
			const returning = window.location.hash == PARCELS_RETURN_HASH;
			const rows = ref(getVerificationRows());
			const parcelItems = ref(getParcelItems());
			const lines = computed(() => groupVerificationRows(rows.value, parcelItems.value));
			const showImageModal = ref(false);
			const imageModalUrl = ref("");
			const slotLine = ref();
			const showSlotPicker = computed(() => Boolean(slotLine.value));
			watchEffect(() => {
				slotStore.setSingleUnit(lines.value.length == 1 && lines.value[0].requiredQuantity == 1);
			});
			const perLineSlots = computed(() => slotStore.showSlots.value && (slotStore.scope.value == "line" || slotStore.hasLineSlots.value));
			function lineChipDisabled(barcode) {
				return !slotStore.ready.value || slotStore.saving.value || !slotStore.lineSlot(barcode) && !canAssignLines.value;
			}
			function lineChipTitle(barcode) {
				const current = slotStore.lineSlot(barcode);
				if (current) return `Staat in vak ${current}`;
				return canAssignLines.value ? "Kies een vak voor dit product" : "Deze werkplek zet één vak per order. Zet de instelling op 'een vak per productregel' om losse regels weg te zetten.";
			}
			const columnCount = computed(() => perLineSlots.value ? 6 : 5);
			function onPickSlot(slot) {
				const line = slotLine.value;
				slotLine.value = void 0;
				if (line) slotStore.setLineSlot(line.barcode, slot);
			}
			onMounted(() => {
				domReady().then(() => {
					if (rows.value.length == 0) rows.value = getVerificationRows();
					return returning ? void 0 : removeParcelItems();
				}).then(() => {
					updateVerifiedQuantities();
					showRows.value = true;
					armScanSounds();
					focusBarcodeInput(SCAN_INPUT);
					processAutoComplete();
					observeParcelContainer();
					keepParcelFormInStep();
					armFlyerReminder();
					bins = armBins();
				});
				setupSidebar();
				markParcelsLoading();
				domReady().then(mountShippingAdvice);
				watchScannerFocus();
				setLastOpenReservation({
					id: getCurrentReservationId(),
					number: getCurrentReservationNumber()
				});
			});
			function onClickAddProduct(barcode) {
				let barcodeInput = document.querySelector("#productBarcode");
				let scanButton = document.querySelector("#verifyProduct");
				barcodeInput.value = barcode;
				scanButton.click();
			}
			async function onClickShowImage(productEAN) {
				imageModalUrl.value = await getImageUri(productEAN);
				showImageModal.value = true;
			}
			function updateVerifiedQuantities() {
				parcelItems.value = getParcelItems();
				rows.value = getVerificationRows();
			}
			function observeParcelContainer() {
				const parcelContainerElement = document.querySelector("#ParcelsContainer");
				if (parcelContainerElement) new MutationObserver(() => {
					updateVerifiedQuantities();
					judgeScan();
					restoreScannerFocus();
					autoAnnounceParcels(parcelContainerElement);
				}).observe(parcelContainerElement, {
					attributes: true,
					childList: true,
					subtree: true
				});
			}
			let scanSoundsArmed = false;
			let lastCounts = new Map();
			let lastAlert = null;
			let soundPlayingUntil = 0;
			function armScanSounds() {
				lastCounts = countsByLine();
				lastAlert = document.querySelector("#ParcelsContainer #alert");
				scanSoundsArmed = !isMassCompleteReservation(getCurrentReservationNumber());
				if (scanSoundsArmed) warmUpAudio();
			}
			function noteSound(durationMs) {
				if (durationMs > 0) soundPlayingUntil = performance.now() + durationMs + SOUND_TAIL_MS;
			}
			function soundHoldMs() {
				return Math.max(0, soundPlayingUntil - performance.now());
			}
			function countsByLine() {
				return new Map(lines.value.map((line) => [line.key, line.verifiedQuantity]));
			}
			function judgeScan() {
				const counts = countsByLine();
				const alert = document.querySelector("#ParcelsContainer #alert");
				const previousCounts = lastCounts;
				const previousAlert = lastAlert;
				lastCounts = counts;
				lastAlert = alert;
				if (!scanSoundsArmed) return;
				if (alert && alert != previousAlert) {
					noteSound(playSound(alert.classList.contains("alert-danger") ? "error" : "warning"));
					return;
				}
				const grown = lines.value.filter((line) => line.verifiedQuantity > (previousCounts.get(line.key) ?? 0));
				if (grown.length == 0) return;
				const over = grown.some((line) => line.verifiedQuantity > line.requiredQuantity);
				debug(over ? "Scan went past the picked quantity" : "Scan landed", grown.map((line) => line.mainBarcode));
				noteSound(playSound(over ? "warning" : "success"));
			}
			function markParcelsLoading() {
				const container = document.querySelector("#ParcelsContainer");
				if (!container) return;
				const sync = () => {
					const group = document.querySelector(PARCEL_GROUP_SELECTOR);
					const tabs = document.querySelector(PARCEL_TABS_SELECTOR);
					if (!group) return;
					group.classList.toggle("pse-parcels-loading", !tabs || tabs.childElementCount == 0);
				};
				sync();
				new MutationObserver(sync).observe(container, {
					childList: true,
					subtree: true
				});
			}
			function mountShippingAdvice() {
				mountAboveParcels(PickupPointWarning_default, "pse-pickup-point-host");
				mountAboveParcels(ShippingAdviceBanner_default, "pse-advice-host");
			}
			function mountAboveParcels(component, hostClass) {
				const container = document.querySelector(PARCEL_CONTAINER_SELECTOR);
				if (!container || document.querySelector(`.${hostClass}`)) return;
				const { host } = mountApp(component, () => {});
				host.className = hostClass;
				const place = () => {
					if (container.contains(host)) return;
					document.querySelector(PARCEL_GROUP_SELECTOR)?.previousElementSibling?.insertAdjacentElement("beforebegin", host);
				};
				place();
				new MutationObserver(place).observe(container, {
					childList: true,
					subtree: true
				});
			}
			let focusedScanInput = null;
			function watchScannerFocus() {
				document.addEventListener("focusin", (event) => {
					if (event.target == document.querySelector(SCAN_INPUT)) focusedScanInput = event.target;
				});
			}
			function restoreScannerFocus() {
				if (!focusedScanInput || showImageModal.value || showSlotPicker.value) return;
				if (document.querySelector(SCAN_INPUT) == focusedScanInput) return;
				focusedScanInput = null;
				if (document.activeElement && document.activeElement != document.body) return;
				focusBarcodeInput(SCAN_INPUT);
			}
			function setupSidebar() {
				document.querySelector("#ReservationOverview")?.querySelector(":scope > div:nth-child(1)")?.classList.add("pse-portal-replaced");
				const column = getReservationSidebarColumn();
				if (!column) return;
				mountApp(ReservationSidebar_default, (host) => column.insertAdjacentElement("afterbegin", host), { showRaaplijst: true });
			}
			function armFlyerReminder() {
				setBusyNote(FLYER_REMINDER);
				document.addEventListener("click", (event) => {
					const button = event.target?.closest?.("button");
					const container = document.querySelector(PARCEL_CONTAINER_SELECTOR);
					if (button && button == container?.querySelector("div > div:nth-child(4) > div > button")) {
						setBusyNote(FLYER_REMINDER);
						document.body.classList.add(ANNOUNCING_CLASS);
					}
				}, true);
				let wasBusy = false;
				new MutationObserver(() => {
					const busy = document.body.classList.contains("busy");
					if (wasBusy && !busy) document.body.classList.remove(ANNOUNCING_CLASS);
					wasBusy = busy;
				}).observe(document.body, {
					attributes: true,
					attributeFilter: ["class"]
				});
			}
			let announceTimer;
			let bins = { busy: () => false };
			function autoAnnounceParcels(parcelContainerElement) {
				if (returning) return;
				if (!Settings.autoMasterSwitch && !isMassCompleteReservation(getCurrentReservationNumber())) return;
				const hold = Math.max(soundHoldMs(), bins.busy() ? BIN_HOLD_MS : 0);
				if (hold > 0) {
					if (announceTimer === void 0) announceTimer = setTimeout(() => {
						announceTimer = void 0;
						autoAnnounceParcels(parcelContainerElement);
					}, hold);
					return;
				}
				const announceButton = parcelContainerElement?.querySelector(PARCELS_ANNOUNCE_BUTTON_SELECTOR);
				if (!announceButton?.hasAttribute("disabled")) {
					announceButton?.click();
					debug("Announcing labels");
				}
			}
			function processAutoComplete() {
				if (returning) return;
				const orderNumber = getCurrentReservationNumber();
				if (isMassCompleteReservation(orderNumber)) {
					updateMassCompleteStatus({
						reservationNumber: orderNumber,
						status: MassCompleteStatus.started
					});
					debug("Mass complete started for reservation", orderNumber);
					lines.value.forEach((line) => {
						for (let i = line.verifiedQuantity; i < line.requiredQuantity; i++) {
							document.querySelector("#productBarcode").value = line.mainBarcode;
							document.querySelector("#verifyProduct").click();
						}
					});
				}
			}
			function countClass(required, collected) {
				if (required > 1 && required == collected) return "pse-count pse-count-resolved";
				if (required > 1 && collected == 0) return "pse-count pse-count-alert";
				if (required > 1 && collected > 0) return "pse-count pse-count-warn";
				return "pse-count";
			}
			async function removeParcelItems() {
				const removeButtons = Array.from(document.querySelectorAll("#button-addon2"));
				if (removeButtons.length > 0) {
					setBusy(true);
					for (let i = 0; i < removeButtons.length; i++) setTimeout(() => {
						setBusy(true);
						const parcelInfo = removeButtons.pop().onclick.toString().split("(").pop().split(")").shift().split(",");
						const amountControl = document.querySelector("#Items_" + parcelInfo[1] + "__Items_" + parcelInfo[2] + "__Amount");
						const activeControl = document.querySelector("#Items_" + parcelInfo[1] + "__Items_" + parcelInfo[2] + "__Active");
						amountControl.value = "0";
						activeControl.value = "True";
						location.href = "javascript:void(update());";
					}, i * 250);
					return new Promise((resolve) => setTimeout(resolve, 250 + removeButtons.length * 250));
				}
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [
					(openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal" }, {
						default: withCtx(() => [showImageModal.value && imageModalUrl.value ? (openBlock(), createBlock(ImageModal_default, {
							key: 0,
							"image-url": imageModalUrl.value,
							onClose: _cache[0] || (_cache[0] = ($event) => {
								showImageModal.value = false;
							})
						}, null, 8, ["image-url"])) : createCommentVNode("", true)]),
						_: 1
					})])),
					(openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal" }, {
						default: withCtx(() => [slotLine.value ? (openBlock(), createBlock(SlotPicker_default, {
							key: 0,
							subject: slotLine.value.description,
							current: unref(slotStore).lineSlot(slotLine.value.barcode),
							taken: unref(slotStore).takenBy(slotLine.value.barcode),
							onPick: onPickSlot,
							onClose: _cache[1] || (_cache[1] = ($event) => slotLine.value = void 0)
						}, null, 8, [
							"subject",
							"current",
							"taken"
						])) : createCommentVNode("", true)]),
						_: 1
					})])),
					createBaseVNode("section", _hoisted_1$16, [
						createBaseVNode("header", _hoisted_2$15, [_cache[3] || (_cache[3] = createBaseVNode("h2", { class: "pse-products-title" }, "Producten", -1)), createBaseVNode("a", {
							class: "pse-back",
							href: unref(PACKING_PORTAL_URL)
						}, [..._cache[2] || (_cache[2] = [createBaseVNode("span", {
							class: "material-icons pse-back-icon",
							"aria-hidden": "true"
						}, "chevron_left", -1), createTextVNode(" Nieuwe zoekopdracht ", -1)])], 8, _hoisted_3$12)]),
						createBaseVNode("div", _hoisted_4$11, [createBaseVNode("table", _hoisted_5$11, [createBaseVNode("thead", null, [createBaseVNode("tr", null, [
							_cache[4] || (_cache[4] = createBaseVNode("th", null, "Omschrijving", -1)),
							_cache[5] || (_cache[5] = createBaseVNode("th", null, "Hoofd barcode", -1)),
							_cache[6] || (_cache[6] = createBaseVNode("th", null, "Gescand", -1)),
							_cache[7] || (_cache[7] = createBaseVNode("th", { class: "pse-table-centre" }, "Verzameld", -1)),
							perLineSlots.value ? (openBlock(), createElementBlock("th", _hoisted_6$10, "Vak")) : createCommentVNode("", true),
							_cache[8] || (_cache[8] = createBaseVNode("th", { class: "pse-table-right" }, "Actie", -1))
						])]), showRows.value ? (openBlock(), createElementBlock("tbody", _hoisted_7$9, [(openBlock(true), createElementBlock(Fragment, null, renderList(lines.value, (product) => {
							return openBlock(), createElementBlock("tr", { key: product.key }, [
								createBaseVNode("td", _hoisted_8$8, toDisplayString(product.description), 1),
								createBaseVNode("td", _hoisted_9$8, [createBaseVNode("span", _hoisted_10$8, [createTextVNode(toDisplayString(product.mainBarcode) + " ", 1), createVNode(CopyButton_default, {
									value: product.mainBarcode,
									label: "Barcode"
								}, null, 8, ["value"])])]),
								createBaseVNode("td", null, [createBaseVNode("span", { class: normalizeClass(countClass(product.requiredQuantity, product.verifiedQuantity)) }, toDisplayString(product.verifiedQuantity) + " van " + toDisplayString(product.requiredQuantity), 3)]),
								createBaseVNode("td", _hoisted_11$6, [product.verifiedQuantity >= product.requiredQuantity ? (openBlock(), createElementBlock("span", _hoisted_12$5, "check_circle")) : (openBlock(), createElementBlock("span", _hoisted_13$5, "radio_button_unchecked"))]),
								perLineSlots.value ? (openBlock(), createElementBlock("td", _hoisted_14$4, [createBaseVNode("button", {
									type: "button",
									class: normalizeClass(["pse-slot-chip", { "is-empty": !unref(slotStore).lineSlot(product.mainBarcode) }]),
									disabled: lineChipDisabled(product.mainBarcode),
									title: lineChipTitle(product.mainBarcode),
									onClick: ($event) => slotLine.value = {
										barcode: product.mainBarcode,
										description: product.description
									}
								}, [unref(slotStore).lineSlot(product.mainBarcode) ? (openBlock(), createElementBlock("span", _hoisted_16$3, toDisplayString(unref(slotStore).lineSlot(product.mainBarcode)), 1)) : (openBlock(), createElementBlock("span", _hoisted_17$3, [..._cache[9] || (_cache[9] = [createBaseVNode("span", {
									class: "material-icons pse-slot-chip-empty-icon",
									"aria-hidden": "true"
								}, "add", -1), createTextVNode(" Vak ", -1)])]))], 10, _hoisted_15$3)])) : createCommentVNode("", true),
								createBaseVNode("td", _hoisted_18$3, [createBaseVNode("div", _hoisted_19$3, [createBaseVNode("button", {
									type: "button",
									class: "pse-action",
									title: "Product toevoegen",
									disabled: product.verifiedQuantity >= product.requiredQuantity,
									onClick: ($event) => onClickAddProduct(product.mainBarcode)
								}, [createBaseVNode("img", {
									src: unref(add_default),
									width: "18",
									height: "18",
									alt: "Toevoegen"
								}, null, 8, _hoisted_21$3)], 8, _hoisted_20$3), createBaseVNode("button", {
									type: "button",
									class: "pse-action pse-action-quiet",
									title: "Afbeelding tonen",
									onClick: ($event) => onClickShowImage(product.mainBarcode)
								}, [createBaseVNode("img", {
									src: unref(image_default),
									width: "18",
									height: "18",
									alt: "Afbeelding"
								}, null, 8, _hoisted_23$3)], 8, _hoisted_22$3)])])
							]);
						}), 128))])) : (openBlock(), createElementBlock("tbody", _hoisted_24$3, [(openBlock(true), createElementBlock(Fragment, null, renderList(lines.value, (line) => {
							return openBlock(), createElementBlock("tr", {
								key: line.key,
								class: "pse-skeleton-row"
							}, [(openBlock(true), createElementBlock(Fragment, null, renderList(columnCount.value, (cell) => {
								return openBlock(), createElementBlock("td", { key: cell }, [..._cache[10] || (_cache[10] = [createBaseVNode("span", { class: "pse-skeleton-cell" }, null, -1)])]);
							}), 128))]);
						}), 128))]))])]),
						_cache[11] || (_cache[11] = createBaseVNode("p", { class: "pse-products-hint" }, [createBaseVNode("span", {
							class: "material-icons pse-products-hint-icon",
							"aria-hidden": "true"
						}, "info"), createTextVNode(" Om producten te verzamelen, scan of voer de barcode in. ")], -1))
					])
				], 64);
			};
		}
	}), [["__scopeId", "data-v-5bb4d57c"]]);
	function standInForPortalPage(block) {
		const main = block.closest(MAIN_CONTENT_SELECTOR);
		if (!main) return () => {};
		const hidden = [];
		for (let node = block; node != main && node.parentElement; node = node.parentElement) for (const sibling of node.parentElement.children) {
			if (sibling == node || sibling.classList.contains("pse-portal-replaced")) continue;
			sibling.classList.add("pse-portal-replaced");
			hidden.push(sibling);
		}
		return () => {
			for (const element of hidden) element.classList.remove("pse-portal-replaced");
		};
	}
	var _hoisted_1$15 = { class: "pse-pickup-facts" };
	var PickupNotice_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "PickupNotice",
		props: {
			reservationNumber: {},
			customer: {},
			transport: {}
		},
		emits: ["confirm"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			return (_ctx, _cache) => {
				return openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(ModalShell_default, {
					title: "Afhalen in de winkel",
					size: "sm",
					dismissable: false
				}, {
					footer: withCtx(() => [createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn",
						onClick: _cache[0] || (_cache[0] = ($event) => emit("confirm"))
					}, " In het vak gezet ")]),
					default: withCtx(() => [_cache[4] || (_cache[4] = createBaseVNode("p", { class: "pse-pickup-lead" }, [
						createTextVNode(" Deze reservering wordt "),
						createBaseVNode("strong", null, "niet verzonden"),
						createTextVNode(". Zet de pakketten in het vak "),
						createBaseVNode("strong", null, "Afhalen in de winkel"),
						createTextVNode(". ")
					], -1)), createBaseVNode("dl", _hoisted_1$15, [
						__props.reservationNumber ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [_cache[1] || (_cache[1] = createBaseVNode("dt", null, "Reservering", -1)), createBaseVNode("dd", null, toDisplayString(__props.reservationNumber), 1)], 64)) : createCommentVNode("", true),
						__props.customer ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[2] || (_cache[2] = createBaseVNode("dt", null, "Klant", -1)), createBaseVNode("dd", null, toDisplayString(__props.customer), 1)], 64)) : createCommentVNode("", true),
						__props.transport ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [_cache[3] || (_cache[3] = createBaseVNode("dt", null, "Transport", -1)), createBaseVNode("dd", null, toDisplayString(__props.transport), 1)], 64)) : createCommentVNode("", true)
					])]),
					_: 1
				})]);
			};
		}
	}), [["__scopeId", "data-v-095d747a"]]);
	var _hoisted_1$14 = { class: "pse-bin-labels" };
	var _hoisted_2$14 = { class: "pse-bin-labels-list" };
	var _hoisted_3$11 = {
		class: "material-icons pse-bin-labels-icon",
		"aria-hidden": "true"
	};
	var _hoisted_4$10 = { class: "pse-bin-labels-text" };
	var _hoisted_5$10 = { class: "pse-bin-labels-name" };
	var _hoisted_6$9 = { class: "pse-bin-labels-status" };
	var BinLabelsPanel_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "BinLabelsPanel",
		props: {
			reservationId: {},
			parcels: {}
		},
		emits: ["done", "failed"],
		setup(__props, { emit: __emit }) {
			const props = __props;
			const emit = __emit;
			const lines = ref([]);
			const running = ref(false);
			const failed = computed(() => !running.value && lines.value.some((line) => line.state == "failed"));
			onMounted(run);
			async function run() {
				const record = getBinRecord(props.reservationId);
				if (!record) {
					emit("done");
					return;
				}
				running.value = true;
				lines.value = record.parcels.map((parcel) => ({
					parcelId: parcel.id,
					number: parcel.number,
					bin: record.bins.find((entry) => entry.parcelId == parcel.id)?.bin,
					state: "waiting"
				})).sort((a, b) => Number(Boolean(a.bin)) - Number(Boolean(b.bin)));
				if (lines.value.length == 0) lines.value = record.bins.map((entry) => ({
					parcelId: entry.parcelId,
					number: "",
					bin: entry.bin,
					state: "failed",
					error: "Niet bekend welk pakket dit is. Print het label via de ERP."
				}));
				for (const line of lines.value) {
					if (line.state == "failed") continue;
					const parcel = props.parcels.find((candidate) => candidate.number == line.number);
					if (!parcel?.barcode) {
						fail(line, "Dit pakket heeft geen barcode gekregen.");
						continue;
					}
					if (!record.printed.includes(line.parcelId)) {
						line.state = "printing";
						try {
							const environmentId = line.bin ? Settings.binWallEnvironmentId : Settings.environmentId;
							const { printer } = await printParcelLabel(props.reservationId, line.parcelId, environmentId);
							line.printer = printer;
							record.printed.push(line.parcelId);
							saveBinRecord(props.reservationId, record);
						} catch (error) {
							if (error instanceof ErpSignedOutError) erpStore.reportSignedOut();
							console.error("Pack&Ship Extended could not send a label.", error);
							fail(line, "Het label kon niet geprint worden.");
							continue;
						}
					}
					if (line.bin && !record.reported.includes(line.bin)) {
						line.state = "reporting";
						try {
							await reportBinTracking(line.bin, Number(props.reservationId), parcel.barcode, parcel.units);
							record.reported.push(line.bin);
							saveBinRecord(props.reservationId, record);
						} catch (error) {
							fail(line, error.message);
							continue;
						}
					}
					line.state = "done";
				}
				running.value = false;
				if (lines.value.every((line) => line.state == "done")) {
					clearBinRecord(props.reservationId);
					emit("done");
				} else {
					playSound("error");
					emit("failed");
				}
			}
			function fail(line, error) {
				line.state = "failed";
				line.error = error;
			}
			function name(line) {
				return line.bin ? binLabel(line.bin) : `Pakket ${line.number}`;
			}
			function status(line) {
				switch (line.state) {
					case "waiting": return "Wacht";
					case "printing": return "Label wordt geprint...";
					case "reporting": return "Wordt gemeld bij de sorteerwand...";
					case "done": return line.bin ? "Label bij de CVP, gemeld bij de sorteerwand" : line.printer ? `Geprint op ${line.printer}` : "Geprint";
					case "failed": return line.error ?? "Mislukt";
				}
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("section", _hoisted_1$14, [
					_cache[1] || (_cache[1] = createBaseVNode("h2", { class: "pse-bin-labels-title" }, "Labels", -1)),
					createBaseVNode("ul", _hoisted_2$14, [(openBlock(true), createElementBlock(Fragment, null, renderList(lines.value, (line) => {
						return openBlock(), createElementBlock("li", {
							key: line.parcelId,
							class: normalizeClass(["pse-bin-labels-line", [`is-${line.state}`, { "is-bin": line.bin }]])
						}, [createBaseVNode("span", _hoisted_3$11, toDisplayString(line.state == "done" ? "check_circle" : line.state == "failed" ? "error" : line.bin ? "shopping_basket" : "inventory_2"), 1), createBaseVNode("span", _hoisted_4$10, [createBaseVNode("span", _hoisted_5$10, toDisplayString(name(line)), 1), createBaseVNode("span", _hoisted_6$9, toDisplayString(status(line)), 1)])], 2);
					}), 128))]),
					failed.value ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "pse-done-button",
						onClick: _cache[0] || (_cache[0] = ($event) => run())
					}, " Opnieuw proberen ")) : createCommentVNode("", true)
				]);
			};
		}
	}), [["__scopeId", "data-v-d83aa205"]]);
	var _hoisted_1$13 = { class: "pse-done-layout" };
	var _hoisted_2$13 = {
		key: 0,
		class: "pse-done-side"
	};
	var _hoisted_3$10 = {
		key: 0,
		viewBox: "0 0 24 24",
		width: "30",
		height: "30",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "2.4",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	};
	var _hoisted_4$9 = {
		key: 1,
		viewBox: "0 0 24 24",
		width: "30",
		height: "30",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "2.4",
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	};
	var _hoisted_5$9 = {
		key: 2,
		class: "pse-done-spinner"
	};
	var _hoisted_6$8 = { class: "pse-done-title" };
	var _hoisted_7$8 = {
		key: 0,
		class: "pse-done-number pse-copy-cell"
	};
	var _hoisted_8$7 = {
		key: 1,
		class: "pse-done-failures"
	};
	var _hoisted_9$7 = {
		key: 0,
		class: "pse-done-failure-step"
	};
	var _hoisted_10$7 = {
		key: 1,
		class: "pse-done-failure-detail"
	};
	var _hoisted_11$5 = {
		key: 2,
		class: "pse-done-text"
	};
	var _hoisted_12$4 = {
		key: 3,
		class: "pse-done-text"
	};
	var _hoisted_13$4 = {
		key: 4,
		class: "pse-done-text"
	};
	var _hoisted_14$3 = {
		key: 5,
		class: "pse-done-text"
	};
	var _hoisted_15$2 = {
		key: 6,
		class: "pse-done-text"
	};
	var _hoisted_16$2 = {
		key: 7,
		class: "pse-done-flyer"
	};
	var _hoisted_17$2 = {
		key: 9,
		class: "pse-done-actions"
	};
	var _hoisted_18$2 = {
		key: 1,
		class: "pse-done-parcels-column"
	};
	var _hoisted_19$2 = {
		key: 0,
		class: "pse-done-parcels"
	};
	var _hoisted_20$2 = { class: "pse-done-parcel-name" };
	var _hoisted_21$2 = {
		key: 0,
		class: "pse-done-parcel-fields"
	};
	var _hoisted_22$2 = { class: "pse-copy-cell" };
	var _hoisted_23$2 = {
		key: 1,
		class: "pse-done-parcel-lines"
	};
	var _hoisted_24$2 = { class: "pse-done-parcel-amount" };
	var _hoisted_25$2 = { class: "pse-done-parcel-product" };
	var _hoisted_26$2 = { class: "pse-done-parcel-product-name" };
	var _hoisted_27$2 = {
		key: 0,
		class: "pse-done-parcel-barcode pse-copy-cell"
	};
	var CompletedPage_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "CompletedPage",
		props: { announced: { type: Boolean } },
		setup(__props) {
			slotStore.setSingleUnit(isSingleUnitOrder(getCachedProducts()));
			const props = __props;
			const replaced = ref(false);
			const finalizing = ref(false);
			const reservationNumber = ref("");
			const pickup = ref(false);
			const pickupTransport = ref("");
			const pickupCustomer = ref("");
			const failures = ref([]);
			const failed = computed(() => failures.value.length > 0);
			const detailed = computed(() => failed.value || props.announced);
			const heading = ref("");
			const parcelsUrl = ref("");
			const parcels = ref([]);
			const proceedLabel = ref("Afronden");
			const binLabels = ref(false);
			const binLabelsFailed = ref(false);
			const reservationId = ref("");
			const completedParcels = computed(() => parcels.value.map((parcel) => ({
				number: parcel.title.split("/")[0].trim(),
				barcode: parcel.fields.find((field) => isBarcode(field.label))?.value ?? "",
				units: parcel.lines.reduce((sum, line) => sum + (parseInt(line.amount, 10) || 0), 0)
			})));
			const root = useTemplateRef("root");
			let restorePortalPage = null;
			onMounted(() => {
				const container = document.querySelector(COMPLETED_CONTAINER_SELECTOR);
				if (!container) return;
				reservationNumber.value = readReservationNumber();
				proceedLabel.value = proceedButton()?.textContent?.trim() || proceedLabel.value;
				failures.value = readFailures(container);
				heading.value = document.querySelector("#ReservationContainer h3")?.textContent?.trim() ?? "";
				parcelsUrl.value = readParcelsUrl();
				parcels.value = readParcels(container);
				pickupTransport.value = getCurrentTransport();
				pickupCustomer.value = getCurrentCustomerName();
				const finished = {
					id: getCurrentReservationId(),
					number: getCurrentReservationNumber()
				};
				setLastCompletedReservation(finished);
				reservationId.value = finished.id;
				binLabels.value = !failed.value && !props.announced && Boolean(getBinRecord(finished.id)?.bins.length);
				recordCompletedReservation({
					...finished,
					completedAt: Date.now(),
					customer: getCurrentCustomerName(),
					parcels: parcels.value.length,
					failed: failed.value
				});
				updateAutoComplete();
				container.classList.add("pse-portal-replaced");
				if (root.value) restorePortalPage = standInForPortalPage(root.value);
				document.querySelector(VENDOR_BAND_LOGO_SELECTOR)?.closest(".row")?.classList.add("pse-portal-replaced");
				replaced.value = true;
				if (failed.value) playSound("error");
				pickup.value = !failed.value && !props.announced && isStorePickup(pickupTransport.value) && !isMassCompleteReservation(reservationNumber.value);
				if (pickup.value) playSound("warning");
				if (failed.value || props.announced || pickup.value || binLabels.value || !Settings.autoMasterSwitch) return;
				finalizing.value = true;
				afterReveal(() => afterPaint(finalize));
			});
			function readParcels(container) {
				return [...container.querySelectorAll(COMPLETED_PARCEL_SELECTOR)].map(readParcel);
			}
			function readParcel(card) {
				const titles = [...card.querySelectorAll(COMPLETED_PARCEL_TITLE_SELECTOR)];
				const fields = [...titles.slice(1), ...card.querySelectorAll(COMPLETED_PARCEL_FIELD_SELECTOR)].map((cell) => splitField(text(cell))).filter((field) => Boolean(field?.value));
				return {
					title: text(titles[0]),
					fields,
					lines: readParcelLines(card)
				};
			}
			function readParcelLines(card) {
				const lines = [];
				for (const row of card.querySelectorAll("table tr")) {
					if (row.querySelector("th")) continue;
					const cells = [...row.children];
					const first = text(cells[0]);
					const last = cells[cells.length - 1];
					const barcode = first.match(/\d{8,14}$/)?.[0] ?? "";
					lines.push({
						name: barcode ? first.slice(0, -barcode.length).trim() : first,
						barcode,
						amount: text(last) || last.querySelector("input")?.value || ""
					});
				}
				return lines;
			}
			function isBarcode(label) {
				return /barcode/i.test(label);
			}
			function splitField(value) {
				const separator = value.indexOf(":");
				if (separator < 0) return null;
				return {
					label: value.slice(0, separator).trim(),
					value: value.slice(separator + 1).trim()
				};
			}
			function text(element) {
				return (element?.textContent ?? "").replace(/\s+/g, " ").trim();
			}
			function readFailures(container) {
				const failures = [];
				for (const step of container.querySelectorAll(COMPLETED_STEP_SELECTOR)) {
					if (!step.querySelector(".material-icons.text-error")) continue;
					const detail = step.querySelector(COMPLETED_STEP_DETAIL_SELECTOR);
					failures.push({
						step: rowName(step, detail),
						detail: detail?.textContent?.trim() ?? ""
					});
				}
				return failures;
			}
			function rowName(step, detail) {
				const scope = (detail?.parentElement ?? step).cloneNode(true);
				for (const part of scope.querySelectorAll(`${COMPLETED_STEP_DETAIL_SELECTOR}, .material-icons`)) part.remove();
				return (scope.textContent ?? "").replace(/\s+/g, " ").trim();
			}
			function readParcelsUrl() {
				const reservationId = new URLSearchParams(window.location.search).get("reservationId");
				if (!reservationId) return "";
				return `${PACKING_PORTAL_URL}/Parcels?reservationId=${encodeURIComponent(reservationId)}&allowCashOnDelivery=False${PARCELS_RETURN_HASH}`;
			}
			function backToParcels() {
				if (!parcelsUrl.value) return;
				setBusy(true);
				window.location.href = parcelsUrl.value;
			}
			function readReservationNumber() {
				try {
					return getCurrentReservationNumber();
				} catch {
					return "";
				}
			}
			function proceedButton() {
				return document.querySelector("#ReservationContainer > div:nth-child(11) > div > button") ?? document.querySelector("#ReservationContainer button.btn-primary");
			}
			function finalize() {
				const button = proceedButton();
				if (!button) {
					console.error("Pack&Ship Extended could not find the button that finishes the reservation.");
					finalizing.value = false;
					replaced.value = false;
					document.querySelector(COMPLETED_CONTAINER_SELECTOR)?.classList.remove("pse-portal-replaced");
					restorePortalPage?.();
					restorePortalPage = null;
					return;
				}
				button.click();
			}
			function onBinLabelsDone() {
				binLabels.value = false;
				binLabelsFailed.value = false;
				if (!Settings.autoMasterSwitch || pickup.value) return;
				finalizing.value = true;
				afterPaint(finalize);
			}
			function finalizeWithoutLabels() {
				clearBinRecord(reservationId.value);
				finalize();
			}
			function confirmPickup() {
				pickup.value = false;
				if (!Settings.autoMasterSwitch || binLabels.value) return;
				finalizing.value = true;
				afterPaint(finalize);
			}
			function updateAutoComplete() {
				const orderNumber = getCurrentReservationNumber();
				if (!isMassCompleteReservation(orderNumber)) return;
				updateMassCompleteStatus({
					reservationNumber: orderNumber,
					status: failed.value ? MassCompleteStatus.failed : MassCompleteStatus.finished
				});
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", {
					ref_key: "root",
					ref: root
				}, [pickup.value ? (openBlock(), createBlock(PickupNotice_default, {
					key: 0,
					"reservation-number": reservationNumber.value,
					customer: pickupCustomer.value,
					transport: pickupTransport.value,
					onConfirm: _cache[0] || (_cache[0] = ($event) => confirmPickup())
				}, null, 8, [
					"reservation-number",
					"customer",
					"transport"
				])) : createCommentVNode("", true), replaced.value ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(["pse-done", {
						"is-failed": failed.value,
						"is-detailed": detailed.value
					}])
				}, [createBaseVNode("div", _hoisted_1$13, [
					detailed.value ? (openBlock(), createElementBlock("aside", _hoisted_2$13, [createVNode(ReservationSidebar_default)])) : createCommentVNode("", true),
					createBaseVNode("div", { class: normalizeClass(["pse-done-card", { "is-failed": failed.value }]) }, [
						createBaseVNode("span", {
							class: normalizeClass(["pse-done-mark", {
								"is-working": finalizing.value,
								"is-failed": failed.value
							}]),
							"aria-hidden": "true"
						}, [failed.value ? (openBlock(), createElementBlock("svg", _hoisted_3$10, [..._cache[7] || (_cache[7] = [
							createBaseVNode("path", { d: "M12 8v5" }, null, -1),
							createBaseVNode("path", { d: "M12 16.6v.1" }, null, -1),
							createBaseVNode("path", { d: "M10.3 3.9L2.6 17.2A2 2 0 004.3 20.2h15.4a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" }, null, -1)
						])])) : !finalizing.value ? (openBlock(), createElementBlock("svg", _hoisted_4$9, [..._cache[8] || (_cache[8] = [createBaseVNode("path", { d: "M5 12.5l4.5 4.5L19 7.5" }, null, -1)])])) : (openBlock(), createElementBlock("span", _hoisted_5$9))], 2),
						createBaseVNode("h1", _hoisted_6$8, toDisplayString(failed.value ? heading.value || "Reservering niet verzonden" : __props.announced ? "Pakket aangemeld" : "Reservering afgerond"), 1),
						reservationNumber.value ? (openBlock(), createElementBlock("p", _hoisted_7$8, [createTextVNode(toDisplayString(reservationNumber.value) + " ", 1), createVNode(CopyButton_default, {
							value: reservationNumber.value,
							label: `Reserveringsnummer ${reservationNumber.value}`
						}, null, 8, ["value", "label"])])) : createCommentVNode("", true),
						failed.value ? (openBlock(), createElementBlock("ul", _hoisted_8$7, [(openBlock(true), createElementBlock(Fragment, null, renderList(failures.value, (failure, index) => {
							return openBlock(), createElementBlock("li", {
								class: "pse-done-failure",
								key: index
							}, [failure.step ? (openBlock(), createElementBlock("span", _hoisted_9$7, toDisplayString(failure.step), 1)) : createCommentVNode("", true), failure.detail ? (openBlock(), createElementBlock("span", _hoisted_10$7, toDisplayString(failure.detail), 1)) : createCommentVNode("", true)]);
						}), 128))])) : createCommentVNode("", true),
						failed.value ? (openBlock(), createElementBlock("p", _hoisted_11$5, " De pakketten zijn niet aangemeld. Ga terug naar de pakketten om het opnieuw te proberen. ")) : __props.announced ? (openBlock(), createElementBlock("p", _hoisted_12$4, " Het label is geprint en het pakket is aangemeld. De reservering was al afgerond en blijft dat. ")) : binLabels.value ? (openBlock(), createElementBlock("p", _hoisted_13$4, " De pakketten zijn aangemeld. De labels gaan nu naar hun printer: de bakken naar de CVP. ")) : finalizing.value ? (openBlock(), createElementBlock("p", _hoisted_14$3, " Wordt afgesloten en gaat terug naar zoeken... ")) : (openBlock(), createElementBlock("p", _hoisted_15$2, " De pakketten zijn aangemeld. Sluit de reservering af om verder te gaan. ")),
						!failed.value && !__props.announced ? (openBlock(), createElementBlock("p", _hoisted_16$2, toDisplayString(unref(FLYER_REMINDER)), 1)) : createCommentVNode("", true),
						binLabels.value ? (openBlock(), createBlock(BinLabelsPanel_default, {
							key: 8,
							"reservation-id": reservationId.value,
							parcels: completedParcels.value,
							onDone: _cache[1] || (_cache[1] = ($event) => onBinLabelsDone()),
							onFailed: _cache[2] || (_cache[2] = ($event) => binLabelsFailed.value = true)
						}, null, 8, ["reservation-id", "parcels"])) : createCommentVNode("", true),
						failed.value ? (openBlock(), createElementBlock("div", _hoisted_17$2, [parcelsUrl.value ? (openBlock(), createElementBlock("button", {
							key: 0,
							type: "button",
							class: "pse-done-button",
							onClick: _cache[3] || (_cache[3] = ($event) => backToParcels())
						}, " Terug naar pakketten ")) : createCommentVNode("", true), createBaseVNode("button", {
							type: "button",
							class: "pse-done-button is-quiet",
							onClick: _cache[4] || (_cache[4] = ($event) => finalize())
						}, toDisplayString(proceedLabel.value), 1)])) : binLabels.value && binLabelsFailed.value ? (openBlock(), createElementBlock("button", {
							key: 10,
							type: "button",
							class: "pse-done-button is-quiet",
							onClick: _cache[5] || (_cache[5] = ($event) => finalizeWithoutLabels())
						}, toDisplayString(proceedLabel.value), 1)) : !finalizing.value && !binLabels.value ? (openBlock(), createElementBlock("button", {
							key: 11,
							type: "button",
							class: "pse-done-button",
							onClick: _cache[6] || (_cache[6] = ($event) => finalize())
						}, toDisplayString(proceedLabel.value), 1)) : createCommentVNode("", true)
					], 2),
					detailed.value ? (openBlock(), createElementBlock("aside", _hoisted_18$2, [parcels.value.length ? (openBlock(), createElementBlock("section", _hoisted_19$2, [_cache[9] || (_cache[9] = createBaseVNode("h2", { class: "pse-done-parcels-title" }, "Pakketten", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(parcels.value, (parcel, index) => {
						return openBlock(), createElementBlock("article", {
							class: "pse-done-parcel",
							key: index
						}, [
							createBaseVNode("h3", _hoisted_20$2, toDisplayString(parcel.title), 1),
							parcel.fields.length ? (openBlock(), createElementBlock("dl", _hoisted_21$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(parcel.fields, (field) => {
								return openBlock(), createElementBlock(Fragment, { key: field.label }, [createBaseVNode("dt", null, toDisplayString(field.label), 1), createBaseVNode("dd", null, [createBaseVNode("span", _hoisted_22$2, [createTextVNode(toDisplayString(field.value) + " ", 1), isBarcode(field.label) ? (openBlock(), createBlock(CopyButton_default, {
									key: 0,
									value: field.value,
									label: field.label
								}, null, 8, ["value", "label"])) : createCommentVNode("", true)])])], 64);
							}), 128))])) : createCommentVNode("", true),
							parcel.lines.length ? (openBlock(), createElementBlock("ul", _hoisted_23$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(parcel.lines, (line, lineIndex) => {
								return openBlock(), createElementBlock("li", { key: lineIndex }, [createBaseVNode("span", _hoisted_24$2, toDisplayString(line.amount) + "×", 1), createBaseVNode("span", _hoisted_25$2, [createBaseVNode("span", _hoisted_26$2, toDisplayString(line.name), 1), line.barcode ? (openBlock(), createElementBlock("span", _hoisted_27$2, [createTextVNode(toDisplayString(line.barcode) + " ", 1), createVNode(CopyButton_default, {
									value: line.barcode,
									label: "Barcode"
								}, null, 8, ["value"])])) : createCommentVNode("", true)])]);
							}), 128))])) : createCommentVNode("", true)
						]);
					}), 128))])) : createCommentVNode("", true)])) : createCommentVNode("", true)
				])], 2)) : createCommentVNode("", true)], 512);
			};
		}
	}), [["__scopeId", "data-v-2834e9d3"]]);
	var _hoisted_1$12 = { class: "pse-products" };
	var _hoisted_2$12 = { class: "pse-products-card" };
	var _hoisted_3$9 = { class: "pse-table" };
	var _hoisted_4$8 = { class: "pse-cell-description" };
	var _hoisted_5$8 = { class: "pse-cell-barcode" };
	var _hoisted_6$7 = { class: "pse-copy-cell" };
	var _hoisted_7$7 = { class: "pse-cell-quantity" };
	var _hoisted_8$6 = { class: "pse-table-right" };
	var _hoisted_9$6 = { class: "pse-actions" };
	var _hoisted_10$6 = ["onClick"];
	var _hoisted_11$4 = ["src"];
	var ReservationProducts_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ReservationProducts",
		props: { products: {} },
		setup(__props) {
			const showImageModal = ref(false);
			const imageModalUrl = ref("");
			async function onClickShowImage(productEAN) {
				imageModalUrl.value = await getImageUri(productEAN);
				showImageModal.value = true;
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [(openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal" }, {
					default: withCtx(() => [showImageModal.value && imageModalUrl.value ? (openBlock(), createBlock(ImageModal_default, {
						key: 0,
						"image-url": imageModalUrl.value,
						onClose: _cache[0] || (_cache[0] = ($event) => showImageModal.value = false)
					}, null, 8, ["image-url"])) : createCommentVNode("", true)]),
					_: 1
				})])), createBaseVNode("section", _hoisted_1$12, [_cache[2] || (_cache[2] = createBaseVNode("header", { class: "pse-products-head" }, [createBaseVNode("h2", { class: "pse-products-title" }, "Producten"), createBaseVNode("span", { class: "pse-products-note" }, "Uit de eerdere verwerking")], -1)), createBaseVNode("div", _hoisted_2$12, [createBaseVNode("table", _hoisted_3$9, [_cache[1] || (_cache[1] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [
					createBaseVNode("th", null, "Omschrijving"),
					createBaseVNode("th", null, "Hoofd barcode"),
					createBaseVNode("th", null, "Aantal"),
					createBaseVNode("th", { class: "pse-table-right" }, "Actie")
				])], -1)), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.products, (product) => {
					return openBlock(), createElementBlock("tr", { key: product.itemId }, [
						createBaseVNode("td", _hoisted_4$8, toDisplayString(product.description), 1),
						createBaseVNode("td", _hoisted_5$8, [createBaseVNode("span", _hoisted_6$7, [createTextVNode(toDisplayString(product.mainBarcode) + " ", 1), createVNode(CopyButton_default, {
							value: product.mainBarcode,
							label: "Barcode"
						}, null, 8, ["value"])])]),
						createBaseVNode("td", _hoisted_7$7, toDisplayString(product.requiredQuantity), 1),
						createBaseVNode("td", _hoisted_8$6, [createBaseVNode("div", _hoisted_9$6, [createBaseVNode("button", {
							type: "button",
							class: "pse-action pse-action-quiet",
							title: "Afbeelding tonen",
							onClick: ($event) => onClickShowImage(product.mainBarcode)
						}, [createBaseVNode("img", {
							src: unref(image_default),
							width: "18",
							height: "18",
							alt: "Afbeelding"
						}, null, 8, _hoisted_11$4)], 8, _hoisted_10$6)])])
					]);
				}), 128))])])])])], 64);
			};
		}
	}), [["__scopeId", "data-v-77facacc"]]);
	var _hoisted_1$11 = { class: "pse-back-row" };
	var _hoisted_2$11 = ["href"];
	var BackLink_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "BackLink",
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$11, [createBaseVNode("a", {
					class: "pse-back",
					href: unref(PACKING_PORTAL_URL)
				}, [..._cache[0] || (_cache[0] = [createBaseVNode("span", {
					class: "material-icons pse-back-icon",
					"aria-hidden": "true"
				}, "chevron_left", -1), createTextVNode(" Nieuwe zoekopdracht ", -1)])], 8, _hoisted_2$11)]);
			};
		}
	}), [["__scopeId", "data-v-29aa4ab2"]]);
	var _hoisted_1$10 = ["disabled", "title"];
	var _hoisted_2$10 = {
		key: 0,
		class: "pse-reprint-spinner",
		"aria-hidden": "true"
	};
	var _hoisted_3$8 = {
		key: 1,
		class: "material-icons pse-reprint-icon",
		"aria-hidden": "true"
	};
	var ParcelLabelButton_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ParcelLabelButton",
		props: {
			reservationId: {},
			parcel: {}
		},
		setup(__props) {
			const props = __props;
			const printing = ref(false);
			const configured = computed(() => Settings.environmentId > 0);
			async function reprint() {
				if (printing.value || !configured.value) return;
				printing.value = true;
				await reprintParcel(props.reservationId, props.parcel);
				printing.value = false;
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("button", {
					type: "button",
					class: "pse-reprint",
					disabled: printing.value || !configured.value,
					title: configured.value ? `Print het etiket van pakket ${__props.parcel.barcode} opnieuw` : "Stel eerst de omgeving van deze werkplek in bij Instellingen",
					onClick: _cache[0] || (_cache[0] = ($event) => reprint())
				}, [printing.value ? (openBlock(), createElementBlock("span", _hoisted_2$10)) : (openBlock(), createElementBlock("span", _hoisted_3$8, "print")), createTextVNode(" " + toDisplayString(printing.value ? "Printen..." : "Etiket opnieuw"), 1)], 8, _hoisted_1$10);
			};
		}
	}), [["__scopeId", "data-v-7ce2449e"]]);
	var AddParcelsPage_default = defineComponent({
		__name: "AddParcelsPage",
		setup(__props) {
			slotStore.setSingleUnit(isSingleUnitOrder(cachedProducts()));
			mountSidebar();
			mountPickupPointWarning();
			mountProducts();
			mountParcelLabels();
			mountBackLink();
			function mountParcelLabels() {
				const reservationId = readReservationId();
				const found = getParcelContainer();
				if (!reservationId || !found) {
					debug("No parcel container on this page to offer a reprint from.");
					return;
				}
				const container = found;
				let mounted = [];
				let placing = false;
				const observer = new MutationObserver(() => place());
				function place() {
					if (placing) return;
					placing = true;
					observer.disconnect();
					try {
						mounted = mounted.filter((entry) => {
							if (entry.host.isConnected) return true;
							entry.app.unmount();
							return false;
						});
						const parcels = getReservationParcels(container);
						for (const pane of Array.from(container.querySelectorAll(PARCEL_PANE_SELECTOR))) {
							if (pane.querySelector(`.pse-reprint`)) continue;
							const parcelId = pane.id.slice(PARCEL_PANE_PREFIX.length);
							const parcel = parcels.find((candidate) => candidate.id == parcelId);
							if (!parcel?.barcode) continue;
							const heading = pane.querySelector(PARCEL_BARCODE_HEADING_SELECTOR);
							if (!heading) continue;
							heading.classList.add(PARCEL_BARCODE_HEADING_CLASS);
							mounted.push(mountApp(ParcelLabelButton_default, (host) => heading.append(host), {
								reservationId,
								parcel
							}));
						}
					} finally {
						observer.observe(container, {
							childList: true,
							subtree: true
						});
						placing = false;
					}
				}
				place();
			}
			function readReservationId() {
				try {
					return getCurrentReservationId();
				} catch (error) {
					debug("No reservation id on the add-parcels page.", error);
					return "";
				}
			}
			function mountSidebar() {
				const column = getReservationSidebarColumn();
				if (!column) return;
				mountApp(ReservationSidebar_default, (host) => column.insertAdjacentElement("afterbegin", host));
			}
			function mountPickupPointWarning() {
				const column = getParcelContainerParent();
				if (!column) return;
				mountApp(PickupPointWarning_default, (host) => column.insertAdjacentElement("afterbegin", host));
			}
			function mountProducts() {
				const products = cachedProducts();
				if (!products?.length) {
					debug("No cached products for this reservation; the list is left out.");
					return;
				}
				const column = getParcelContainerParent();
				if (!column) return;
				mountApp(ReservationProducts_default, (host) => column.insertAdjacentElement("afterbegin", host), { products });
			}
			function mountBackLink() {
				document.querySelector("#ReservationOverview > div:nth-child(1)")?.classList.add("pse-portal-replaced");
				const column = getParcelContainerParent();
				if (!column) return;
				mountApp(BackLink_default, (host) => column.insertAdjacentElement("afterbegin", host));
			}
			function cachedProducts() {
				return getCachedProducts();
			}
			return (_ctx, _cache) => {
				return null;
			};
		}
	});
	var WARNING_MS = 6e4;
	function warningMs() {
		return Math.min(WARNING_MS, timeoutMs() / 2);
	}
	var TICK_MS = 1e3;
	var WRITE_EVERY_MS = 5e3;
	var idleState = reactive({
		warning: false,
		secondsLeft: 0
	});
	var ticker;
	var lastWrite = 0;
	var listening = false;
	var started = false;
	var massCompleteSeenAt = 0;
	var MASS_COMPLETE_HOLD_MS = 15 * 6e4;
	var ACTIVITY_EVENTS = [
		"pointerdown",
		"keydown",
		"wheel",
		"touchstart"
	];
	function startIdleLogout() {
		started = true;
		noteActivity(true);
		if (!listening) {
			for (const event of ACTIVITY_EVENTS) document.addEventListener(event, () => noteActivity(), {
				capture: true,
				passive: true
			});
			document.addEventListener("visibilitychange", () => {
				if (!document.hidden) noteActivity();
			});
			listening = true;
		}
		restart();
	}
	function restartIdleLogout() {
		restart();
	}
	function restart() {
		clearInterval(ticker);
		ticker = void 0;
		if (!started) return;
		idleState.warning = false;
		if (timeoutMs() <= 0) return;
		debug(`Idle logout armed at ${Settings.idleLogoutSeconds} seconds.`);
		ticker = setInterval(tick, TICK_MS);
		tick();
	}
	function timeoutMs() {
		const seconds = Number(Settings.idleLogoutSeconds);
		return seconds > 0 ? seconds * 1e3 : 0;
	}
	function noteActivity(force = false) {
		const now = Date.now();
		if (!force && !idleState.warning && now - lastWrite < WRITE_EVERY_MS) return;
		lastWrite = now;
		_GM_setValue(STORAGE_KEYS.idleActivity, now);
		idleState.warning = false;
	}
	function lastActivity() {
		return _GM_getValue(STORAGE_KEYS.idleActivity, 0) || Date.now();
	}
	function tick() {
		const timeout = timeoutMs();
		if (timeout <= 0) return;
		if (massCompleteRunning()) {
			massCompleteSeenAt = massCompleteSeenAt || Date.now();
			if (Date.now() - massCompleteSeenAt < MASS_COMPLETE_HOLD_MS) {
				noteActivity(true);
				return;
			}
			debug("A mass complete run has been marked as running for too long to be one; ignoring it.");
		} else massCompleteSeenAt = 0;
		const remaining = timeout - (Date.now() - lastActivity());
		if (remaining <= 0) {
			logOut();
			return;
		}
		idleState.warning = remaining <= warningMs();
		idleState.secondsLeft = Math.ceil(remaining / 1e3);
	}
	function massCompleteRunning() {
		return _GM_listValues().filter((key) => key.startsWith(STORAGE_KEYS.massCompleteEntryPrefix)).some((key) => _GM_getValue(key, MassCompleteStatus.idle) == MassCompleteStatus.started);
	}
	function logOut() {
		clearInterval(ticker);
		ticker = void 0;
		idleState.warning = false;
		Promise.race([erpLogout(), new Promise((resolve) => setTimeout(resolve, ERP_LOGOUT_BUDGET_MS))]).then(signOutOfPortal);
	}
	var ERP_LOGOUT_BUDGET_MS = 3e3;
	function signOutOfPortal() {
		const form = document.querySelector("form[action*=\"Logout\"]");
		if (form) {
			debug("Idle timeout reached, signing out.");
			_GM_setValue(STORAGE_KEYS.pendingLogout, false);
			postLogout(form);
			return;
		}
		debug("Idle timeout reached with no logout form on the page; signing out on the next one.");
		_GM_setValue(STORAGE_KEYS.pendingLogout, true);
		window.location.assign(PACKING_PORTAL_URL);
	}
	function clearPendingLogout() {
		if (_GM_getValue(STORAGE_KEYS.pendingLogout, false)) {
			debug("Dropping a held-over sign-out: the session it was for has ended.");
			_GM_setValue(STORAGE_KEYS.pendingLogout, false);
		}
	}
	function completePendingLogout() {
		if (!_GM_getValue(STORAGE_KEYS.pendingLogout, false)) return false;
		const form = document.querySelector("form[action*=\"Logout\"]");
		if (!form) return false;
		_GM_setValue(STORAGE_KEYS.pendingLogout, false);
		debug("Carrying out the sign-out that was held over from the previous page.");
		postLogout(form);
		return true;
	}
	async function postLogout(form) {
		try {
			const response = await fetch(form.action, {
				method: "POST",
				credentials: "same-origin",
				body: new URLSearchParams(new FormData(form))
			});
			if (!response.ok) debug(`The portal answered the sign-out with ${response.status}; the session was already over.`);
		} catch (error) {
			debug("The sign-out could not be posted.", error);
		}
		window.location.assign(PACKING_PORTAL_URL);
	}
	function guardLogoutForm() {
		document.addEventListener("submit", (event) => {
			const form = event.target;
			if (!(form instanceof HTMLFormElement) || !/Logout/i.test(form.getAttribute("action") ?? "")) return;
			event.preventDefault();
			postLogout(form);
		});
	}
	var kampeerhal_roden_default = "data:image/svg+xml,%3csvg%20width='211'%20height='50'%20viewBox='0%200%20211%2050'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M24.412%2035.6565V11.098L41.6909%2043.6364L24.412%2035.6565ZM22.0017%200.496094L19.282%201.47322L22.4577%207.45001L0%2049.7435L24.0863%2038.6205L48.1725%2049.7435L25.6985%207.43372L28.8579%201.48951L26.1382%200.528665L24.0863%204.40462L22.018%200.512379L22.0017%200.496094Z'%20fill='%23689F69'/%3e%3cpath%20d='M69.7016%2023.3452C69.7831%2023.4592%2069.8156%2023.5569%2069.8156%2023.6546C69.8156%2023.7686%2069.7342%2023.8337%2069.5551%2023.8337H65.4511C65.1417%2023.8337%2064.9788%2023.6872%2064.7834%2023.3777L61.2332%2017.9547L59.6372%2019.8438V23.3777C59.6372%2023.6872%2059.4743%2023.8337%2059.1649%2023.8337H55.9404C55.6309%2023.8337%2055.4844%2023.6709%2055.4844%2023.3777V8.50907C55.4844%208.21593%2055.6635%208.03679%2055.9404%208.03679H59.1323C59.3278%208.03679%2059.6535%208.23222%2059.6535%208.50907V14.3393L64.3111%208.37879C64.5717%208.06936%2064.702%208.02051%2065.1091%208.02051H69.0013C69.1642%208.02051%2069.2619%208.08565%2069.2619%208.21593C69.2619%208.31365%2069.2131%208.41136%2069.1316%208.52536L63.904%2014.7627L69.7016%2023.3289V23.3452Z'%20fill='%23689F69'/%3e%3cpath%20d='M80.1247%2017.8731L78.3822%2013.0363L76.6885%2017.8731H80.1247ZM76.4279%208.5089C76.5419%208.18319%2076.7699%208.03662%2077.0956%208.03662H79.7339C80.0433%208.03662%2080.2713%208.19948%2080.3853%208.5089L86.2807%2023.3776C86.3132%2023.4753%2086.3295%2023.5404%2086.3295%2023.6056C86.3295%2023.7684%2086.1992%2023.8499%2085.9712%2023.8499H82.7467C82.421%2023.8499%2082.2093%2023.687%2082.1116%2023.3776L81.3624%2021.293H75.4671L74.7342%2023.3776C74.6365%2023.687%2074.4248%2023.8499%2074.0828%2023.8499H70.8583C70.614%2023.8499%2070.5%2023.7684%2070.5%2023.6056C70.5%2023.5567%2070.5163%2023.4916%2070.5651%2023.3776L76.4279%208.5089Z'%20fill='%23689F69'/%3e%3cpath%20d='M91.5576%2023.3937C91.525%2023.7194%2091.3947%2023.866%2091.0853%2023.866H88.0073C87.6816%2023.866%2087.5025%2023.7194%2087.535%2023.3937L89.1473%208.52501C89.1799%208.1993%2089.3102%208.05273%2089.6196%208.05273H93.4141C93.691%208.05273%2093.7561%208.16673%2093.8864%208.52501L96.8341%2018.0846L99.7817%208.52501C99.8957%208.16673%2099.9772%208.05273%20100.254%208.05273H104.032C104.342%208.05273%20104.472%208.21559%20104.505%208.52501L106.117%2023.3937C106.149%2023.7031%20105.97%2023.866%20105.645%2023.866H102.567C102.257%2023.866%20102.127%2023.7194%20102.094%2023.3937L101.215%2015.0392L98.6906%2023.3611C98.5603%2023.7683%2098.4789%2023.8497%2098.1532%2023.8497H95.4661C95.1567%2023.8497%2095.0427%2023.752%2094.9287%2023.3611L92.437%2014.8275L91.525%2023.3937H91.5576Z'%20fill='%23689F69'/%3e%3cpath%20d='M112.646%2014.9743H114.974C116%2014.9743%20116.636%2014.1274%20116.636%2013.1992C116.636%2012.336%20115.984%2011.424%20114.974%2011.424H112.646V14.9743ZM108.477%208.52521C108.477%208.23207%20108.672%208.05293%20108.933%208.05293H115.87C118.72%207.98779%20120.919%2010.6423%20120.87%2013.2317C120.919%2015.7886%20118.769%2018.3942%20115.952%2018.3454H112.646V23.3939C112.646%2023.7033%20112.483%2023.8662%20112.157%2023.8662H108.949C108.639%2023.8662%20108.493%2023.7033%20108.493%2023.3939V8.50893L108.477%208.52521Z'%20fill='%23689F69'/%3e%3cpath%20d='M137.809%208.5089C137.809%208.18319%20137.971%208.03662%20138.281%208.03662H149.046C149.355%208.03662%20149.518%208.19948%20149.518%208.5089V11.2449C149.518%2011.5543%20149.355%2011.7171%20149.046%2011.7171H141.994V15.5442H145.756C146.098%2015.5442%20146.293%2015.7071%20146.293%2016.0328V18.2314C146.293%2018.5408%20146.114%2018.7036%20145.756%2018.7036H141.994V20.2182H149.241C149.567%2020.2182%20149.73%2020.3648%20149.73%2020.6905V23.4101C149.73%2023.7196%20149.567%2023.8824%20149.241%2023.8824H138.281C137.971%2023.8824%20137.809%2023.7196%20137.809%2023.4101V8.5089Z'%20fill='%23689F69'/%3e%3cpath%20d='M155.935%2015.1858H158.329C159.436%2015.1858%20160.25%2014.2575%20160.25%2013.2641C160.25%2012.2707%20159.404%2011.3261%20158.329%2011.3261H155.935V15.1858ZM151.766%208.50872C151.766%208.24815%20151.928%208.03644%20152.222%208.03644H159.387C162.335%207.95501%20164.566%2010.691%20164.517%2013.3455C164.517%2014.1761%20164.289%2014.9904%20163.801%2015.7721C163.312%2016.5538%20162.693%2017.2052%20161.895%2017.6938L164.989%2023.3774C164.989%2023.3774%20165.038%2023.5077%20165.038%2023.5728C165.038%2023.7194%20164.924%2023.8497%20164.713%2023.8497H160.82C160.511%2023.8497%20160.413%2023.7682%20160.234%2023.41L157.677%2018.5895H155.935V23.3774C155.935%2023.6868%20155.772%2023.8497%20155.462%2023.8497H152.222C151.912%2023.8497%20151.766%2023.6868%20151.766%2023.3774V8.50872Z'%20fill='%23689F69'/%3e%3cpath%20d='M170.933%2019.7459V23.3776C170.933%2023.687%20170.77%2023.8499%20170.412%2023.8499H167.236C166.927%2023.8499%20166.764%2023.687%20166.764%2023.3776V8.5089C166.764%208.24833%20166.927%208.03662%20167.236%208.03662H170.477C170.721%208.03662%20170.933%208.15062%20170.933%208.49261V15.984H176.356V8.5089C176.356%208.24833%20176.535%208.03662%20176.828%208.03662H180.069C180.297%208.03662%20180.525%208.15062%20180.525%208.49261V23.3939C180.525%2023.7033%20180.362%2023.8661%20180.004%2023.8661H176.828C176.519%2023.8661%20176.356%2023.7033%20176.356%2023.3939V19.7622H170.933V19.7459Z'%20fill='%23689F69'/%3e%3cpath%20d='M192.136%2017.8731L190.394%2013.0363L188.7%2017.8731H192.136ZM188.44%208.5089C188.554%208.18319%20188.782%208.03662%20189.107%208.03662H191.746C192.055%208.03662%20192.267%208.19948%20192.397%208.5089L198.292%2023.3776C198.325%2023.4753%20198.341%2023.5404%20198.341%2023.6056C198.341%2023.7684%20198.211%2023.8499%20197.983%2023.8499H194.758C194.433%2023.8499%20194.221%2023.687%20194.123%2023.3776L193.374%2021.293H187.479L186.746%2023.3776C186.648%2023.687%20186.437%2023.8499%20186.095%2023.8499H182.87C182.626%2023.8499%20182.512%2023.7684%20182.512%2023.6056C182.512%2023.5567%20182.528%2023.4916%20182.577%2023.3776L188.44%208.5089Z'%20fill='%23689F69'/%3e%3cpath%20d='M199.791%208.5089C199.791%208.21576%20199.986%208.03662%20200.247%208.03662H203.488C203.797%208.03662%20203.96%208.19948%20203.96%208.5089V20.0716H209.953C210.263%2020.0716%20210.425%2020.2182%20210.425%2020.5439V23.3776C210.425%2023.687%20210.263%2023.8499%20209.953%2023.8499H200.247C199.938%2023.8499%20199.791%2023.687%20199.791%2023.3776V8.5089Z'%20fill='%23689F69'/%3e%3cpath%20d='M59.7023%2036.3411H62.0963C63.22%2036.3411%2064.018%2035.4128%2064.018%2034.4194C64.018%2033.4259%2063.1711%2032.4814%2062.0963%2032.4814H59.7023V36.3411ZM55.5332%2029.664C55.5332%2029.4034%2055.6961%2029.1917%2055.9892%2029.1917H63.1711C66.1188%2029.1103%2068.3336%2031.8463%2068.301%2034.5008C68.301%2035.3314%2068.0568%2036.1456%2067.5845%2036.9273C67.0959%2037.709%2066.4771%2038.3605%2065.6791%2038.849L68.7733%2044.5327C68.7733%2044.5327%2068.8222%2044.663%2068.8222%2044.7281C68.8222%2044.8747%2068.7082%2045.0049%2068.4965%2045.0049H64.6042C64.2948%2045.0049%2064.1971%2044.9235%2064.018%2044.5652L61.4611%2039.7447H59.7186V44.5327C59.7186%2044.8421%2059.5557%2045.0049%2059.2463%2045.0049H56.0055C55.6961%2045.0049%2055.5495%2044.8421%2055.5495%2044.5327V29.664H55.5332Z'%20fill='%23689F69'/%3e%3cpath%20d='M78.023%2041.3243C80.3519%2041.3731%2082.1758%2039.4026%2082.127%2037.1063C82.1758%2034.7938%2080.3519%2032.8395%2078.023%2032.8884C75.7105%2032.8395%2073.8702%2034.7938%2073.9191%2037.1063C73.8702%2039.4188%2075.7268%2041.3731%2078.023%2041.3243ZM70.8737%2033.0186C71.6065%2031.7809%2072.6162%2030.7875%2073.8865%2030.0547C75.1568%2029.3218%2076.5248%2028.9473%2078.023%2028.9473C79.5213%2028.9473%2080.8893%2029.3218%2082.1596%2030.0547C83.4298%2030.7875%2084.4232%2031.7809%2085.1724%2033.0186C85.9215%2034.2726%2086.2961%2035.6243%2086.2961%2037.1063C86.2961%2038.5883%2085.9215%2039.94%2085.1724%2041.1777C84.4232%2042.4317%2083.4298%2043.4251%2082.1596%2044.1416C80.8893%2044.8745%2079.5213%2045.2491%2078.023%2045.2491C76.5248%2045.2491%2075.1568%2044.8745%2073.8865%2044.1416C72.6162%2043.4251%2071.6065%2042.4317%2070.8737%2041.1777C70.1246%2039.94%2069.75%2038.5883%2069.75%2037.1063C69.75%2035.6243%2070.1246%2034.2726%2070.8737%2033.0186Z'%20fill='%23689F69'/%3e%3cpath%20d='M94.211%2032.9534H92.6964V41.2264H94.211C96.5398%2041.2753%2098.4615%2039.3373%2098.4289%2037.1062C98.4778%2034.8588%2096.5561%2032.9208%2094.211%2032.9534ZM88.5273%2029.6637C88.5273%2029.338%2088.6902%2029.1914%2088.9996%2029.1914H94.6181C95.9535%2029.1914%2097.2401%2029.5497%2098.4778%2030.25C99.7155%2030.9665%20100.725%2031.9437%20101.491%2033.1488C102.256%2034.3702%20102.631%2035.6893%20102.631%2037.1062C102.631%2038.523%20102.272%2039.777%20101.556%2040.9821C100.839%2042.1872%2099.8621%2043.1644%2098.6406%2043.8972C97.4192%2044.6464%2096.0675%2045.0046%2094.6344%2045.0046H89.0159C88.7065%2045.0046%2088.5436%2044.8418%2088.5436%2044.5324V29.6637H88.5273Z'%20fill='%23689F69'/%3e%3cpath%20d='M123.64%2044.5324C123.64%2044.8418%20123.461%2045.0046%20123.102%2045.0046H120.089C119.78%2045.0046%20119.617%2044.8581%20119.617%2044.5324V29.6637C119.617%2029.4031%20119.78%2029.1914%20120.089%2029.1914H123.591C123.9%2029.1914%20124.161%2029.3543%20124.356%2029.6637L129.779%2038.295V29.6637C129.779%2029.4031%20129.942%2029.1914%20130.268%2029.1914H133.281C133.525%2029.1914%20133.818%2029.4031%20133.818%2029.6637V44.5324C133.818%2044.8418%20133.639%2045.0046%20133.281%2045.0046H130.121C129.796%2045.0046%20129.535%2044.8581%20129.34%2044.5324L123.656%2035.3148V44.5324H123.64Z'%20fill='%23689F69'/%3e%3cpath%20d='M105.023%2029.7945C105.023%2029.4688%20105.186%2029.3223%20105.496%2029.3223H116.26C116.57%2029.3223%20116.733%2029.4851%20116.733%2029.7945V32.5305C116.733%2032.8399%20116.57%2033.0028%20116.26%2033.0028H109.209V36.8299H112.971C113.313%2036.8299%20113.508%2036.9927%20113.508%2037.3185V39.517C113.508%2039.8264%20113.329%2039.9893%20112.971%2039.9893H109.209V41.5038H116.456C116.782%2041.5038%20116.944%2041.6504%20116.944%2041.9761V44.6958C116.944%2045.0052%20116.782%2045.1681%20116.456%2045.1681H105.496C105.186%2045.1681%20105.023%2045.0052%20105.023%2044.6958V29.8271V29.7945Z'%20fill='%23689F69'/%3e%3cpath%20d='M123.166%208.5089C123.166%208.18319%20123.329%208.03662%20123.638%208.03662H134.403C134.712%208.03662%20134.875%208.19948%20134.875%208.5089V11.2449C134.875%2011.5543%20134.712%2011.7171%20134.403%2011.7171H127.351V15.5442H131.113C131.455%2015.5442%20131.651%2015.7071%20131.651%2016.0328V18.2314C131.651%2018.5408%20131.472%2018.7036%20131.113%2018.7036H127.351V20.2182H134.598C134.924%2020.2182%20135.087%2020.3648%20135.087%2020.6905V23.4101C135.087%2023.7196%20134.924%2023.8824%20134.598%2023.8824H123.638C123.329%2023.8824%20123.166%2023.7196%20123.166%2023.4101V8.5089Z'%20fill='%23689F69'/%3e%3c/svg%3e";
	var _hoisted_1$9 = { class: "pse-header" };
	var _hoisted_2$9 = { class: "pse-header-inner" };
	var _hoisted_3$7 = ["href"];
	var _hoisted_4$7 = ["src"];
	var _hoisted_5$7 = ["src"];
	var Header_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "Header",
		props: { linked: {
			type: Boolean,
			default: true
		} },
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("header", _hoisted_1$9, [createBaseVNode("div", _hoisted_2$9, [__props.linked ? (openBlock(), createElementBlock("a", {
					key: 0,
					class: "pse-header-link",
					href: unref(PACKING_PORTAL_URL),
					title: "Nieuwe zoekopdracht"
				}, [createBaseVNode("img", {
					class: "pse-header-logo",
					src: unref(kampeerhal_roden_default),
					alt: "Kampeerhal Roden"
				}, null, 8, _hoisted_4$7)], 8, _hoisted_3$7)) : (openBlock(), createElementBlock("img", {
					key: 1,
					class: "pse-header-logo",
					src: unref(kampeerhal_roden_default),
					alt: "Kampeerhal Roden"
				}, null, 8, _hoisted_5$7))])]);
			};
		}
	}), [["__scopeId", "data-v-895c5c8c"]]);
	var package_default = {
		name: "pack-ship-extended",
		"private": true,
		version: "1.1.10",
		type: "module",
		scripts: {
			"dev": "vite",
			"build": "vue-tsc -b && vite build",
			"preview": "vite preview",
			"version": "npm run build && node build/stage-artefacts.mjs && git add pack-ship-extended.user.js pack-ship-extended.user.css"
		},
		dependencies: {
			"@types/jquery": "^4.0.0",
			"vue": "^3.5.34"
		},
		devDependencies: {
			"@types/node": "^26.4.1",
			"@vitejs/plugin-vue": "^6.0.6",
			"typescript": "^6.0.3",
			"vite": "^8.0.11",
			"vite-plugin-monkey": "^8.0.0",
			"vue-tsc": "^3.2.8"
		}
	};
	function getKnownUpdate() {
		const cached = _GM_getValue(STORAGE_KEYS.updateCheck);
		return cached?.version && isNewer(cached.version, package_default.version) ? {
			version: cached.version,
			url: UPDATE_INSTALL_URL
		} : void 0;
	}
	async function checkForUpdate(force = false) {
		const cached = _GM_getValue(STORAGE_KEYS.updateCheck);
		if (!force && cached && Date.now() - cached.checkedAt < 36e5) return getKnownUpdate();
		try {
			const version = (await fetchMetadata()).match(/@version\s+(\S+)/)?.[1];
			if (!version) throw new Error("The published metadata block declares no version.");
			_GM_setValue(STORAGE_KEYS.updateCheck, {
				checkedAt: Date.now(),
				version
			});
			debug(`Greasy Fork has ${version}, this workplace runs ${package_default.version}.`);
		} catch (error) {
			debug("Could not check for an update:", error);
		}
		return getKnownUpdate();
	}
	function fetchMetadata() {
		return new Promise((resolve, reject) => {
			_GM_xmlhttpRequest({
				method: "GET",
				url: GREASYFORK_META_URL,
				timeout: 1e4,
				onload: (response) => response.status == 200 ? resolve(response.responseText) : reject(new Error(`Greasy Fork answered ${response.status}`)),
				onerror: () => reject(new Error("The request failed.")),
				ontimeout: () => reject(new Error("The request timed out."))
			});
		});
	}
	function isNewer(candidate, current) {
		const parts = (version) => version.split(".").map((part) => parseInt(part) || 0);
		const left = parts(candidate);
		const right = parts(current);
		for (let index = 0; index < Math.max(left.length, right.length); index++) {
			const difference = (left[index] ?? 0) - (right[index] ?? 0);
			if (difference != 0) return difference > 0;
		}
		return false;
	}
	var _hoisted_1$8 = { class: "pse-settings-switch" };
	var _hoisted_2$8 = { class: "pse-settings-switch" };
	var _hoisted_3$6 = { class: "pse-settings-field" };
	var _hoisted_4$6 = ["disabled"];
	var _hoisted_5$6 = ["value"];
	var _hoisted_6$6 = { class: "pse-settings-field" };
	var _hoisted_7$6 = { class: "pse-settings-field" };
	var _hoisted_8$5 = ["value"];
	var _hoisted_9$5 = { class: "pse-settings-group" };
	var _hoisted_10$5 = { class: "pse-settings-switch pse-settings-switch-compact" };
	var _hoisted_11$3 = ["onUpdate:modelValue"];
	var _hoisted_12$3 = { class: "pse-settings-switch-text" };
	var _hoisted_13$3 = { class: "pse-settings-switch-title" };
	var _hoisted_14$2 = { class: "pse-dialog-hint" };
	var _hoisted_15$1 = ["title", "onClick"];
	var _hoisted_16$1 = { class: "pse-settings-group" };
	var _hoisted_17$1 = { class: "pse-settings-switch pse-settings-switch-compact" };
	var _hoisted_18$1 = { class: "pse-settings-field" };
	var _hoisted_19$1 = ["disabled"];
	var _hoisted_20$1 = ["value"];
	var _hoisted_21$1 = { class: "pse-settings-field" };
	var _hoisted_22$1 = ["disabled"];
	var _hoisted_23$1 = ["value"];
	var _hoisted_24$1 = { class: "pse-settings-field" };
	var _hoisted_25$1 = { class: "pse-settings-field" };
	var _hoisted_26$1 = { class: "pse-settings-group" };
	var _hoisted_27$1 = { class: "pse-settings-field" };
	var _hoisted_28$1 = { class: "pse-dialog-hint" };
	var _hoisted_29$1 = { class: "pse-settings-field" };
	var _hoisted_30$1 = ["value"];
	var _hoisted_31$1 = { class: "pse-settings-group" };
	var _hoisted_32$1 = { class: "pse-settings-field" };
	var _hoisted_33$1 = { class: "pse-settings-field" };
	var _hoisted_34$1 = { class: "pse-settings-group" };
	var _hoisted_35$1 = { class: "pse-settings-field" };
	var _hoisted_36$1 = { class: "pse-settings-field" };
	var _hoisted_37$1 = { class: "pse-settings-group" };
	var _hoisted_38$1 = { class: "pse-settings-field" };
	var _hoisted_39$1 = ["href"];
	var _hoisted_40$1 = { class: "pse-dialog-hint" };
	var _hoisted_41 = {
		key: 0,
		class: "pse-dialog-hint pse-settings-update-status"
	};
	var SettingsModal_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "SettingsModal",
		emits: ["close", "save"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			const SOUNDS = [
				{
					kind: "success",
					title: "Scan gelukt",
					hint: "Twee korte tonen omhoog. Het product is aan het pakket toegevoegd."
				},
				{
					kind: "warning",
					title: "Scan klopt niet",
					hint: "Twee piepjes. De barcode hoort niet bij deze reservering, of het product is één keer te veel gescand."
				},
				{
					kind: "error",
					title: "Fout in het proces",
					hint: "Eén lage, dalende zoemer. De aanmelding bij de vervoerder is geweigerd of een stap is mislukt."
				}
			];
			const soundSwitches = ref({
				success: Settings.soundSuccess,
				warning: Settings.soundWarning,
				error: Settings.soundError
			});
			const environmentOptions = getEnvironmentOptions();
			const masterSwitch = ref(Settings.autoMasterSwitch);
			const showCompletedHistory = ref(Settings.showCompletedHistory);
			const environmentId = ref(Settings.environmentId);
			const slotScope = ref(Settings.slotScope);
			const idleLogoutSeconds = ref(Settings.idleLogoutSeconds);
			const binsEnabled = ref(Settings.binsEnabled);
			const noPrintEnvironmentId = ref(Settings.noPrintEnvironmentId);
			const binWallEnvironmentId = ref(Settings.binWallEnvironmentId);
			const putWallUrl = ref(Settings.putWallUrl);
			const putWallToken = ref(Settings.putWallToken);
			const cvpBridgeUrl = ref(Settings.cvpBridgeUrl);
			const cvpMaxUnits = ref(Settings.cvpMaxUnits);
			const shippingAdviceUser = ref(Settings.shippingAdviceUser);
			const shippingAdvicePassword = ref(Settings.shippingAdvicePassword);
			const CVP_MAX_UNITS = [
				1,
				2,
				3,
				4,
				5,
				6,
				8,
				10,
				15,
				20
			];
			const IDLE_TIMES = [
				{
					seconds: 0,
					label: "Uit -- nooit automatisch uitloggen"
				},
				{
					seconds: 300,
					label: "Na 5 minuten"
				},
				{
					seconds: 600,
					label: "Na 10 minuten"
				},
				{
					seconds: 900,
					label: "Na 15 minuten"
				},
				{
					seconds: 1800,
					label: "Na 30 minuten"
				},
				{
					seconds: 3600,
					label: "Na een uur"
				}
			];
			const credentials = getCredentials();
			const clientId = ref(credentials.clientId);
			const clientSecret = ref(credentials.clientSecret);
			const updateStatus = ref("");
			const checking = ref(false);
			async function onCheckForUpdate() {
				checking.value = true;
				updateStatus.value = "";
				const available = await checkForUpdate(true);
				checking.value = false;
				updateStatus.value = available ? `Versie ${available.version} is beschikbaar.` : `Deze werkplek draait de nieuwste versie (${package_default.version}).`;
			}
			function save() {
				Settings.autoMasterSwitch = masterSwitch.value;
				Settings.environmentId = Number(environmentId.value);
				Settings.environmentName = environmentOptions.find((option) => option.id == Number(environmentId.value))?.name ?? "";
				Settings.soundSuccess = soundSwitches.value.success;
				Settings.soundWarning = soundSwitches.value.warning;
				Settings.soundError = soundSwitches.value.error;
				Settings.showCompletedHistory = showCompletedHistory.value;
				Settings.slotScope = slotScope.value;
				Settings.idleLogoutSeconds = Number(idleLogoutSeconds.value);
				Settings.binsEnabled = binsEnabled.value;
				Settings.noPrintEnvironmentId = Number(noPrintEnvironmentId.value);
				Settings.binWallEnvironmentId = Number(binWallEnvironmentId.value);
				Settings.putWallUrl = putWallUrl.value.trim();
				Settings.putWallToken = putWallToken.value.trim();
				Settings.cvpBridgeUrl = cvpBridgeUrl.value.trim();
				Settings.cvpMaxUnits = Number(cvpMaxUnits.value);
				Settings.shippingAdviceUser = shippingAdviceUser.value.trim();
				Settings.shippingAdvicePassword = shippingAdvicePassword.value;
				Settings.save();
				document.dispatchEvent(new CustomEvent(SETTINGS_SAVED_EVENT));
				setCredentials({
					clientId: clientId.value,
					clientSecret: clientSecret.value
				});
				restartIdleLogout();
				applyConfiguredEnvironment();
				emit("save");
				emit("close");
			}
			return (_ctx, _cache) => {
				return openBlock(), createBlock(ModalShell_default, {
					title: "Pack&Ship Extended instellingen",
					size: "md",
					onClose: _cache[19] || (_cache[19] = ($event) => emit("close"))
				}, {
					footer: withCtx(() => [createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn pse-dialog-btn-quiet",
						onClick: _cache[17] || (_cache[17] = ($event) => emit("close"))
					}, " Annuleren "), createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn",
						onClick: _cache[18] || (_cache[18] = ($event) => save())
					}, " Opslaan ")]),
					default: withCtx(() => [
						createBaseVNode("label", _hoisted_1$8, [withDirectives(createBaseVNode("input", {
							type: "checkbox",
							class: "pse-settings-checkbox",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => masterSwitch.value = $event)
						}, null, 512), [[vModelCheckbox, masterSwitch.value]]), _cache[20] || (_cache[20] = createBaseVNode("span", { class: "pse-settings-switch-text" }, [createBaseVNode("span", { class: "pse-settings-switch-title" }, "Automatische afhandeling"), createBaseVNode("span", { class: "pse-dialog-hint" }, " Verifieert, kondigt aan en rondt reserveringen af zonder tussenkomst. ")], -1))]),
						createBaseVNode("label", _hoisted_2$8, [withDirectives(createBaseVNode("input", {
							type: "checkbox",
							class: "pse-settings-checkbox",
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => showCompletedHistory.value = $event)
						}, null, 512), [[vModelCheckbox, showCompletedHistory.value]]), _cache[21] || (_cache[21] = createBaseVNode("span", { class: "pse-settings-switch-text" }, [createBaseVNode("span", { class: "pse-settings-switch-title" }, "Afgeronde reserveringen tonen"), createBaseVNode("span", { class: "pse-dialog-hint" }, " Zet de lijst met afgeronde reserveringen naast het zoekscherm. Uit betekent alleen verbergen: de lijst wordt bijgehouden en staat er compleet weer zodra je hem aanzet. ")], -1))]),
						createBaseVNode("div", _hoisted_3$6, [
							_cache[23] || (_cache[23] = createBaseVNode("label", {
								class: "pse-dialog-label",
								for: "environmentId"
							}, "Omgeving", -1)),
							withDirectives(createBaseVNode("select", {
								id: "environmentId",
								class: "pse-dialog-input",
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => environmentId.value = $event),
								disabled: unref(environmentOptions).length == 0
							}, [_cache[22] || (_cache[22] = createBaseVNode("option", { value: -1 }, "Niet vastgezet (kiezen in de portal)", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(environmentOptions), (option) => {
								return openBlock(), createElementBlock("option", {
									key: option.id,
									value: option.id
								}, toDisplayString(option.name), 9, _hoisted_5$6);
							}), 128))], 8, _hoisted_4$6), [[
								vModelSelect,
								environmentId.value,
								void 0,
								{ number: true }
							]]),
							_cache[24] || (_cache[24] = createBaseVNode("small", { class: "pse-dialog-hint" }, " Hoort bij deze computer en de printer erachter. Vastzetten verbergt de keuzelijst in de portal en zet de omgeving bij elke pagina terug. ", -1))
						]),
						createBaseVNode("div", _hoisted_6$6, [
							_cache[26] || (_cache[26] = createBaseVNode("label", {
								class: "pse-dialog-label",
								for: "pseSlotScope"
							}, "Vakken in het rek", -1)),
							withDirectives(createBaseVNode("select", {
								id: "pseSlotScope",
								class: "pse-dialog-input",
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => slotScope.value = $event)
							}, [..._cache[25] || (_cache[25] = [createBaseVNode("option", { value: "order" }, "Eén vak per order", -1), createBaseVNode("option", { value: "line" }, "Een vak per productregel", -1)])], 512), [[vModelSelect, slotScope.value]]),
							_cache[27] || (_cache[27] = createBaseVNode("small", { class: "pse-dialog-hint" }, " Waar een order blijft staan tot de rest binnen is. Per order staat het vak naast de reservering; per regel kies je het in de productlijst, voor orders waarvan de artikelen los binnenkomen. Het vak wordt bij de order in Shopware bewaard, apart van de notitie van de klant. ", -1))
						]),
						createBaseVNode("div", _hoisted_7$6, [
							_cache[28] || (_cache[28] = createBaseVNode("label", {
								class: "pse-dialog-label",
								for: "pseIdleLogout"
							}, "Automatisch uitloggen", -1)),
							withDirectives(createBaseVNode("select", {
								id: "pseIdleLogout",
								class: "pse-dialog-input",
								"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => idleLogoutSeconds.value = $event)
							}, [(openBlock(), createElementBlock(Fragment, null, renderList(IDLE_TIMES, (time) => {
								return createBaseVNode("option", {
									key: time.seconds,
									value: time.seconds
								}, toDisplayString(time.label), 9, _hoisted_8$5);
							}), 64))], 512), [[
								vModelSelect,
								idleLogoutSeconds.value,
								void 0,
								{ number: true }
							]]),
							_cache[29] || (_cache[29] = createBaseVNode("small", { class: "pse-dialog-hint" }, " Logt deze werkplek uit als er zo lang niets is aangeraakt, zodat de volgende packer niet onder de naam van de vorige werkt. Een minuut van tevoren verschijnt er een waarschuwing; een toets, een scan of een klik zet de teller terug. Tijdens het massaal afronden gebeurt er niets. ", -1))
						]),
						createBaseVNode("div", _hoisted_9$5, [_cache[31] || (_cache[31] = createBaseVNode("h3", { class: "pse-settings-group-title" }, "Geluiden", -1)), (openBlock(), createElementBlock(Fragment, null, renderList(SOUNDS, (sound) => {
							return createBaseVNode("div", {
								key: sound.kind,
								class: "pse-settings-sound"
							}, [createBaseVNode("label", _hoisted_10$5, [withDirectives(createBaseVNode("input", {
								type: "checkbox",
								class: "pse-settings-checkbox",
								"onUpdate:modelValue": ($event) => soundSwitches.value[sound.kind] = $event
							}, null, 8, _hoisted_11$3), [[vModelCheckbox, soundSwitches.value[sound.kind]]]), createBaseVNode("span", _hoisted_12$3, [createBaseVNode("span", _hoisted_13$3, toDisplayString(sound.title), 1), createBaseVNode("span", _hoisted_14$2, toDisplayString(sound.hint), 1)])]), createBaseVNode("button", {
								type: "button",
								class: "pse-dialog-btn pse-dialog-btn-quiet pse-settings-listen",
								title: `${sound.title} afspelen`,
								onClick: ($event) => unref(previewSound)(sound.kind)
							}, [..._cache[30] || (_cache[30] = [createBaseVNode("span", {
								class: "material-icons pse-settings-listen-icon",
								"aria-hidden": "true"
							}, "volume_up", -1), createTextVNode(" Luister ", -1)])], 8, _hoisted_15$1)]);
						}), 64))]),
						createBaseVNode("div", _hoisted_16$1, [
							_cache[42] || (_cache[42] = createBaseVNode("h3", { class: "pse-settings-group-title" }, "Bakken voor de CVP", -1)),
							createBaseVNode("label", _hoisted_17$1, [withDirectives(createBaseVNode("input", {
								type: "checkbox",
								class: "pse-settings-checkbox",
								"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => binsEnabled.value = $event)
							}, null, 512), [[vModelCheckbox, binsEnabled.value]]), _cache[32] || (_cache[32] = createBaseVNode("span", { class: "pse-settings-switch-text" }, [createBaseVNode("span", { class: "pse-settings-switch-title" }, "Bakken op deze werkplek"), createBaseVNode("span", { class: "pse-dialog-hint" }, " De barcode van een bak scannen op de pakketpagina maakt er een pakket voor. Wat erin gaat, gaat naar de CVP; de andere pakketten krijgen hier hun label. ")], -1))]),
							createBaseVNode("div", _hoisted_18$1, [
								_cache[34] || (_cache[34] = createBaseVNode("label", {
									class: "pse-dialog-label",
									for: "pseNoPrintEnvironment"
								}, "Omgeving zonder printer", -1)),
								withDirectives(createBaseVNode("select", {
									id: "pseNoPrintEnvironment",
									class: "pse-dialog-input",
									"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => noPrintEnvironmentId.value = $event),
									disabled: unref(environmentOptions).length == 0
								}, [_cache[33] || (_cache[33] = createBaseVNode("option", { value: -1 }, "Niet gekozen", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(environmentOptions), (option) => {
									return openBlock(), createElementBlock("option", {
										key: option.id,
										value: option.id
									}, toDisplayString(option.name), 9, _hoisted_20$1);
								}), 128))], 8, _hoisted_19$1), [[
									vModelSelect,
									noPrintEnvironmentId.value,
									void 0,
									{ number: true }
								]]),
								_cache[35] || (_cache[35] = createBaseVNode("small", { class: "pse-dialog-hint" }, " Een order met een bak wordt hieronder aangemeld, zodat er niets geprint wordt. Daarna gaat elk label naar zijn eigen printer. ", -1))
							]),
							createBaseVNode("div", _hoisted_21$1, [
								_cache[37] || (_cache[37] = createBaseVNode("label", {
									class: "pse-dialog-label",
									for: "pseBinWallEnvironment"
								}, "Omgeving van de sorteerwand", -1)),
								withDirectives(createBaseVNode("select", {
									id: "pseBinWallEnvironment",
									class: "pse-dialog-input",
									"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => binWallEnvironmentId.value = $event),
									disabled: unref(environmentOptions).length == 0
								}, [_cache[36] || (_cache[36] = createBaseVNode("option", { value: -1 }, "Niet gekozen", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(environmentOptions), (option) => {
									return openBlock(), createElementBlock("option", {
										key: option.id,
										value: option.id
									}, toDisplayString(option.name), 9, _hoisted_23$1);
								}), 128))], 8, _hoisted_22$1), [[
									vModelSelect,
									binWallEnvironmentId.value,
									void 0,
									{ number: true }
								]]),
								_cache[38] || (_cache[38] = createBaseVNode("small", { class: "pse-dialog-hint" }, "De printer van deze omgeving is die van de CVP.", -1))
							]),
							createBaseVNode("div", _hoisted_24$1, [_cache[39] || (_cache[39] = createBaseVNode("label", {
								class: "pse-dialog-label",
								for: "psePutWallUrl"
							}, "Adres van de sorteerwand", -1)), withDirectives(createBaseVNode("input", {
								type: "text",
								id: "psePutWallUrl",
								name: "psePutWallUrl",
								class: "pse-dialog-input",
								"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => putWallUrl.value = $event),
								placeholder: "https://putwall.apps.kampeerhalroden.nl",
								autocomplete: "off",
								spellcheck: "false",
								"data-1p-ignore": "",
								"data-lpignore": "true",
								"data-form-type": "other"
							}, null, 512), [[vModelText, putWallUrl.value]])]),
							createBaseVNode("div", _hoisted_25$1, [
								_cache[40] || (_cache[40] = createBaseVNode("label", {
									class: "pse-dialog-label",
									for: "psePutWallKey"
								}, "Plugin-sleutel van de sorteerwand", -1)),
								withDirectives(createBaseVNode("input", {
									type: "text",
									id: "psePutWallKey",
									name: "psePutWallKey",
									class: "pse-dialog-input pse-settings-masked",
									"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => putWallToken.value = $event),
									autocomplete: "off",
									spellcheck: "false",
									"data-1p-ignore": "",
									"data-lpignore": "true",
									"data-form-type": "other"
								}, null, 512), [[vModelText, putWallToken.value]]),
								_cache[41] || (_cache[41] = createBaseVNode("small", { class: "pse-dialog-hint" }, " De PLUGIN_TOKEN van de sorteerwand: in Coolify bij de omgevingsvariabelen van putwall als SERVICE_PASSWORD_64_PLUGIN. ", -1))
							])
						]),
						createBaseVNode("div", _hoisted_26$1, [
							_cache[46] || (_cache[46] = createBaseVNode("h3", { class: "pse-settings-group-title" }, "CVP-station", -1)),
							createBaseVNode("div", _hoisted_27$1, [
								_cache[43] || (_cache[43] = createBaseVNode("label", {
									class: "pse-dialog-label",
									for: "pseCvpBridgeUrl"
								}, "Adres van de CVP-brug", -1)),
								withDirectives(createBaseVNode("input", {
									type: "text",
									id: "pseCvpBridgeUrl",
									name: "pseCvpBridgeUrl",
									class: "pse-dialog-input",
									"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => cvpBridgeUrl.value = $event),
									placeholder: "http://127.0.0.1:8085",
									autocomplete: "off",
									spellcheck: "false",
									"data-1p-ignore": "",
									"data-lpignore": "true",
									"data-form-type": "other"
								}, null, 512), [[vModelText, cvpBridgeUrl.value]]),
								createBaseVNode("small", _hoisted_28$1, " De brug op de computer bij de machine. Een werkplek op de omgeving " + toDisplayString(unref(CVP_ENVIRONMENT_NAME)) + " krijgt het CVP-station in plaats van het zoekscherm. ", 1)
							]),
							createBaseVNode("div", _hoisted_29$1, [
								_cache[44] || (_cache[44] = createBaseVNode("label", {
									class: "pse-dialog-label",
									for: "pseCvpMaxUnits"
								}, "Stuks per order op de CVP", -1)),
								withDirectives(createBaseVNode("select", {
									id: "pseCvpMaxUnits",
									class: "pse-dialog-input",
									"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => cvpMaxUnits.value = $event)
								}, [(openBlock(), createElementBlock(Fragment, null, renderList(CVP_MAX_UNITS, (units) => {
									return createBaseVNode("option", {
										key: units,
										value: units
									}, toDisplayString(units == 1 ? "1 -- alleen orders van één stuk" : `Tot ${units} stuks`), 9, _hoisted_30$1);
								}), 64))], 512), [[
									vModelSelect,
									cvpMaxUnits.value,
									void 0,
									{ number: true }
								]]),
								_cache[45] || (_cache[45] = createBaseVNode("small", { class: "pse-dialog-hint" }, " Een order van meer stuks van hetzelfde product gaat ook over de CVP, tot dit aantal. Voordat er iets gebeurt, telt de operator het aantal op de band en bevestigt het. Kies niet meer dan er in de grootste doos van de machine past. ", -1))
							])
						]),
						createBaseVNode("div", _hoisted_31$1, [
							_cache[50] || (_cache[50] = createBaseVNode("h3", { class: "pse-settings-group-title" }, "Verzendadvies", -1)),
							createBaseVNode("div", _hoisted_32$1, [_cache[47] || (_cache[47] = createBaseVNode("label", {
								class: "pse-dialog-label",
								for: "pseAdviceAccount"
							}, "Account op het dashboard", -1)), withDirectives(createBaseVNode("input", {
								type: "text",
								id: "pseAdviceAccount",
								name: "pseAdviceAccount",
								class: "pse-dialog-input",
								"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => shippingAdviceUser.value = $event),
								placeholder: "packship",
								autocomplete: "off",
								spellcheck: "false",
								"data-1p-ignore": "",
								"data-lpignore": "true",
								"data-form-type": "other"
							}, null, 512), [[vModelText, shippingAdviceUser.value]])]),
							createBaseVNode("div", _hoisted_33$1, [
								_cache[48] || (_cache[48] = createBaseVNode("label", {
									class: "pse-dialog-label",
									for: "pseAdviceKey"
								}, "Wachtwoord van het account", -1)),
								withDirectives(createBaseVNode("input", {
									type: "text",
									id: "pseAdviceKey",
									name: "pseAdviceKey",
									class: "pse-dialog-input pse-settings-masked",
									"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => shippingAdvicePassword.value = $event),
									autocomplete: "off",
									spellcheck: "false",
									"data-1p-ignore": "",
									"data-lpignore": "true",
									"data-form-type": "other"
								}, null, 512), [[vModelText, shippingAdvicePassword.value]]),
								_cache[49] || (_cache[49] = createBaseVNode("small", { class: "pse-dialog-hint" }, " Toont boven de pakketpagina welke vervoerder het webshop dashboard adviseert, PostNL of Smilda. Wijkt het advies af van de reservering, dan valt de melding op. Alleen een advies: de transporteur van de reservering blijft zoals hij is. Leeg laten zet het advies uit. ", -1))
							])
						]),
						createBaseVNode("div", _hoisted_34$1, [
							_cache[53] || (_cache[53] = createBaseVNode("h3", { class: "pse-settings-group-title" }, "Shopware koppeling", -1)),
							createBaseVNode("div", _hoisted_35$1, [_cache[51] || (_cache[51] = createBaseVNode("label", {
								class: "pse-dialog-label",
								for: "pseSwClient"
							}, "Client ID", -1)), withDirectives(createBaseVNode("input", {
								type: "text",
								id: "pseSwClient",
								name: "pseSwClient",
								class: "pse-dialog-input",
								"onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => clientId.value = $event),
								autocomplete: "off",
								spellcheck: "false",
								"data-1p-ignore": "",
								"data-lpignore": "true",
								"data-form-type": "other"
							}, null, 512), [[vModelText, clientId.value]])]),
							createBaseVNode("div", _hoisted_36$1, [_cache[52] || (_cache[52] = createBaseVNode("label", {
								class: "pse-dialog-label",
								for: "pseSwSecret"
							}, "Client secret", -1)), withDirectives(createBaseVNode("input", {
								type: "text",
								id: "pseSwSecret",
								name: "pseSwSecret",
								class: "pse-dialog-input pse-settings-masked",
								"onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => clientSecret.value = $event),
								autocomplete: "off",
								spellcheck: "false",
								"data-1p-ignore": "",
								"data-lpignore": "true",
								"data-form-type": "other"
							}, null, 512), [[vModelText, clientSecret.value]])])
						]),
						createBaseVNode("div", _hoisted_37$1, [_cache[55] || (_cache[55] = createBaseVNode("h3", { class: "pse-settings-group-title" }, "Versie", -1)), createBaseVNode("div", _hoisted_38$1, [
							createBaseVNode("a", {
								class: "pse-dialog-btn pse-settings-update",
								href: unref(UPDATE_INSTALL_URL),
								target: "_blank",
								rel: "noopener",
								onClick: _cache[16] || (_cache[16] = ($event) => onCheckForUpdate())
							}, [_cache[54] || (_cache[54] = createBaseVNode("span", {
								class: "material-icons pse-settings-update-icon",
								"aria-hidden": "true"
							}, "system_update_alt", -1)), createTextVNode(" " + toDisplayString(checking.value ? "Bezig met controleren" : "Controleer op updates"), 1)], 8, _hoisted_39$1),
							createBaseVNode("small", _hoisted_40$1, " Deze werkplek draait " + toDisplayString(unref(package_default).version) + ". Opent het installatiescherm van Tampermonkey, ook als er geen nieuwere versie is -- zo haal je een werkplek bij die achterloopt. ", 1),
							updateStatus.value ? (openBlock(), createElementBlock("small", _hoisted_41, toDisplayString(updateStatus.value), 1)) : createCommentVNode("", true)
						])])
					]),
					_: 1
				});
			};
		}
	}), [["__scopeId", "data-v-fa2143bc"]]);
	var _hoisted_1$7 = { class: "pse-credentials-intro" };
	var _hoisted_2$7 = ["src"];
	var _hoisted_3$5 = { class: "pse-credentials-field" };
	var _hoisted_4$5 = ["disabled"];
	var _hoisted_5$5 = { class: "pse-credentials-field" };
	var _hoisted_6$5 = ["disabled"];
	var _hoisted_7$5 = {
		key: 0,
		class: "pse-credentials-error"
	};
	var _hoisted_8$4 = ["disabled"];
	var _hoisted_9$4 = ["disabled"];
	var _hoisted_10$4 = {
		key: 0,
		class: "pse-credentials-spinner",
		"aria-hidden": "true"
	};
	var CredentialsPrompt_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "CredentialsPrompt",
		emits: ["saved", "dismiss"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			const clientId = ref("");
			const clientSecret = ref("");
			const checking = ref(false);
			const error = ref("");
			const idField = ref(null);
			function filledIn() {
				return clientId.value.trim().length > 0 && clientSecret.value.trim().length > 0;
			}
			onMounted(() => nextTick(() => afterReveal(() => idField.value?.focus())));
			async function save() {
				if (!filledIn() || checking.value) return;
				const credentials = {
					clientId: clientId.value,
					clientSecret: clientSecret.value
				};
				checking.value = true;
				error.value = "";
				try {
					await requestToken(credentials);
				} catch {
					error.value = "Shopware accepteert deze gegevens niet. Controleer de client ID en het secret.";
					checking.value = false;
					return;
				}
				setCredentials(credentials);
				checking.value = false;
				emit("saved");
			}
			return (_ctx, _cache) => {
				return openBlock(), createBlock(ModalShell_default, {
					title: "Shopware koppeling instellen",
					size: "md",
					elevated: "",
					dismissable: false,
					onClose: _cache[6] || (_cache[6] = ($event) => emit("dismiss"))
				}, {
					footer: withCtx(() => [createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn pse-dialog-btn-quiet",
						disabled: checking.value,
						onClick: _cache[4] || (_cache[4] = ($event) => emit("dismiss"))
					}, " Later ", 8, _hoisted_8$4), createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn",
						disabled: !filledIn() || checking.value,
						onClick: _cache[5] || (_cache[5] = ($event) => save())
					}, [checking.value ? (openBlock(), createElementBlock("span", _hoisted_10$4)) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(checking.value ? "Controleren..." : "Opslaan"), 1)], 8, _hoisted_9$4)]),
					default: withCtx(() => [
						createBaseVNode("div", _hoisted_1$7, [createBaseVNode("img", {
							src: unref(shopware_default),
							class: "pse-credentials-logo",
							width: "34",
							height: "34",
							alt: ""
						}, null, 8, _hoisted_2$7), _cache[7] || (_cache[7] = createBaseVNode("p", { class: "pse-credentials-subtitle" }, " Pack&Ship Extended heeft de client gegevens van de Shopware integratie nodig om ordergegevens op te halen. Ze worden alleen op deze computer bewaard. ", -1))]),
						createBaseVNode("div", _hoisted_3$5, [_cache[8] || (_cache[8] = createBaseVNode("label", {
							class: "pse-dialog-label",
							for: "pseSetupClient"
						}, "Client ID", -1)), withDirectives(createBaseVNode("input", {
							ref_key: "idField",
							ref: idField,
							type: "text",
							id: "pseSetupClient",
							name: "pseSetupClient",
							class: "pse-dialog-input",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => clientId.value = $event),
							disabled: checking.value,
							autocomplete: "off",
							spellcheck: "false",
							"data-1p-ignore": "",
							"data-lpignore": "true",
							"data-form-type": "other",
							onKeyup: _cache[1] || (_cache[1] = withKeys(($event) => save(), ["enter"]))
						}, null, 40, _hoisted_4$5), [[vModelText, clientId.value]])]),
						createBaseVNode("div", _hoisted_5$5, [_cache[9] || (_cache[9] = createBaseVNode("label", {
							class: "pse-dialog-label",
							for: "pseSetupSecret"
						}, "Client secret", -1)), withDirectives(createBaseVNode("input", {
							type: "text",
							id: "pseSetupSecret",
							name: "pseSetupSecret",
							class: "pse-dialog-input pse-credentials-masked",
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => clientSecret.value = $event),
							disabled: checking.value,
							autocomplete: "off",
							spellcheck: "false",
							"data-1p-ignore": "",
							"data-lpignore": "true",
							"data-form-type": "other",
							onKeyup: _cache[3] || (_cache[3] = withKeys(($event) => save(), ["enter"]))
						}, null, 40, _hoisted_6$5), [[vModelText, clientSecret.value]])]),
						createVNode(Transition, { name: "pse-credentials-error" }, {
							default: withCtx(() => [error.value ? (openBlock(), createElementBlock("p", _hoisted_7$5, toDisplayString(error.value), 1)) : createCommentVNode("", true)]),
							_: 1
						}),
						_cache[10] || (_cache[10] = createBaseVNode("p", { class: "pse-credentials-footnote" }, [
							createTextVNode(" Later te wijzigen via "),
							createBaseVNode("b", null, "Instellingen"),
							createTextVNode(" onderin de portal. ")
						], -1))
					]),
					_: 1
				});
			};
		}
	}), [["__scopeId", "data-v-a3fdb084"]]);
	var _hoisted_1$6 = { class: "pse-erp-field" };
	var _hoisted_2$6 = ["disabled"];
	var _hoisted_3$4 = { class: "pse-erp-field" };
	var _hoisted_4$4 = ["disabled"];
	var _hoisted_5$4 = { class: "pse-erp-field" };
	var _hoisted_6$4 = ["disabled"];
	var _hoisted_7$4 = {
		key: 0,
		class: "pse-erp-error"
	};
	var _hoisted_8$3 = ["disabled"];
	var _hoisted_9$3 = ["disabled"];
	var _hoisted_10$3 = {
		key: 0,
		class: "pse-erp-spinner",
		"aria-hidden": "true"
	};
	var ErpLoginPrompt_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "ErpLoginPrompt",
		emits: ["done"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			const suggested = erpStore.suggested.value;
			const companyNumber = ref(suggested.companyNumber);
			const userName = ref(suggested.userName);
			const password = ref("");
			const passwordField = ref(null);
			const userNameField = ref(null);
			function filledIn() {
				return companyNumber.value.trim().length > 0 && userName.value.trim().length > 0 && password.value.length > 0;
			}
			onMounted(() => nextTick(() => afterReveal(() => {
				(userName.value ? passwordField.value : userNameField.value)?.focus();
			})));
			async function signIn() {
				if (!filledIn() || erpStore.busy.value) return;
				const ok = await erpStore.signIn(companyNumber.value.trim(), userName.value.trim(), password.value);
				password.value = "";
				if (ok) emit("done");
			}
			return (_ctx, _cache) => {
				return openBlock(), createBlock(ModalShell_default, {
					title: "Opnieuw inloggen bij RetailVista",
					size: "md",
					elevated: "",
					onClose: _cache[8] || (_cache[8] = ($event) => {
						unref(erpStore).dismiss();
						emit("done");
					})
				}, {
					footer: withCtx(() => [createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn pse-dialog-btn-quiet",
						disabled: unref(erpStore).busy.value,
						onClick: _cache[6] || (_cache[6] = ($event) => {
							unref(erpStore).dismiss();
							emit("done");
						})
					}, " Later ", 8, _hoisted_8$3), createBaseVNode("button", {
						type: "button",
						class: "pse-dialog-btn",
						disabled: !filledIn() || unref(erpStore).busy.value,
						onClick: _cache[7] || (_cache[7] = ($event) => signIn())
					}, [unref(erpStore).busy.value ? (openBlock(), createElementBlock("span", _hoisted_10$3)) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(unref(erpStore).busy.value ? "Inloggen..." : "Inloggen"), 1)], 8, _hoisted_9$3)]),
					default: withCtx(() => [
						_cache[12] || (_cache[12] = createBaseVNode("p", { class: "pse-erp-subtitle" }, " De verbinding met RetailVista is verlopen. Vakken kunnen pas weer worden opgeslagen als je opnieuw inlogt. Je blijft gewoon ingelogd in de inpakportal. ", -1)),
						createBaseVNode("div", _hoisted_1$6, [_cache[9] || (_cache[9] = createBaseVNode("label", {
							class: "pse-dialog-label",
							for: "pseErpCompany"
						}, "Bedrijf nr", -1)), withDirectives(createBaseVNode("input", {
							type: "text",
							id: "pseErpCompany",
							class: "pse-dialog-input",
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => companyNumber.value = $event),
							disabled: unref(erpStore).busy.value,
							autocomplete: "off",
							spellcheck: "false",
							onKeyup: _cache[1] || (_cache[1] = withKeys(($event) => signIn(), ["enter"]))
						}, null, 40, _hoisted_2$6), [[vModelText, companyNumber.value]])]),
						createBaseVNode("div", _hoisted_3$4, [_cache[10] || (_cache[10] = createBaseVNode("label", {
							class: "pse-dialog-label",
							for: "pseErpUser"
						}, "Gebruikersnaam", -1)), withDirectives(createBaseVNode("input", {
							ref_key: "userNameField",
							ref: userNameField,
							type: "text",
							id: "pseErpUser",
							class: "pse-dialog-input",
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => userName.value = $event),
							disabled: unref(erpStore).busy.value,
							autocomplete: "username",
							spellcheck: "false",
							onKeyup: _cache[3] || (_cache[3] = withKeys(($event) => signIn(), ["enter"]))
						}, null, 40, _hoisted_4$4), [[vModelText, userName.value]])]),
						createBaseVNode("div", _hoisted_5$4, [_cache[11] || (_cache[11] = createBaseVNode("label", {
							class: "pse-dialog-label",
							for: "pseErpPassword"
						}, "Wachtwoord", -1)), withDirectives(createBaseVNode("input", {
							ref_key: "passwordField",
							ref: passwordField,
							type: "password",
							id: "pseErpPassword",
							class: "pse-dialog-input",
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => password.value = $event),
							disabled: unref(erpStore).busy.value,
							autocomplete: "current-password",
							onKeyup: _cache[5] || (_cache[5] = withKeys(($event) => signIn(), ["enter"]))
						}, null, 40, _hoisted_6$4), [[vModelText, password.value]])]),
						createVNode(Transition, { name: "pse-erp-error" }, {
							default: withCtx(() => [unref(erpStore).refused.value ? (openBlock(), createElementBlock("p", _hoisted_7$4, " RetailVista accepteert deze gegevens niet. Controleer het bedrijfsnummer, de gebruikersnaam en het wachtwoord. ")) : createCommentVNode("", true)]),
							_: 1
						})
					]),
					_: 1
				});
			};
		}
	}), [["__scopeId", "data-v-ebdfaa5a"]]);
	var leaves_fan_default = "data:image/svg+xml,%3c!--%20One%20of%20the%20two%20leaf%20decals%20from%20the%20printed%20instruction%20sheet,%20as%20the%20sheet's%20own%20vector%20paths.%20Drawn%20for%20a%20bottom-left%20corner:%20its%20left%20and%20bottom%20edges%20are%20the%20page's.%20`InstructionsModal.vue`%20turns%20a%20second%20copy%20round%20for%20the%20opposite%20one.%20--%3e%3csvg%20viewBox='0%20168%20420%20332'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20fill='%23205732'%20d='M419.1%20427.3C409.1%20461.4%20370%20498%20370%20498L348.8%20498C348.8%20498%20356.9%20490.3%20372.4%20476.9C387.9%20463.6%20419.1%20427.3%20419.1%20427.3ZM383.7%20415.5C383.7%20415.5%20358%20456%20338.8%20468.8C319.6%20481.6%20320.4%20498%20320.4%20498L335.1%20498C335.1%20498%20346.4%20481.7%20355.9%20470.9C365.3%20460.1%20382.1%20434.7%20383.7%20415.5ZM293.4%20498L308.6%20498L347.7%20416.3C347.7%20416.3%20316.5%20446.4%20293.4%20498ZM312.9%20406.3C312.9%20406.3%20274.6%20455.9%20268.6%20498L268.6%20497.7L260.9%20497C262.4%20489.6%20271.6%20443.5%20273.6%20428C275.7%20411.2%20276.7%20400.2%20276.7%20400.2C276.7%20400.2%20256%20455%20250.7%20471.6C248.1%20479.5%20246.2%20487.5%20245.1%20495.7L244.8%20495.7L244.6%20498L268.4%20500L268.6%20498L281.7%20498L312.9%20406.3ZM225%20494L223.9%20493.9L223.5%20497.9L224.8%20498L224.9%20498L240.1%20499.3L240.2%20498L240.2%20498L240.5%20495.4L240.3%20495.4L243.1%20401.1C243.1%20401.1%20227.4%20461.9%20225%20494ZM207.5%20411.5C207.5%20411.5%20199.7%20455.1%20197.1%20491.7L196.2%20491.6L195.7%20497.9L218%20499.9L218.6%20493.5L217.6%20493.4L207.5%20411.5ZM160.7%20454C160.4%20465.9%20161.8%20477.5%20164.9%20489L157.8%20488.4L157.1%20497.1L184.5%20499.4L185.2%20490.7L182%20490.4C176.7%20477.2%20169.6%20465.1%20160.7%20454Z'/%3e%3cpath%20fill-rule='evenodd'%20fill='%234d9b44'%20d='M35.6%20498C35.6%20498%2042.1%20474.4%2044.9%20473.4C47.7%20472.4%2069.5%20479.3%2076.4%20481.8C80.3%20483.4%2084.4%20484%2088.7%20483.6C88.7%20483.6%2097.7%20480.8%2073.6%20475.7C49.4%20470.6%2044%20459.7%2044%20459.7C42.3%20439.5%2053.5%20429.8%2053.5%20429.8C63.5%20440%2091.8%20454.8%2094.5%20452.1C97.2%20449.5%2093.4%20446%2093.4%20446C58.4%20433.8%2054.8%20421%2054.8%20421C57.6%20391.1%2067.1%20375.5%2070.4%20375.5C73.7%20375.5%2090.8%20387%2094.2%20389.3C97.5%20391.5%20106.4%20400.3%20107.4%20395.7C108.5%20391.1%20105.1%20386.5%2091.9%20381.4C78.6%20376.3%2076.5%20365%2076.5%20365C93.4%20323.8%20128.7%20324.6%20132%20327.2C135.3%20329.7%20131.4%20350.6%20130.7%20352.7C130.1%20354.9%20128.8%20359%20130.8%20360.3C132.8%20361.6%20133.9%20358.6%20133.9%20358.6C133.9%20358.6%20138.3%20327.2%20145.7%20326.9C147.9%20326.8%20150%20327.2%20152.1%20327.9C154.2%20328.7%20156%20329.8%20157.7%20331.3C162.5%20339.7%20144.1%20373.2%20142.3%20377.3C140.5%20381.3%20139.5%20390.8%20145.1%20389.8C150.8%20388.8%20162.3%20357.6%20163.3%20349.1C164.3%20340.7%20165.8%20335.6%20170.4%20334.1C175.1%20332.5%20186.3%20338.7%20200.3%20345.3C214.4%20351.9%20214.1%20362.7%20214.1%20362.7C216.2%20382.6%20185.5%20419.7%20185.2%20423.8C185%20427.9%20186.5%20433.5%20194.7%20427.6C202.9%20421.8%20224.6%20364.2%20224.6%20364.2C224.6%20364.2%20253.3%20376%20254.8%20395.9C256.3%20415.9%20229.5%20456%20224.6%20463.7C219.7%20471.3%20229.5%20477.2%20232.8%20468.8C236.1%20460.4%20266.1%20411%20266.1%20411C289.6%20444.8%20273.8%20498%20273.8%20498L35.6%20498Z'/%3e%3cpath%20fill-rule='evenodd'%20fill='%23205732'%20d='M26.7%20498L0%20474.6L0%20459.8C12.4%20469.3%2026.7%20498%2026.7%20498ZM0%20414.2L0%20433.8C0%20433.8%2053.2%20465.9%2082%20471.2C82%20471.2%2047.7%20433.2%200%20414.2ZM0%20393L0%20402C0%20402%2099%20431.3%20118.6%20434.7C118.6%20434.6%2079.8%20394.7%200%20393ZM0%20368.1L0%20375.1C0%20375.1%2051.2%20393%20116.7%20395.2C116.7%20395.2%20105.2%20369.8%200%20368.1L0%20368.1ZM6%20342.1C6%20342.1%2014.4%20325.9%2025.3%20325.4C36.2%20324.8%20118.6%20324.3%20142.4%20319C142.4%20319%20103.3%20306.7%2047.9%20315.1L20.8%20319.8C20.8%20319.8%2027.8%20314.5%2041.5%20310C55.1%20305.5%20148.2%20269.5%20148.2%20269.5C148.2%20269.5%20104.9%20268.1%2032%20305C32%20305%20102.7%20263.1%20118.9%20237.4C118.9%20237.4%2078.4%20251.3%2047.1%20284.3C47.1%20284.3%20102.7%20212.2%20105.5%20194.4C105.5%20194.4%2064.2%20230.4%2058.5%20240.4C52.8%20250.5%2027.8%20293.3%2027.8%20293.3C27.8%20293.3%2039%20207.2%2032%20168.1C32%20168.1%2017.8%20230.7%2017.5%20261.7C17.2%20292.7%2017.5%20316.7%2017.5%20316.7C17.5%20316.7%2013%20310.6%2012.7%20297.7C12.4%20284.9%207.7%20238.2%200%20220.3L0%20267.5C0%20267.5%201.8%20297.5%209.1%20320.4C9.1%20320.4%208.6%20332.6%204.3%20335.1L0%20339.6L0%20354.4C48%20345.5%20116.7%20368.9%20143.5%20358.6C86.5%20352.3%2070.4%20333.1%206%20342.1L6%20342.1Z'/%3e%3c/svg%3e";
	var leaves_frond_default = "data:image/svg+xml,%3c!--%20The%20other%20leaf%20decal%20from%20the%20printed%20instruction%20sheet,%20as%20the%20sheet's%20own%20vector%20paths.%20Drawn%20for%20a%20top-left%20corner:%20its%20left%20and%20top%20edges%20are%20the%20page's.%20`InstructionsModal.vue`%20turns%20a%20second%20copy%20round%20for%20the%20opposite%20one.%20--%3e%3csvg%20viewBox='0%200%20454%20200'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20fill='%234d9b44'%20d='M0%2033.5L0%200L163%200C163%200%20200.2%2018.9%20204.2%2032.3C204.2%2032.3%20196.8%2038%20179.2%2039.7C179.2%2039.7%20189.9%2042.1%20209.2%2036.1C209.2%2036.1%20233.7%2057.8%20235%2086.8C235%2086.8%20226.5%2088.9%20208.6%2088.2L202.2%2077.5L205%2087.8C205%2087.8%20157.5%2088.8%20131.8%2082.2C131.8%2082.2%20126.9%2076.8%20121.7%2055.6L123.7%2079.9C123.7%2079.9%20115%2080.3%20112.9%2076.2C110.8%2072.1%20104.9%2049.1%20104.9%2049.1L107.2%2074.9C107.2%2074.9%2041.2%2061.5%200%2033.5Z'/%3e%3cpath%20fill-rule='evenodd'%20fill='%23205732'%20d='M10.9%2035.7L42.4%200L62.3%200C49.5%2016.7%2010.9%2035.7%2010.9%2035.7ZM123.3%200.1L97.1%200.1C97.1%200.1%2053.9%2071.3%2046.8%20109.8C46.8%20109.8%2097.8%2063.9%20123.3%200.1ZM151.8%200.1L139.8%200.1C139.8%200.1%20100.3%20132.7%2095.8%20158.9C95.8%20158.9%20149.4%20107%20151.8%200.1L151.8%200.1ZM185.1%200.1L175.7%200.1C175.7%200.1%20151.7%2068.7%20148.6%20156.4C148.6%20156.4%20182.6%20141.1%20185.1%200.2L185.1%200.1ZM219.9%208.1C219.9%208.1%20241.6%2019.4%20242.3%2033.9C243%2048.5%20243.6%20159%20250.7%20190.8C250.7%20190.8%20267.3%20138.5%20256.1%2064.3L249.8%2028C249.8%2028%20256.9%2037.4%20262.9%2055.7C268.8%2074%20317%20198.9%20317%20198.9C317%20198.9%20319%20140.9%20269.6%2043.1C269.6%2043.1%20325.7%20137.9%20360.1%20159.7C360.1%20159.7%20341.5%20105.4%20297.3%2063.4C297.3%2063.4%20393.8%20138%20417.8%20141.7C417.8%20141.7%20369.5%2086.3%20356.1%2078.7C342.6%2071.2%20285.4%2037.5%20285.4%2037.5C285.4%2037.5%20400.7%2052.6%20453.1%2043.3C453.1%2043.3%20369.2%2024.1%20327.7%2023.7C286.1%2023.3%20253.9%2023.6%20253.9%2023.6C253.9%2023.6%20262.2%2017.6%20279.4%2017.3C296.6%2016.9%20359.1%2010.7%20383.1%200.4L319.9%200.3C319.9%200.3%20279.8%202.7%20249.1%2012.4C249.1%2012.4%20232.6%2011.8%20229.2%206L223.2%200.2L203.4%200.2C215.3%2064.5%20183.9%20156.6%20197.6%20192.4C206.1%20116.1%20231.9%2094.5%20219.9%208.2L219.9%208.1Z'/%3e%3c/svg%3e";
	var _hoisted_1$5 = { class: "pse-sheet" };
	var _hoisted_2$5 = {
		class: "pse-sheet-leaves",
		"aria-hidden": "true"
	};
	var _hoisted_3$3 = ["src"];
	var _hoisted_4$3 = ["src"];
	var _hoisted_5$3 = ["src"];
	var _hoisted_6$3 = ["src"];
	var _hoisted_7$3 = { class: "pse-sheet-scroll" };
	var _hoisted_8$2 = { class: "pse-sheet-card" };
	var _hoisted_9$2 = { class: "pse-instructions" };
	var _hoisted_10$2 = { class: "pse-instruction-text" };
	var _hoisted_11$2 = {
		key: 0,
		class: "pse-instruction-title"
	};
	var _hoisted_12$2 = { class: "pse-sheet-foot" };
	var _hoisted_13$2 = ["src"];
	var InstructionsModal_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "InstructionsModal",
		emits: ["close"],
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createBlock(ModalShell_default, {
					title: "Instructies webshop",
					size: "md",
					bare: "",
					onClose: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("close"))
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_1$5, [createBaseVNode("div", _hoisted_2$5, [
						createBaseVNode("img", {
							class: "pse-sheet-leaf is-frond is-top",
							src: unref(leaves_frond_default),
							alt: ""
						}, null, 8, _hoisted_3$3),
						createBaseVNode("img", {
							class: "pse-sheet-leaf is-fan is-top",
							src: unref(leaves_fan_default),
							alt: ""
						}, null, 8, _hoisted_4$3),
						createBaseVNode("img", {
							class: "pse-sheet-leaf is-fan is-bottom",
							src: unref(leaves_fan_default),
							alt: ""
						}, null, 8, _hoisted_5$3),
						createBaseVNode("img", {
							class: "pse-sheet-leaf is-frond is-bottom",
							src: unref(leaves_frond_default),
							alt: ""
						}, null, 8, _hoisted_6$3)
					]), createBaseVNode("div", _hoisted_7$3, [createBaseVNode("div", _hoisted_8$2, [
						createBaseVNode("button", {
							type: "button",
							class: "pse-sheet-close",
							"aria-label": "Sluiten",
							onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("close"))
						}, [..._cache[3] || (_cache[3] = [createBaseVNode("svg", {
							viewBox: "0 0 24 24",
							width: "17",
							height: "17",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2.2",
							"stroke-linecap": "round",
							"aria-hidden": "true"
						}, [createBaseVNode("path", { d: "M6 6l12 12M18 6L6 18" })], -1)])]),
						_cache[5] || (_cache[5] = createBaseVNode("h2", { class: "pse-sheet-title" }, "Instructies webshop", -1)),
						createBaseVNode("ul", _hoisted_9$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(INSTRUCTIONS), (instruction, index) => {
							return openBlock(), createElementBlock("li", {
								key: index,
								class: "pse-instruction"
							}, [_cache[4] || (_cache[4] = createBaseVNode("span", {
								class: "pse-instruction-mark",
								"aria-hidden": "true"
							}, [createBaseVNode("svg", {
								viewBox: "0 0 49 50",
								width: "19",
								height: "19",
								fill: "currentColor"
							}, [createBaseVNode("path", { d: "M24.412 35.6565V11.098L41.6909 43.6364L24.412 35.6565ZM22.0017 0.496094L19.282 1.47322L22.4577 7.45001L0 49.7435L24.0863 38.6205L48.1725 49.7435L25.6985 7.43372L28.8579 1.48951L26.1382 0.528665L24.0863 4.40462L22.018 0.512379L22.0017 0.496094Z" })])], -1)), createBaseVNode("p", _hoisted_10$2, [instruction.title ? (openBlock(), createElementBlock("strong", _hoisted_11$2, toDisplayString(instruction.title), 1)) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(instruction.text), 1)])]);
						}), 128))]),
						createBaseVNode("footer", _hoisted_12$2, [createBaseVNode("button", {
							type: "button",
							class: "pse-dialog-btn",
							onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("close"))
						}, " Begrepen "), createBaseVNode("img", {
							class: "pse-sheet-logo",
							src: unref(kampeerhal_roden_default),
							alt: "Kampeerhal Roden"
						}, null, 8, _hoisted_13$2)])
					])])])]),
					_: 1
				});
			};
		}
	}), [["__scopeId", "data-v-7a94320f"]]);
	var help_default = "data:image/svg+xml,%3c!--%20The%20instructions%20control's%20icon:%20a%20question%20mark%20in%20a%20ring.%20Black%20like%20the%20other%20icons%20in%20the%20footer%20bar,%20which%20colour%20them%20with%20a%20filter.%20--%3e%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='12'%20cy='12'%20r='9'%20stroke='%23000000'%20stroke-width='2'/%3e%3cpath%20d='M9.4%209.4C9.6%208.1%2010.7%207.2%2012.1%207.2C13.6%207.2%2014.8%208.3%2014.8%209.7C14.8%2011.6%2012.1%2011.8%2012.1%2013.8'%20stroke='%23000000'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M12.1%2016.9V17'%20stroke='%23000000'%20stroke-width='2.4'%20stroke-linecap='round'/%3e%3c/svg%3e";
	var install_default = "data:image/svg+xml,%3c!--%20The%20install%20control's%20icon:%20an%20arrow%20coming%20down%20onto%20a%20surface,%20which%20is%20what%20every%20platform%20draws%20for%20'put%20this%20on%20the%20machine'.%20Black%20like%20the%20other%20icons%20in%20the%20footer%20bar,%20which%20colour%20them%20with%20a%20filter.%20--%3e%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M12%203V15M12%2015L7%2010M12%2015L17%2010'%20stroke='%23000000'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M4%2017V19C4%2020.1046%204.89543%2021%206%2021H18C19.1046%2021%2020%2020.1046%2020%2019V17'%20stroke='%23000000'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";
	var power_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20height='24px'%20viewBox='0%20-960%20960%20960'%20width='24px'%20fill='%23000000'%3e%3cpath%20d='M480-80q-83%200-156-31.5T197-197q-54-54-85.5-127T80-480q0-84%2031.5-156.5T197-763l56%2056q-44%2044-68.5%20102T160-480q0%20134%2093%20227t227%2093q134%200%20227-93t93-227q0-67-24.5-125T707-707l56-56q54%2054%2085.5%20126.5T880-480q0%2083-31.5%20156T763-197q-54%2054-127%2085.5T480-80Zm-40-360v-440h80v440h-80Z'/%3e%3c/svg%3e";
	var settings_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20height='24px'%20viewBox='0%20-960%20960%20960'%20width='24px'%20fill='%23000000'%3e%3cpath%20d='m370-80-16-128q-13-5-24.5-12T307-235l-119%2050L78-375l103-78q-1-7-1-13.5v-27q0-6.5%201-13.5L78-585l110-190%20119%2050q11-8%2023-15t24-12l16-128h220l16%20128q13%205%2024.5%2012t22.5%2015l119-50%20110%20190-103%2078q1%207%201%2013.5v27q0%206.5-2%2013.5l103%2078-110%20190-118-50q-11%208-23%2015t-24%2012L590-80H370Zm112-260q58%200%2099-41t41-99q0-58-41-99t-99-41q-59%200-99.5%2041T342-480q0%2058%2040.5%2099t99.5%2041Z'/%3e%3c/svg%3e";
	var pwa_icon_default = "<!-- The installed app's icon: the brand mark on a tile of its own, which is the\n     one place it stands without the wordmark beside it.\n\n     A launcher icon is small and sits among other small icons, so it is the\n     tile that has to be recognisable before the drawing inside it is. Hence a\n     filled green tile with the mark in white, rather than the mark in green on\n     white: at 24px the white one reads as a blank square with something faint\n     in it. The mark is sized to fill the tile with only its own margin left\n     around it, and the tile carries a soft top to bottom gradient so it has a\n     little depth next to the flat tiles Windows puts beside it.\n\n     The rounding is drawn in rather than left to the launcher. Chrome hands an\n     `any` icon over exactly as it is, so a square one stays square.\n\n     Rasterised to a PNG at runtime by `src/pwa.ts` rather than shipped as one:\n     a userscript has nowhere to put a binary, and a PNG inlined as base64 is a\n     wall of characters no one can check against the logo.\n\n     Because it is rasterised, this file is parsed as XML, and XML forbids a\n     double dash inside a comment. The house em dash cannot be used in here. -->\n<svg width=\"512\" height=\"512\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\">\n	<defs>\n		<linearGradient id=\"tile\" x1=\"0\" y1=\"0\" x2=\"0.35\" y2=\"1\">\n			<stop offset=\"0\" stop-color=\"#7fb480\"/>\n			<stop offset=\"1\" stop-color=\"#48793f\"/>\n		</linearGradient>\n	</defs>\n	<rect width=\"100\" height=\"100\" rx=\"22\" fill=\"url(#tile)\"/>\n	<g transform=\"translate(25 23.93) scale(1.0379)\">\n		<path d=\"M24.412 35.6565V11.098L41.6909 43.6364L24.412 35.6565ZM22.0017 0.496094L19.282 1.47322L22.4577 7.45001L0 49.7435L24.0863 38.6205L48.1725 49.7435L25.6985 7.43372L28.8579 1.48951L26.1382 0.528665L24.0863 4.40462L22.018 0.512379L22.0017 0.496094Z\" fill=\"#ffffff\"/>\n	</g>\n</svg>\n";
	var pwa_icon_maskable_default = "<!-- The same tile for launchers that crop the icon to a shape of their own.\n     A maskable icon is only guaranteed to keep the middle 80% of its width, so\n     the mark is drawn smaller and the corners are left square and full of\n     green: whatever shape is cut out of it, it comes out as a filled tile with\n     the mark centred in it.\n\n     No double dash in this comment, and no rounding either: see `pwa-icon.svg`.\n     -->\n<svg width=\"512\" height=\"512\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\">\n	<defs>\n		<linearGradient id=\"tile\" x1=\"0\" y1=\"0\" x2=\"0.35\" y2=\"1\">\n			<stop offset=\"0\" stop-color=\"#7fb480\"/>\n			<stop offset=\"1\" stop-color=\"#48793f\"/>\n		</linearGradient>\n	</defs>\n	<rect width=\"100\" height=\"100\" rx=\"0\" fill=\"url(#tile)\"/>\n	<g transform=\"translate(29 28.1) scale(0.8719)\">\n		<path d=\"M24.412 35.6565V11.098L41.6909 43.6364L24.412 35.6565ZM22.0017 0.496094L19.282 1.47322L22.4577 7.45001L0 49.7435L24.0863 38.6205L48.1725 49.7435L25.6985 7.43372L28.8579 1.48951L26.1382 0.528665L24.0863 4.40462L22.018 0.512379L22.0017 0.496094Z\" fill=\"#ffffff\"/>\n	</g>\n</svg>\n";
	var MANIFEST_LINK_ID = "pse-manifest";
	var SCOPE = PACKING_PORTAL_URL;
	var DISPLAY_MODES = [
		"window-controls-overlay",
		"standalone",
		"minimal-ui"
	];
	var canInstall = ref(false);
	var deferredPrompt = null;
	function isInstalledApp() {
		return DISPLAY_MODES.some((mode) => matchMedia(`(display-mode: ${mode})`).matches);
	}
	function installApp() {
		const prompt = deferredPrompt;
		if (!prompt) return Promise.resolve(false);
		deferredPrompt = null;
		canInstall.value = false;
		return prompt.prompt().then(() => prompt.userChoice).then((choice) => choice.outcome == "accepted").catch((error) => {
			console.error("Pack&Ship Extended failed to open the install prompt.", error);
			return false;
		});
	}
	function installManifest() {
		if (isInstalledApp()) document.documentElement.classList.add("pse-app");
		window.addEventListener("beforeinstallprompt", (event) => {
			event.preventDefault();
			deferredPrompt = event;
			canInstall.value = true;
		});
		window.addEventListener("appinstalled", () => {
			deferredPrompt = null;
			canInstall.value = false;
		});
		return buildManifest().then(link).catch((error) => console.error("Pack&Ship Extended failed to publish its web app manifest.", error));
	}
	async function buildManifest() {
		const [icon, maskable] = await icons();
		return {
			id: "pack-ship-extended",
			name: "Pack&Ship",
			short_name: "Pack&Ship",
			description: "RetailVista Pack&Ship, met Pack&Ship Extended.",
			lang: "nl-NL",
			dir: "ltr",
			start_url: SCOPE,
			scope: SCOPE,
			display: "standalone",
			display_override: [...DISPLAY_MODES],
			background_color: "#ffffff",
			theme_color: "#ffffff",
			icons: [{
				src: icon,
				sizes: `${ICON_SIZE}x${ICON_SIZE}`,
				type: "image/png",
				purpose: "any"
			}, {
				src: maskable,
				sizes: `${ICON_SIZE}x${ICON_SIZE}`,
				type: "image/png",
				purpose: "maskable"
			}]
		};
	}
	function link(manifest) {
		const url = "data:application/manifest+json;utf8," + encodeURIComponent(JSON.stringify(manifest));
		document.getElementById(MANIFEST_LINK_ID)?.remove();
		const element = document.createElement("link");
		element.id = MANIFEST_LINK_ID;
		element.rel = "manifest";
		element.href = url;
		(document.head ?? document.documentElement).append(element);
	}
	var ICON_CACHE_KEY = "pse-icons";
	async function icons() {
		const key = `${ICON_SIZE}:${fingerprint(pwa_icon_default + pwa_icon_maskable_default)}`;
		const cached = _GM_getValue(ICON_CACHE_KEY);
		if (cached?.key == key && cached.icon && cached.maskable) return [cached.icon, cached.maskable];
		const drawn = await Promise.all([rasterise(pwa_icon_default), rasterise(pwa_icon_maskable_default)]);
		_GM_setValue(ICON_CACHE_KEY, {
			key,
			icon: drawn[0],
			maskable: drawn[1]
		});
		return drawn;
	}
	function fingerprint(source) {
		let hash = 0;
		for (let index = 0; index < source.length; index++) hash = Math.imul(hash, 31) + source.charCodeAt(index) | 0;
		return hash.toString(36);
	}
	var ICON_SIZE = 256;
	async function rasterise(svg) {
		const image = new Image();
		image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
		await image.decode();
		const canvas = document.createElement("canvas");
		canvas.width = canvas.height = ICON_SIZE;
		canvas.getContext("2d")?.drawImage(image, 0, 0, ICON_SIZE, ICON_SIZE);
		return canvas.toDataURL("image/png");
	}
	var _hoisted_1$4 = ["aria-pressed", "title"];
	var _hoisted_2$4 = ["src"];
	var _hoisted_3$2 = { class: "pse-toggle-label" };
	var _hoisted_4$2 = {
		key: 1,
		class: "pse-divider",
		"aria-hidden": "true"
	};
	var _hoisted_5$2 = ["title"];
	var _hoisted_6$2 = { class: "pse-user-name" };
	var _hoisted_7$2 = {
		class: "pse-version",
		title: "Pack&Ship Extended"
	};
	var _hoisted_8$1 = { class: "pse-version-number" };
	var _hoisted_9$1 = ["href", "title"];
	var _hoisted_10$1 = {
		key: 3,
		class: "pse-divider",
		"aria-hidden": "true"
	};
	var _hoisted_11$1 = ["src"];
	var _hoisted_12$1 = {
		key: 5,
		class: "pse-divider",
		"aria-hidden": "true"
	};
	var _hoisted_13$1 = ["src"];
	var _hoisted_14$1 = ["src"];
	var Footer_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "Footer",
		props: {
			minimal: {
				type: Boolean,
				default: false
			},
			to: { default: FOOTER_SLOT_SELECTOR }
		},
		setup(__props) {
			const props = __props;
			const update = ref(getKnownUpdate());
			onMounted(() => {
				checkForUpdate().then((available) => update.value = available);
			});
			const updateTitle = computed(() => update.value ? `Versie ${update.value.version} is beschikbaar, deze werkplek draait ${package_default.version}. Klik om de nieuwe versie te installeren.` : void 0);
			const showModal = ref(false);
			const masterSwitch = ref(Settings.autoMasterSwitch);
			const showCredentialsPrompt = ref(!props.minimal && !hasCredentials());
			const showInstructions = ref(!props.minimal && instructionsDue());
			function closeInstructions() {
				showInstructions.value = false;
				markInstructionsSeen();
			}
			const currentUser = ref(getCurrentUser());
			onCurrentUserChange((user) => currentUser.value = user);
			const masterSwitchLabel = computed(() => masterSwitch.value ? "Automatisch" : "Handmatig");
			const masterSwitchTitle = computed(() => masterSwitch.value ? "Automatische afhandeling staat aan — klik om uit te zetten" : "Automatische afhandeling staat uit — klik om aan te zetten");
			const loginTitle = computed(() => currentUser.value ? `Ingelogd sinds ${new Date(currentUser.value.loggedInAt).toLocaleString("nl-NL")}` : void 0);
			function syncMasterSwitch() {
				masterSwitch.value = Settings.autoMasterSwitch;
				showCredentialsPrompt.value = !hasCredentials();
			}
			function install() {
				installApp();
			}
			function masterSwitchToggle() {
				Settings.autoMasterSwitch = !Settings.autoMasterSwitch;
				Settings.save();
				masterSwitch.value = Settings.autoMasterSwitch;
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [(openBlock(), createBlock(Teleport, { to: __props.to }, [createBaseVNode("div", { class: normalizeClass(["pse-bar", { "is-minimal": __props.minimal }]) }, [
					!__props.minimal ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: normalizeClass(["pse-pill pse-toggle", masterSwitch.value ? "is-on" : "is-off"]),
						"aria-pressed": masterSwitch.value,
						title: masterSwitchTitle.value,
						onClick: _cache[0] || (_cache[0] = ($event) => masterSwitchToggle())
					}, [createBaseVNode("img", {
						class: "pse-icon",
						src: unref(power_default),
						alt: ""
					}, null, 8, _hoisted_2$4), createBaseVNode("span", _hoisted_3$2, toDisplayString(masterSwitchLabel.value), 1)], 10, _hoisted_1$4)) : createCommentVNode("", true),
					!__props.minimal ? (openBlock(), createElementBlock("span", _hoisted_4$2)) : createCommentVNode("", true),
					currentUser.value && !__props.minimal ? (openBlock(), createElementBlock("span", {
						key: 2,
						class: "pse-user",
						title: loginTitle.value
					}, [_cache[10] || (_cache[10] = createBaseVNode("span", {
						class: "pse-dot",
						"aria-hidden": "true"
					}, null, -1)), createBaseVNode("span", _hoisted_6$2, toDisplayString(currentUser.value.userName), 1)], 8, _hoisted_5$2)) : createCommentVNode("", true),
					createBaseVNode("span", _hoisted_7$2, [
						_cache[12] || (_cache[12] = createBaseVNode("span", { class: "pse-brand" }, "P&S Extended", -1)),
						createBaseVNode("span", _hoisted_8$1, "v" + toDisplayString(unref(package_default).version), 1),
						update.value ? (openBlock(), createElementBlock("a", {
							key: 0,
							class: "pse-update",
							href: update.value.url,
							target: "_blank",
							rel: "noopener",
							title: updateTitle.value
						}, [_cache[11] || (_cache[11] = createBaseVNode("span", {
							class: "pse-update-dot",
							"aria-hidden": "true"
						}, null, -1)), createTextVNode(" update " + toDisplayString(update.value.version), 1)], 8, _hoisted_9$1)) : createCommentVNode("", true)
					]),
					unref(canInstall) ? (openBlock(), createElementBlock("span", _hoisted_10$1)) : createCommentVNode("", true),
					unref(canInstall) ? (openBlock(), createElementBlock("button", {
						key: 4,
						type: "button",
						class: "pse-pill pse-install",
						title: "Pack&Ship als app op deze computer installeren",
						onClick: _cache[1] || (_cache[1] = ($event) => install())
					}, [createBaseVNode("img", {
						class: "pse-icon",
						src: unref(install_default),
						alt: ""
					}, null, 8, _hoisted_11$1), _cache[13] || (_cache[13] = createBaseVNode("span", { class: "pse-install-label" }, "App installeren", -1))])) : createCommentVNode("", true),
					!__props.minimal ? (openBlock(), createElementBlock("span", _hoisted_12$1)) : createCommentVNode("", true),
					!__props.minimal ? (openBlock(), createElementBlock("button", {
						key: 6,
						type: "button",
						class: "pse-pill pse-help",
						title: "Instructies webshop",
						onClick: _cache[2] || (_cache[2] = ($event) => {
							showInstructions.value = true;
						})
					}, [createBaseVNode("img", {
						class: "pse-icon",
						src: unref(help_default),
						alt: ""
					}, null, 8, _hoisted_13$1), _cache[14] || (_cache[14] = createBaseVNode("span", { class: "pse-help-label" }, "Instructies", -1))])) : createCommentVNode("", true),
					!__props.minimal ? (openBlock(), createElementBlock("button", {
						key: 7,
						type: "button",
						class: "pse-pill pse-settings",
						title: "Pack&Ship Extended instellingen",
						onClick: _cache[3] || (_cache[3] = ($event) => {
							showModal.value = true;
						})
					}, [createBaseVNode("img", {
						class: "pse-icon",
						src: unref(settings_default),
						alt: ""
					}, null, 8, _hoisted_14$1), _cache[15] || (_cache[15] = createBaseVNode("span", { class: "pse-settings-label" }, "Instellingen", -1))])) : createCommentVNode("", true)
				], 2)], 8, ["to"])), !__props.minimal ? (openBlock(), createBlock(Teleport, {
					key: 0,
					to: "body"
				}, [
					createVNode(Transition, { name: "modal" }, {
						default: withCtx(() => [showModal.value ? (openBlock(), createBlock(SettingsModal_default, {
							key: 0,
							onClose: _cache[4] || (_cache[4] = ($event) => showModal.value = false),
							onSave: _cache[5] || (_cache[5] = ($event) => syncMasterSwitch())
						})) : createCommentVNode("", true)]),
						_: 1
					}),
					createVNode(Transition, { name: "modal" }, {
						default: withCtx(() => [showCredentialsPrompt.value && !showModal.value ? (openBlock(), createBlock(CredentialsPrompt_default, {
							key: 0,
							onSaved: _cache[6] || (_cache[6] = ($event) => showCredentialsPrompt.value = false),
							onDismiss: _cache[7] || (_cache[7] = ($event) => showCredentialsPrompt.value = false)
						})) : createCommentVNode("", true)]),
						_: 1
					}),
					createVNode(Transition, { name: "modal" }, {
						default: withCtx(() => [showInstructions.value && !showCredentialsPrompt.value && !showModal.value ? (openBlock(), createBlock(InstructionsModal_default, {
							key: 0,
							onClose: _cache[8] || (_cache[8] = ($event) => closeInstructions())
						})) : createCommentVNode("", true)]),
						_: 1
					}),
					createVNode(Transition, { name: "modal" }, {
						default: withCtx(() => [!__props.minimal && unref(erpStore).signedOut.value && !showModal.value ? (openBlock(), createBlock(ErpLoginPrompt_default, {
							key: 0,
							onDone: _cache[9] || (_cache[9] = () => void 0)
						})) : createCommentVNode("", true)]),
						_: 1
					})
				])) : createCommentVNode("", true)], 64);
			};
		}
	}), [["__scopeId", "data-v-13beeac1"]]);
	var _hoisted_1$3 = { class: "pse-login" };
	var _hoisted_2$3 = { class: "pse-login-card" };
	var LOGIN_FORM_ID = "account";
	var COMPANY_INPUT = "#Input_CompanyNumber";
	var USER_NAME_INPUT = "#Input_UserName";
	var PASSWORD_INPUT = "#Input_Password";
	var TOKEN_INPUT = "input[name=\"__RequestVerificationToken\"]";
	var ERP_SIGN_IN_BUDGET = 6e3;
	var TOKEN_REFRESH_BUDGET = 4e3;
	var LoginPage_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "LoginPage",
		setup(__props) {
			clearCurrentUser();
			clearPendingLogout();
			erpLogout();
			let signingIn = false;
			function withTimeout(work, budget) {
				return Promise.race([work, new Promise((resolve) => setTimeout(() => resolve(false), budget))]);
			}
			const footerSlot = prepareFooter();
			const errors = useTemplateRef("errors");
			onMounted(() => {
				replacePortalLoginBlock();
				afterReveal(() => document.querySelector(USER_NAME_INPUT)?.focus());
			});
			function replacePortalLoginBlock() {
				adoptElement(errors.value, document.querySelector(`#${LOGIN_FORM_ID} .text-danger`));
				for (const selector of [
					COMPANY_INPUT,
					USER_NAME_INPUT,
					PASSWORD_INPUT
				]) document.querySelector(selector)?.setAttribute("form", LOGIN_FORM_ID);
				document.querySelector(".mainContainer")?.classList.add("pse-portal-replaced");
				const form = document.querySelector(`#${LOGIN_FORM_ID}`);
				form?.addEventListener("submit", (event) => {
					setBusy(true);
					const userName = document.querySelector(USER_NAME_INPUT)?.value.trim();
					const companyNumber = document.querySelector(COMPANY_INPUT)?.value.trim() ?? "";
					const password = document.querySelector(PASSWORD_INPUT)?.value ?? "";
					if (userName) setCurrentUser({
						userName,
						companyNumber,
						loggedInAt: Date.now()
					});
					else clearCurrentUser();
					event.preventDefault();
					if (signingIn) return;
					signingIn = true;
					withTimeout(erpLogin(companyNumber, userName ?? "", password), ERP_SIGN_IN_BUDGET).catch(() => false).then((signedIn) => {
						if (!signedIn) debug("Signed into the portal without an ERP session.");
						return withTimeout(refreshAntiforgeryToken(form), TOKEN_REFRESH_BUDGET);
					}).catch(() => false).then(() => form.submit());
				});
			}
			async function refreshAntiforgeryToken(form) {
				const field = form.querySelector(TOKEN_INPUT);
				if (!field) return false;
				const response = await fetch(window.location.href, {
					credentials: "same-origin",
					cache: "no-store"
				});
				const fresh = new DOMParser().parseFromString(await response.text(), "text/html").querySelector(`#${LOGIN_FORM_ID} ${TOKEN_INPUT}`)?.value;
				if (!fresh) return false;
				field.value = fresh;
				return true;
			}
			function prepareFooter() {
				const container = document.querySelector(LOGIN_FOOTER_CONTAINER_SELECTOR);
				if (!container) return null;
				const vendor = document.createElement("span");
				vendor.className = "pse-footer-end";
				vendor.append(...container.childNodes);
				const build = document.querySelector(".mainContainer .text-muted");
				if (build?.textContent?.trim()) {
					const moved = document.createElement("span");
					moved.className = "pse-vendor";
					moved.textContent = build.textContent.trim();
					vendor.append(moved);
				}
				const slot = document.createElement("div");
				container.classList.add("pse-footer-login");
				container.append(slot, vendor);
				return slot;
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock(Fragment, null, [
					createVNode(Header_default, { linked: false }),
					createBaseVNode("div", _hoisted_1$3, [createBaseVNode("div", _hoisted_2$3, [createVNode(SearchPanel_default, {
						title: "Inloggen",
						subtitle: "Meld je aan om te beginnen met inpakken."
					}, {
						icon: withCtx(() => [..._cache[0] || (_cache[0] = [createBaseVNode("svg", {
							viewBox: "0 0 24 24",
							width: "20",
							height: "20",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2",
							"stroke-linecap": "round",
							"stroke-linejoin": "round"
						}, [createBaseVNode("rect", {
							x: "4",
							y: "10.5",
							width: "16",
							height: "10.5",
							rx: "2.5"
						}), createBaseVNode("path", { d: "M8 10.5V7a4 4 0 0 1 8 0v3.5" })], -1)])]),
						default: withCtx(() => [
							createBaseVNode("div", {
								class: "pse-login-errors",
								ref_key: "errors",
								ref: errors
							}, null, 512),
							createVNode(SearchField_default, {
								label: "Bedrijf nr",
								adopt: COMPANY_INPUT
							}),
							createVNode(SearchField_default, {
								label: "Gebruikersnaam",
								adopt: USER_NAME_INPUT
							}),
							createVNode(SearchField_default, {
								label: "Wachtwoord",
								adopt: PASSWORD_INPUT
							}),
							createBaseVNode("button", {
								type: "submit",
								class: "pse-submit",
								form: LOGIN_FORM_ID
							}, " Inloggen ")
						]),
						_: 1
					})])]),
					unref(footerSlot) ? (openBlock(), createBlock(Footer_default, {
						key: 0,
						minimal: "",
						to: unref(footerSlot)
					}, null, 8, ["to"])) : createCommentVNode("", true)
				], 64);
			};
		}
	}), [["__scopeId", "data-v-9fa45462"]]);
	var LogoutPage_default = defineComponent({
		__name: "LogoutPage",
		setup(__props) {
			clearCurrentUser();
			clearPendingLogout();
			erpLogout();
			return (_ctx, _cache) => {
				return null;
			};
		}
	});
	var CvpBridgeError = class extends Error {};
	var TIMEOUT_MS = 5e3;
	var BIN_TIMEOUT_MS = 3e4;
	function readBridgeHealth() {
		return request("GET", "/api/health");
	}
	function scanBin(bin) {
		return request("POST", `/api/bins/${encodeURIComponent(bin)}/scan`, void 0, BIN_TIMEOUT_MS, [400]);
	}
	function printBinOnZebra(bin) {
		return request("POST", `/api/bins/${encodeURIComponent(bin)}/print-zebra`, void 0, BIN_TIMEOUT_MS, [400]);
	}
	function readHeldLabels() {
		return request("GET", "/api/bins/held");
	}
	function sendHeldToCvp(id) {
		return request("POST", `/api/held/${id}/send-cvp`, void 0, TIMEOUT_MS, [409]);
	}
	function printHeldOnZebra(id) {
		return request("POST", `/api/held/${id}/print-zebra`, void 0, TIMEOUT_MS, [409]);
	}
	function readRecentLabels(limit = 20) {
		return request("GET", `/api/labels?limit=${limit}`);
	}
	async function sendHint(hint) {
		try {
			await request("POST", "/api/hint", {
				...hint,
				parcelIndex: 1,
				expectedCount: 1
			});
		} catch (error) {
			debug("The CVP bridge did not take the hint.", error);
		}
	}
	function request(method, path, body, timeout = TIMEOUT_MS, answeredStatuses = []) {
		const base = Settings.cvpBridgeUrl.trim().replace(/\/+$/, "");
		if (!base) return Promise.reject(new CvpBridgeError("Het adres van de CVP-brug is niet ingesteld."));
		return new Promise((resolve, reject) => {
			_GM_xmlhttpRequest({
				method,
				url: base + path,
				timeout,
				headers: body ? { "Content-Type": "application/json" } : void 0,
				data: body ? JSON.stringify(body) : void 0,
				onload: (response) => {
					if (!(response.status >= 200 && response.status < 300 || answeredStatuses.includes(response.status))) {
						reject(new CvpBridgeError(`De CVP-brug antwoordde ${response.status}.`));
						return;
					}
					if (response.status == 202 || response.status == 204 || !response.responseText) {
						resolve(void 0);
						return;
					}
					try {
						resolve(JSON.parse(response.responseText));
					} catch {
						reject(new CvpBridgeError("De CVP-brug gaf een antwoord dat niet te lezen is."));
					}
				},
				onerror: () => reject(new CvpBridgeError("De CVP-brug is niet bereikbaar.")),
				ontimeout: () => reject(new CvpBridgeError("De CVP-brug reageert niet."))
			});
		});
	}
	var CvpRefusal = class extends Error {
		tone;
		order;
		parcelsUrl;
		constructor(message, tone = "warning", order, parcelsUrl) {
			super(message);
			this.tone = tone;
			this.order = order;
			this.parcelsUrl = parcelsUrl;
		}
	};
	var REQUEST_TIMEOUT_MS = 3e4;
	var ANNOUNCE_TIMEOUT_MS = 9e4;
	var parser = new DOMParser();
	async function completeSingleLine(barcode, options) {
		options.onStep("search");
		const opened = await findOrder(barcode, options.skip, options.maxUnits);
		const { order } = opened;
		options.onStep("open", order);
		const parcelsUrl = `${PACKING_PORTAL_URL}/Parcels?reservationId=${encodeURIComponent(order.reservationId)}&allowCashOnDelivery=False`;
		let written = false;
		const refuse = (message, tone = "error") => new CvpRefusal(message, tone, order, written ? parcelsUrl + PARCELS_RETURN_HASH : void 0);
		try {
			assertCvpEnvironment(opened.page, refuse);
			if (order.units > 1 && !await options.confirmUnits(order)) throw refuse(`${order.reservationNumber} is niet naar de CVP gestuurd. Pak de order met de hand.`, "warning");
			setLastOpenReservation({
				id: order.reservationId,
				number: order.reservationNumber
			});
			const details = getReservationDetailsFromOverview(overviewOf(opened.page));
			if (details) cacheReservationDetails(details);
			options.onStep("verify", order);
			const verification = overviewOf(opened.page);
			verification.querySelectorAll("input[id^='ReservationRowsNotInCarriers_'][id$='__Collected']").forEach((collected) => collected.value = "true");
			written = true;
			let page = await portalPage(`${PACKING_PORTAL_URL}/Reservations/Update`, "De verificatie", {
				method: "POST",
				body: formBody(verification)
			});
			if (page.querySelector("#ReservationId")?.getAttribute("value") != order.reservationId || !page.querySelector("#ParcelsContainer")) throw refuse(`De verificatie van ${order.reservationNumber} kwam niet uit op de pakketpagina.`);
			assertCvpEnvironment(page, refuse);
			if (readParcels(page).some((parcel) => parcel.announced || parcel.barcode)) throw refuse(`Een pakket van ${order.reservationNumber} is al aangemeld. Rond de order af in Pack & Ship.`);
			options.onStep("parcel", order);
			page = await shapeOneEmptyParcel(page, order, parcelsUrl, refuse);
			page = await fillParcel(page, order, refuse);
			options.onStep("announce", order);
			const result = await announce(page, order, refuse);
			setLastCompletedReservation({
				id: order.reservationId,
				number: order.reservationNumber
			});
			recordCompletedReservation({
				id: order.reservationId,
				number: order.reservationNumber,
				completedAt: Date.now(),
				customer: order.customer,
				parcels: result.parcels,
				failed: result.failure != void 0
			});
			if (result.failure) throw refuse(`Aanmelden van ${order.reservationNumber} geweigerd: ${result.failure}`);
			return {
				...order,
				trackings: result.trackings
			};
		} catch (error) {
			if (error instanceof CvpRefusal) throw error;
			console.error(`Pack&Ship Extended could not complete ${order.reservationNumber} for the CVP.`, error);
			throw refuse(error instanceof Error ? error.message : String(error));
		}
	}
	async function findOrder(barcode, skip, maxUnits) {
		let answer = await portalPage(`${PACKING_PORTAL_URL}/Reservations/Search?${searchQuery(barcode)}`, "De zoekopdracht");
		if (evaluateSearchResponse(answer.body) == ReservationSearchResponseType.UnfinishedRun) {
			await handleUnfinishedRun(answer.body);
			answer = await portalPage(`${PACKING_PORTAL_URL}/Reservations/Search?${searchQuery(barcode)}`, "De zoekopdracht");
		}
		switch (evaluateSearchResponse(answer.body)) {
			case ReservationSearchResponseType.ContinueVerification: {
				const verdict = judge(answer, "", maxUnits);
				if (typeof verdict == "string") throw new CvpRefusal(verdict);
				if (skip.has(verdict.order.reservationNumber)) throw new CvpRefusal(`${verdict.order.reservationNumber} is hier al eens mislukt. Rond hem af in Pack & Ship.`);
				return verdict;
			}
			case ReservationSearchResponseType.SelectionModal: return pickFromList(answer, skip, maxUnits);
			case ReservationSearchResponseType.UnfinishedRun: throw new CvpRefusal("De raapronde van deze reservering kon niet worden afgerond. Rond hem af in RetailVista.", "error");
			default: throw new CvpRefusal(alertText(answer) || "Geen open order met dit product.");
		}
	}
	async function pickFromList(answer, skip, maxUnits) {
		const list = retrieveModalData(answer.body);
		const physical = (reservation) => reservation.products.filter((product) => !/verzendkosten/i.test(product.description));
		const listedUnits = (reservation) => physical(reservation).reduce((sum, product) => sum + quantity(product.amount), 0);
		const singleProduct = [...list.singleLineReservations, ...maxUnits > 1 ? list.validReservations.filter((reservation) => physical(reservation).length == 1) : []];
		const candidates = singleProduct.filter((reservation) => reservation.url && !skip.has(String(reservation.reservationNumber))).sort((first, second) => listedUnits(first) - listedUnits(second));
		if (candidates.length == 0) {
			if (singleProduct.length > 0) throw new CvpRefusal("De orders met dit product zijn hier al eens mislukt, of nog niet volledig geraapt.");
			throw new CvpRefusal(list.validReservations.length + list.invalidReservations.length > 0 ? "Dit product staat alleen in orders met meer artikelen. Die gaan niet over de CVP." : "Geen open order met dit product.");
		}
		const reasons = [];
		for (const candidate of candidates) {
			const verdict = judge(await portalPage(candidate.url, "Het openen van de reservering"), candidate.saleOrderReference, maxUnits);
			if (typeof verdict != "string") return verdict;
			debug(`CVP: passing over ${candidate.reservationNumber}:`, verdict);
			reasons.push(verdict);
		}
		const distinct = [...new Set(reasons)];
		throw new CvpRefusal(distinct.length == 1 ? distinct[0] : "Geen order met dit product kan over de CVP.");
	}
	function judge(page, orderReference, maxUnits) {
		const overview = page.querySelector("#ReservationOverview");
		if (!overview) return alertText(page) || "De reservering kon niet worden geopend.";
		const details = getReservationDetailsFromOverview(overview);
		const physical = (details?.products ?? []).filter((product) => !/verzendkosten/i.test(product.description));
		const units = physical.reduce((sum, product) => sum + product.requiredQuantity, 0);
		if (physical.length != 1) return "Dit product staat alleen in orders met meer artikelen. Die gaan niet over de CVP.";
		if (units < 1) return "De reservering noemt geen aantal voor dit product.";
		if (units > maxUnits) return maxUnits == 1 ? `Deze order is voor ${units} stuks. Op deze CVP gaan alleen orders van één stuk.` : `Deze order is voor ${units} stuks. Op deze CVP gaan orders van ten hoogste ${maxUnits}.`;
		if (isStorePickup(getCurrentTransport(page))) return "Dit is een afhaalorder. Die gaat niet over de CVP.";
		return {
			page,
			order: {
				reservationId: page.querySelector("#ReservationId")?.getAttribute("value") ?? "",
				reservationNumber: details.id,
				orderReference: orderReference || readOrderReference(page),
				customer: getCurrentCustomerName(page),
				product: physical[0].description,
				units
			}
		};
	}
	function searchQuery(barcode) {
		const params = new URLSearchParams();
		const form = document.querySelector("#frmReservations");
		if (form) {
			for (const [key, value] of new FormData(form)) if (typeof value == "string") params.append(key, value);
		}
		params.set(document.querySelector("#Productbarcode")?.name || "Productbarcode", barcode);
		params.set(document.querySelector("#ReservationNumber")?.name || "ReservationNumber", "");
		return params.toString();
	}
	function readParcels(page) {
		const fields = new Map();
		for (const input of page.querySelectorAll("input[name^='Items[']")) {
			const match = input.name.match(/^Items\[(\d+)\]\.(\w+)$/);
			if (match) {
				const index = Number(match[1]);
				fields.set(index, {
					...fields.get(index),
					[match[2]]: input.value.trim()
				});
			}
		}
		return [...fields.entries()].filter(([, parcel]) => parcel.ItemId != void 0).sort(([first], [second]) => first - second).map(([index, parcel]) => ({
			index,
			itemId: parcel.ItemId,
			announced: /^true$/i.test(parcel.Announced ?? ""),
			barcode: parcel.Barcode ?? ""
		}));
	}
	function readItems(page) {
		const items = [];
		for (const input of page.querySelectorAll("input[name^='Items['][name$='].Amount']")) {
			const match = input.name.match(/^Items\[(\d+)\]\.Items\[(\d+)\]\.Amount$/);
			const amount = quantity(input.value);
			if (match && amount > 0) items.push({
				parcel: Number(match[1]),
				index: Number(match[2]),
				amount
			});
		}
		return items;
	}
	async function shapeOneEmptyParcel(page, order, parcelsUrl, refuse) {
		const leftovers = readItems(page).length;
		for (let round = 0; readItems(page).length > 0; round++) {
			if (round >= leftovers) throw refuse(`De artikelen in de pakketten van ${order.reservationNumber} gaan er niet uit.`);
			const items = readItems(page);
			page = await postParcelForm(page, "Update", refuse, (form) => {
				for (const item of items) {
					setField(form, `Items[${item.parcel}].Items[${item.index}].Amount`, "0");
					setField(form, `Items[${item.parcel}].Items[${item.index}].Active`, "True");
				}
			});
		}
		const surplus = readParcels(page).slice(1).reverse();
		for (const parcel of surplus) {
			const response = await portalFetch(`${PACKING_PORTAL_URL}/Parcels/Delete?itemId=${encodeURIComponent(parcel.itemId)}`, "Een pakket verwijderen", { method: "DELETE" });
			if (!response.ok) throw refuse(`Een pakket van ${order.reservationNumber} verwijderen gaf HTTP ${response.status}.`);
		}
		if (surplus.length > 0) page = await portalPage(parcelsUrl, "De pakketpagina");
		if (readParcels(page).length == 0) {
			const add = (page.querySelector("#add-parcel")?.getAttribute("href") ?? "").match(/newParcel\(\s*\d+\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(true|false)\s*\)/i);
			if (!add) throw refuse(`De pakketpagina van ${order.reservationNumber} heeft geen pakket en geen manier om er een te maken.`);
			const parcelForm = (await portalPage(`${PACKING_PORTAL_URL}/Parcels/Create?${new URLSearchParams({
				reservationId: order.reservationId,
				parcelServiceId: add[1],
				parcelServiceCarrierId: add[2],
				cashOnDelivery: add[3].toLowerCase()
			})}`, "Een pakket maken")).querySelector("#parcelForm");
			if (!parcelForm) throw refuse(`Een pakket maken voor ${order.reservationNumber} gaf geen formulier.`);
			const saved = await portalFetch(`${PACKING_PORTAL_URL}/Parcels/Edit`, "Het pakket opslaan", {
				method: "POST",
				body: formBody(parcelForm)
			});
			if (!saved.ok) throw refuse(`Een pakket opslaan voor ${order.reservationNumber} gaf HTTP ${saved.status}.`);
			page = await portalPage(parcelsUrl, "De pakketpagina");
		}
		const parcels = readParcels(page);
		if (parcels.length != 1 || readItems(page).length > 0) throw refuse(`De pakketpagina van ${order.reservationNumber} heeft ${parcels.length} pakketten en ${readItems(page).length} artikelen erin, verwacht één leeg pakket.`);
		return page;
	}
	async function fillParcel(page, order, refuse) {
		const specify = page.querySelector("input[name='SpecifyProductsInReservationParcels']");
		if (!/^true$/i.test(specify?.value ?? "")) return page;
		const row = getVerificationRows(page).find((candidate) => !/verzendkosten/i.test(candidate.description));
		if (!row?.mainBarcode) throw refuse(`De pakketpagina van ${order.reservationNumber} noemt het product niet.`);
		const parcel = readParcels(page)[0];
		for (let unit = 0; unit < order.units; unit++) {
			page = await postParcelForm(page, "VerifyProduct", refuse, (form) => {
				setField(form, `Items[${parcel.index}].Active`, "True");
				const scan = form.querySelector("#productBarcode");
				if (scan) scan.value = row.mainBarcode;
			});
			if (page.querySelector("#VerificationAmount")) {
				page = await postParcelForm(page, "VerifyProductAmount", refuse, (form) => {
					setField(form, `Items[${parcel.index}].Active`, "True");
					const amount = form.querySelector("#VerificationAmount");
					if (amount) amount.value = String(order.units);
				});
				break;
			}
		}
		const inParcel = readItems(page).reduce((sum, item) => sum + item.amount, 0);
		if (inParcel != order.units) throw refuse(`Na het scannen zitten er ${inParcel} artikelen in het pakket van ${order.reservationNumber}, verwacht ${order.units}.`);
		return page;
	}
	async function announce(page, order, refuse) {
		const container = page.querySelector("#ParcelsContainer");
		const button = Array.from(container?.querySelectorAll("button, a") ?? []).find((element) => /\/CompleteReservations\?/.test(element.getAttribute("onclick") ?? element.getAttribute("href") ?? ""));
		const target = (button?.getAttribute("onclick") ?? button?.getAttribute("href") ?? "").match(/['"]([^'"]*\/CompleteReservations\?[^'"]*)['"]/)?.[1];
		if (!button || !target) throw refuse(`De pakketpagina van ${order.reservationNumber} heeft geen knop om aan te kondigen.`);
		if (button.hasAttribute("disabled")) throw refuse(`Pack & Ship laat ${order.reservationNumber} nog niet aankondigen.`);
		await sendHint({
			reservation: order.reservationNumber,
			order: order.orderReference,
			customerName: order.customer
		});
		const result = await portalPage(new URL(target, PACKING_PORTAL_URL).href, "Het aankondigen", void 0, ANNOUNCE_TIMEOUT_MS);
		if (!result.querySelector("#ReservationContainer")) throw refuse(`Het resultaat van aankondigen voor ${order.reservationNumber} is niet te lezen. Kijk in Pack & Ship.`);
		const failures = Array.from(result.querySelectorAll(COMPLETED_STEP_SELECTOR)).filter((step) => step.querySelector(COMPLETED_STEP_ERROR_SELECTOR)).map((step) => {
			const detail = text(step.querySelector(COMPLETED_STEP_DETAIL_SELECTOR));
			const scope = step.cloneNode(true);
			scope.querySelectorAll(`${COMPLETED_STEP_DETAIL_SELECTOR}, .material-icons`).forEach((part) => part.remove());
			return [text(scope), detail].filter(Boolean).join(": ");
		});
		const cards = Array.from(result.querySelectorAll(COMPLETED_PARCEL_SELECTOR));
		return {
			trackings: cards.map((card) => Array.from(card.querySelectorAll(`${COMPLETED_PARCEL_TITLE_SELECTOR}, ${COMPLETED_PARCEL_FIELD_SELECTOR}`)).map((cell) => text(cell).match(/^barcode:\s*(\S+)$/i)?.[1]).find(Boolean)).filter((tracking) => Boolean(tracking)),
			parcels: cards.length,
			failure: failures.length > 0 ? failures.join("; ") : void 0
		};
	}
	async function postParcelForm(page, route, refuse, fill) {
		const form = overviewOf(page);
		fill(form);
		const response = await portalFetch(`${PACKING_PORTAL_URL}/Parcels/${route}`, "De pakketpagina", {
			method: "POST",
			body: formBody(form)
		});
		const answer = await response.text();
		if (!response.ok) throw refuse(`Parcels/${route} gaf HTTP ${response.status}.`);
		const container = page.querySelector("#ParcelsContainer");
		if (!container) throw refuse("De pakketpagina is haar pakketten kwijt.");
		container.innerHTML = answer;
		const alert = container.querySelector("#alert");
		if (alert) throw refuse(`De portal weigerde het: ${text(alert).replace(/^×\s*/, "")}`);
		return page;
	}
	function assertCvpEnvironment(page, refuse) {
		const environment = getSessionEnvironmentName(page);
		if (environment && !isCvpEnvironment(environment)) throw refuse(`De sessie staat op omgeving "${environment}": het label zou daar printen. Ververs de pagina.`);
	}
	function overviewOf(page) {
		const form = page.querySelector("#ReservationOverview");
		if (!form) throw new CvpRefusal("De pagina van de reservering is niet te lezen.", "error");
		return form;
	}
	function setField(form, name, value) {
		const input = form.querySelector(`input[name='${name}']`);
		if (input) input.value = value;
	}
	function formBody(form) {
		const body = new URLSearchParams();
		for (const [key, value] of new FormData(form)) if (typeof value == "string") body.append(key, value);
		return body;
	}
	async function portalPage(url, what, init, timeout = REQUEST_TIMEOUT_MS) {
		const response = await portalFetch(url, what, init, timeout);
		if (!response.ok) throw new CvpRefusal(`${what} gaf HTTP ${response.status}.`, "error");
		return parser.parseFromString(await response.text(), "text/html");
	}
	async function portalFetch(url, what, init, timeout = REQUEST_TIMEOUT_MS) {
		let response;
		try {
			response = await fetch(url, {
				cache: "no-store",
				...init,
				signal: AbortSignal.timeout(timeout)
			});
		} catch (error) {
			console.error(`Pack&Ship Extended: ${what} failed.`, error);
			throw new CvpRefusal(`${what} lukte niet: de portal reageert niet.`, "error");
		}
		if (/\/Identity\/Account\/Login/i.test(response.url)) throw new CvpRefusal("De sessie van Pack & Ship is verlopen. Log opnieuw in.", "error");
		return response;
	}
	function alertText(page) {
		return Array.from(page.querySelectorAll(".alert")).map((alert) => {
			const copy = alert.cloneNode(true);
			copy.querySelectorAll("button").forEach((button) => button.remove());
			return text(copy);
		}).filter(Boolean).join(" ");
	}
	function readOrderReference(page) {
		return text(page.querySelector(`[id^='ReservationSummary'] > div:nth-child(3)`)).split(" ")[2] ?? "";
	}
	function quantity(value) {
		return Number(value.split(",")[0]) || 0;
	}
	function text(element) {
		return (element?.textContent ?? "").replace(/\s+/g, " ").trim();
	}
	var _hoisted_1$2 = { class: "pse-cvp-status-head" };
	var _hoisted_2$2 = { class: "pse-cvp-status-titles" };
	var _hoisted_3$1 = { class: "pse-cvp-status-machine" };
	var _hoisted_4$1 = {
		key: 0,
		class: "pse-cvp-status-note"
	};
	var _hoisted_5$1 = {
		key: 1,
		class: "pse-cvp-status-rows"
	};
	var _hoisted_6$1 = {
		key: 2,
		class: "pse-cvp-status-foot"
	};
	var _hoisted_7$1 = { key: 0 };
	var POLL_MS = 4e3;
	var CvpStatusPanel_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "CvpStatusPanel",
		emits: ["reachable"],
		setup(__props, { emit: __emit }) {
			const emit = __emit;
			const UNREACHABLE_MACHINE = new Set(["not connected", "unreachable"]);
			const health = ref();
			const unreachable = ref("");
			const checkedAt = ref();
			let timer;
			let stopped = false;
			onMounted(poll);
			onBeforeUnmount(() => {
				stopped = true;
				clearTimeout(timer);
			});
			async function poll() {
				try {
					health.value = await readBridgeHealth();
					unreachable.value = "";
				} catch (error) {
					health.value = void 0;
					unreachable.value = error instanceof Error ? error.message : String(error);
				}
				checkedAt.value = Date.now();
				emit("reachable", Boolean(health.value) && !UNREACHABLE_MACHINE.has(health.value.machineState));
				if (!stopped) timer = setTimeout(poll, POLL_MS);
			}
			const machine = computed(() => {
				if (!health.value) return {
					label: "Machine",
					value: "Onbekend",
					tone: "off"
				};
				switch (health.value.machineState) {
					case "ready": return {
						label: "Machine",
						value: "Klaar",
						tone: "ok"
					};
					case "ok": return {
						label: "Machine",
						value: "Klaar",
						tone: "ok"
					};
					case "busy": return {
						label: "Machine",
						value: "Bezig",
						tone: "wait"
					};
					case "not connected": return {
						label: "Machine",
						value: "Niet verbonden",
						tone: "bad"
					};
					case "unreachable": return {
						label: "Machine",
						value: "Niet bereikbaar",
						tone: "bad"
					};
					default: return {
						label: "Machine",
						value: health.value.machineState,
						tone: "wait"
					};
				}
			});
			const rows = computed(() => {
				const current = health.value;
				if (!current) return [];
				const list = [
					{
						label: "Labelpoort",
						value: current.listenerUp ? "Luistert" : current.listenerError || "Uit",
						tone: current.listenerUp ? "ok" : "bad"
					},
					{
						label: "Wachtrij",
						value: current.queueDepth == 1 ? "1 label" : `${current.queueDepth} labels`,
						tone: current.queueDepth > 0 ? "wait" : "ok"
					},
					{
						label: "Zebra",
						value: current.zebraReachable ? "Bereikbaar" : "Niet bereikbaar",
						tone: current.zebraReachable ? "ok" : "bad"
					}
				];
				if (current.putWallState != null) {
					list.push({
						label: "Sorteerwand",
						value: putWallLabel(current.putWallState),
						tone: current.putWallState == "ok" ? "ok" : "bad"
					});
					list.push({
						label: "Bakken met label",
						value: current.heldCount == 1 ? "1 wacht op scan" : `${current.heldCount} wachten op scan`,
						tone: current.heldCount > 0 ? "wait" : "ok"
					});
				}
				return list;
			});
			function putWallLabel(state) {
				switch (state) {
					case "ok": return "Verbonden";
					case "unreachable": return "Niet bereikbaar";
					case "token rejected": return "Sleutel geweigerd";
					case "no token": return "Geen sleutel";
					default: return state;
				}
			}
			const checkedLabel = computed(() => checkedAt.value ? new Date(checkedAt.value).toLocaleTimeString("nl-NL", {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit"
			}) : "");
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("aside", { class: normalizeClass(["pse-cvp-status", `is-${unreachable.value ? "bad" : machine.value.tone}`]) }, [
					createBaseVNode("header", _hoisted_1$2, [_cache[1] || (_cache[1] = createBaseVNode("span", {
						class: "pse-cvp-status-dot",
						"aria-hidden": "true"
					}, null, -1)), createBaseVNode("span", _hoisted_2$2, [_cache[0] || (_cache[0] = createBaseVNode("span", { class: "pse-cvp-status-kicker" }, "CVP-500", -1)), createBaseVNode("span", _hoisted_3$1, toDisplayString(unreachable.value ? "Brug niet bereikbaar" : machine.value.value), 1)])]),
					unreachable.value ? (openBlock(), createElementBlock("p", _hoisted_4$1, toDisplayString(unreachable.value) + " Controleer of de CVP Bridge op deze computer draait. ", 1)) : createCommentVNode("", true),
					rows.value.length > 0 ? (openBlock(), createElementBlock("dl", _hoisted_5$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
						return openBlock(), createElementBlock(Fragment, { key: row.label }, [createBaseVNode("dt", null, toDisplayString(row.label), 1), createBaseVNode("dd", { class: normalizeClass(`is-${row.tone}`) }, toDisplayString(row.value), 3)], 64);
					}), 128))])) : createCommentVNode("", true),
					checkedLabel.value ? (openBlock(), createElementBlock("footer", _hoisted_6$1, [health.value ? (openBlock(), createElementBlock("span", _hoisted_7$1, "Brug " + toDisplayString(health.value.version), 1)) : createCommentVNode("", true), createBaseVNode("span", null, "Bijgewerkt " + toDisplayString(checkedLabel.value), 1)])) : createCommentVNode("", true)
				], 2);
			};
		}
	}), [["__scopeId", "data-v-c2a17cf7"]]);
	var _hoisted_1$1 = { class: "pse-cvp" };
	var _hoisted_2$1 = { class: "pse-cvp-layout" };
	var _hoisted_3 = { class: "pse-cvp-main" };
	var _hoisted_4 = { class: "pse-cvp-card" };
	var _hoisted_5 = { class: "pse-cvp-field" };
	var _hoisted_6 = ["disabled"];
	var _hoisted_7 = {
		key: 0,
		class: "pse-cvp-queue"
	};
	var _hoisted_8 = { class: "pse-cvp-result-head" };
	var _hoisted_9 = { class: "pse-cvp-result-kind" };
	var _hoisted_10 = { class: "pse-cvp-result-time" };
	var _hoisted_11 = { class: "pse-cvp-result-title" };
	var _hoisted_12 = {
		key: 0,
		class: "pse-cvp-spinner",
		"aria-hidden": "true"
	};
	var _hoisted_13 = {
		key: 0,
		class: "pse-cvp-steps"
	};
	var _hoisted_14 = {
		key: 1,
		class: "pse-cvp-facts"
	};
	var _hoisted_15 = { class: "pse-cvp-mono" };
	var _hoisted_16 = {
		key: 3,
		class: "pse-cvp-detail"
	};
	var _hoisted_17 = {
		key: 4,
		class: "pse-cvp-detail"
	};
	var _hoisted_18 = {
		key: 5,
		class: "pse-cvp-held"
	};
	var _hoisted_19 = {
		key: 0,
		class: "pse-cvp-held-note"
	};
	var _hoisted_20 = {
		key: 1,
		class: "pse-cvp-held-note"
	};
	var _hoisted_21 = {
		key: 2,
		class: "pse-cvp-held-list"
	};
	var _hoisted_22 = { class: "pse-cvp-held-text" };
	var _hoisted_23 = { class: "pse-cvp-mono" };
	var _hoisted_24 = { class: "pse-cvp-held-age" };
	var _hoisted_25 = { class: "pse-cvp-held-buttons" };
	var _hoisted_26 = ["disabled", "onClick"];
	var _hoisted_27 = ["disabled", "onClick"];
	var _hoisted_28 = {
		key: 6,
		class: "pse-cvp-actions"
	};
	var _hoisted_29 = ["disabled"];
	var _hoisted_30 = {
		key: 1,
		class: "pse-cvp-empty"
	};
	var _hoisted_31 = {
		key: 2,
		class: "pse-cvp-history"
	};
	var _hoisted_32 = { class: "pse-cvp-history-code" };
	var _hoisted_33 = { class: "pse-cvp-history-text" };
	var _hoisted_34 = { class: "pse-cvp-history-time" };
	var _hoisted_35 = { class: "pse-cvp-count-units" };
	var _hoisted_36 = { class: "pse-cvp-count-order" };
	var _hoisted_37 = { class: "pse-cvp-count-lead" };
	var _hoisted_38 = { class: "pse-cvp-count-scanned" };
	var _hoisted_39 = {
		key: 0,
		class: "pse-cvp-count-problem",
		role: "alert"
	};
	var _hoisted_40 = ["disabled"];
	var HISTORY_LIMIT = 12;
	var LABEL_POLL_MS = 2e3;
	var LABEL_FOLLOW_MS = 3 * 6e4;
	var CvpStationPage_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "CvpStationPage",
		setup(__props) {
			const STEPS = [
				{
					step: "search",
					label: "Zoeken"
				},
				{
					step: "open",
					label: "Openen"
				},
				{
					step: "verify",
					label: "Verifiëren"
				},
				{
					step: "parcel",
					label: "Pakket"
				},
				{
					step: "announce",
					label: "Aanmelden"
				}
			];
			const STEP_TITLES = {
				search: "Order zoeken",
				open: "Reservering openen",
				verify: "Producten verifiëren",
				parcel: "Pakket maken",
				announce: "Aanmelden bij de vervoerder"
			};
			const scanValue = ref("");
			const scanInput = useTemplateRef("scanInput");
			const cvpReachable = ref();
			function onReachable(value) {
				const reopened = value && !cvpReachable.value;
				cvpReachable.value = value;
				if (reopened) nextTick(focusScanIfIdle);
			}
			const jobs = ref([]);
			let nextId = 1;
			const failedReservations = new Set();
			const current = computed(() => jobs.value[0]);
			const earlier = computed(() => jobs.value.slice(1));
			const waiting = computed(() => jobs.value.filter((job) => job.state == "waiting").length);
			let working = false;
			let unmounted = false;
			onMounted(() => {
				getSearchBlock()?.classList.add("pse-portal-replaced");
				warmUpAudio();
				focusScan();
				window.addEventListener("focus", focusScanIfIdle);
			});
			onBeforeUnmount(() => {
				unmounted = true;
				window.removeEventListener("focus", focusScanIfIdle);
				counting.value?.answer(false);
			});
			function focusScan() {
				afterReveal(() => scanInput.value?.focus());
			}
			function focusScanIfIdle() {
				if (!document.activeElement || document.activeElement == document.body) focusScan();
			}
			function onScan() {
				const code = scanValue.value.trim();
				scanValue.value = "";
				if (!code || !cvpReachable.value) return;
				const job = reactive({
					id: nextId++,
					kind: BIN_CODE_PATTERN.test(code.toUpperCase()) ? "bin" : "order",
					code: BIN_CODE_PATTERN.test(code.toUpperCase()) ? code.toUpperCase() : code,
					state: "waiting",
					scannedAt: Date.now()
				});
				jobs.value.unshift(job);
				jobs.value.splice(HISTORY_LIMIT);
				if (job.kind == "bin") runBin(job);
				else runOrders();
			}
			async function runOrders() {
				if (working) return;
				working = true;
				try {
					for (let job = nextWaiting(); job && !unmounted; job = nextWaiting()) await runOrder(job);
				} finally {
					working = false;
				}
			}
			function nextWaiting() {
				return [...jobs.value].reverse().find((job) => job.kind == "order" && job.state == "waiting");
			}
			async function runOrder(job) {
				job.state = "working";
				try {
					const completed = await completeSingleLine(job.code, {
						skip: failedReservations,
						maxUnits: Settings.cvpMaxUnits,
						onStep: (step, order) => {
							job.step = step;
							job.order = order ?? job.order;
						},
						confirmUnits: (order) => askUnits(job, order)
					});
					job.order = completed;
					job.trackings = completed.trackings;
					job.state = "done";
					playSound("success");
					followLabel(job);
				} catch (error) {
					const refusal = error instanceof CvpRefusal ? error : new CvpRefusal(error instanceof Error ? error.message : String(error), "error");
					if (!(error instanceof CvpRefusal)) console.error("Pack&Ship Extended could not complete a scan for the CVP.", error);
					job.order = refusal.order ?? job.order;
					job.message = refusal.message;
					job.parcelsUrl = refusal.parcelsUrl;
					job.state = refusal.tone == "error" ? "failed" : "refused";
					if (refusal.parcelsUrl && refusal.order) failedReservations.add(refusal.order.reservationNumber);
					playSound(refusal.tone == "error" ? "error" : "warning");
				}
				focusScanIfIdle();
			}
			const counting = ref(null);
			const countInput = useTemplateRef("countInput");
			const TYPED_COUNT = /^\d{1,4}$/;
			function askUnits(job, order) {
				return new Promise((resolve) => {
					counting.value = {
						job,
						order,
						scanned: 1,
						typed: "",
						answer: (yes) => {
							counting.value = null;
							if (!yes) failedReservations.add(order.reservationNumber);
							resolve(yes);
						}
					};
					nextTick(() => countInput.value?.focus());
				});
			}
			function onCount() {
				const ask = counting.value;
				if (!ask) return;
				const value = ask.typed.trim();
				ask.typed = "";
				if (!value) return;
				if (value == ask.job.code) {
					ask.scanned++;
					ask.problem = void 0;
					if (ask.scanned >= ask.order.units) ask.answer(true);
					else playSound("success");
					return;
				}
				if (TYPED_COUNT.test(value)) {
					if (Number(value) == ask.order.units) ask.answer(true);
					else {
						ask.problem = `Geteld: ${Number(value)}. De order is voor ${ask.order.units} stuks. Tel opnieuw, of pak de order met de hand.`;
						playSound("warning");
					}
					return;
				}
				ask.problem = "Dat is een ander artikel. Bevestig eerst deze order, of pak hem met de hand, en scan het dan opnieuw.";
				playSound("warning");
			}
			const typedMatches = computed(() => counting.value != null && TYPED_COUNT.test(counting.value.typed.trim()) && Number(counting.value.typed.trim()) == counting.value.order.units);
			const LABEL_FINAL = new Set([
				"Produced",
				"Retracted",
				"FallbackPrinted",
				"Duplicate",
				"Stale",
				"Error",
				"Released",
				"Removed"
			]);
			async function followLabel(job) {
				const trackings = new Set(job.trackings ?? []);
				if (trackings.size == 0) return;
				const until = Date.now() + LABEL_FOLLOW_MS;
				while (!unmounted && Date.now() < until && jobs.value.includes(job)) {
					try {
						const label = (await readRecentLabels(30)).find((candidate) => candidate.tracking && trackings.has(candidate.tracking));
						if (label) {
							job.labelStatus = label.status;
							job.labelError = label.error;
							if (LABEL_FINAL.has(label.status)) return;
						}
					} catch {
						return;
					}
					await new Promise((resolve) => setTimeout(resolve, LABEL_POLL_MS));
				}
			}
			function labelStatusText(job) {
				switch (job.labelStatus) {
					case void 0: return "Wacht op het label bij de CVP-brug";
					case "Received": return "Label ontvangen door de CVP-brug";
					case "Staged": return "Klaar in de machine";
					case "Scanned": return "In de machine";
					case "Produced": return "Doos gemaakt";
					case "Retracted": return "Teruggezet door de machine";
					case "FallbackPrinted": return "Op de Zebra geprint";
					case "Duplicate": return "Dubbel label, niet opnieuw naar de machine";
					case "Error": return `Fout bij de CVP-brug${job.labelError ? `: ${job.labelError}` : ""}`;
					default: return job.labelStatus;
				}
			}
			function labelTone(job) {
				switch (job.labelStatus) {
					case "Staged":
					case "Scanned":
					case "Produced": return "ok";
					case "Error":
					case "Retracted":
					case "Duplicate": return "bad";
					default: return "wait";
				}
			}
			const BIN_DONE = new Set([
				"released",
				"printed_zebra",
				"already_released",
				"on_machine"
			]);
			const BIN_WAIT = new Set([
				"waiting_for_bins",
				"label_not_ready",
				"label_not_arrived",
				"not_complete"
			]);
			async function runBin(job, zebra = false) {
				job.state = "working";
				job.busy = true;
				try {
					const answer = zebra ? await printBinOnZebra(job.code) : await scanBin(job.code);
					job.bin = answer;
					job.message = withBinLabels(answer.message);
					if (BIN_DONE.has(answer.result)) {
						job.state = "done";
						playSound("success");
					} else if (BIN_WAIT.has(answer.result) && !answer.isProblem) {
						job.state = "wait";
						playSound("warning");
					} else {
						job.state = answer.isProblem ? "failed" : "refused";
						playSound(answer.isProblem ? "error" : "warning");
					}
					if (answer.showHeldList) await loadHeld(job);
				} catch (error) {
					job.message = error instanceof Error ? error.message : String(error);
					job.state = "failed";
					playSound("error");
				} finally {
					job.busy = false;
				}
				focusScanIfIdle();
			}
			const confirmingHeld = ref(null);
			async function loadHeld(job) {
				job.heldError = void 0;
				try {
					job.held = await readHeldLabels();
				} catch (error) {
					job.held = void 0;
					job.heldError = `${error instanceof Error ? error.message : String(error)} Kies het label in het venster van de CVP-brug.`;
				}
			}
			async function heldToMachine(job, label) {
				if (confirmingHeld.value != label.id) {
					confirmingHeld.value = label.id;
					return;
				}
				confirmingHeld.value = null;
				await heldAction(job, () => sendHeldToCvp(label.id), `${label.tracking} is naar de machine gestuurd.`);
			}
			async function heldToZebra(job, label) {
				confirmingHeld.value = null;
				await heldAction(job, () => printHeldOnZebra(label.id), `${label.tracking ?? "Het label"} is op de Zebra geprint.`);
			}
			async function heldAction(job, action, done) {
				job.busy = true;
				try {
					const answer = await action();
					job.heldMessage = answer.ok ? done : `Niet gelukt: ${answer.message}`;
					job.heldTone = answer.ok ? "ok" : "bad";
					playSound(answer.ok ? "success" : "error");
				} catch (error) {
					job.heldMessage = error instanceof Error ? error.message : String(error);
					job.heldTone = "bad";
					playSound("error");
				} finally {
					job.busy = false;
				}
				await loadHeld(job);
				focusScanIfIdle();
			}
			function heldAge(label) {
				const minutes = Math.max(0, Math.round((Date.now() - new Date(label.receivedAt).getTime()) / 6e4));
				return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} u ${String(minutes % 60).padStart(2, "0")}`;
			}
			function title(job) {
				if (job.kind == "bin") switch (job.state) {
					case "waiting":
					case "working": return `${binLabel(job.code)} naar de machine`;
					case "done": switch (job.bin?.result) {
						case "printed_zebra": return "Op de Zebra geprint";
						case "already_released": return "Bak vrijgegeven";
						case "on_machine": return "Staat al bij de machine";
						default: return "Naar de machine";
					}
					default: return job.message ?? "";
				}
				switch (job.state) {
					case "waiting": return "In de wachtrij";
					case "working":
						if (counting.value?.job == job) return "Aantal tellen";
						return job.step ? STEP_TITLES[job.step] : "Bezig";
					case "done": return "Klaar voor de machine";
					default: return job.message ?? "";
				}
			}
			function tone(job) {
				switch (job.state) {
					case "waiting":
					case "working": return "busy";
					case "done": return "ok";
					case "wait":
					case "refused": return "wait";
					case "failed": return "bad";
				}
			}
			function stepState(job, step) {
				const at = STEPS.findIndex((entry) => entry.step == job.step);
				const index = STEPS.findIndex((entry) => entry.step == step);
				if (job.state == "done" || index < at) return "done";
				return index == at && job.state == "working" ? "active" : "todo";
			}
			function time(at) {
				return new Date(at).toLocaleTimeString("nl-NL", {
					hour: "2-digit",
					minute: "2-digit"
				});
			}
			function codeLabel(job) {
				return job.kind == "bin" ? binLabel(job.code) : job.code;
			}
			function openParcels(url) {
				setBusy(true);
				window.location.href = url;
			}
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$1, [createBaseVNode("div", _hoisted_2$1, [createBaseVNode("main", _hoisted_3, [
					createBaseVNode("section", _hoisted_4, [
						_cache[10] || (_cache[10] = createStaticVNode("<header class=\"pse-cvp-head\" data-v-a40f30ab><span class=\"pse-cvp-icon\" aria-hidden=\"true\" data-v-a40f30ab><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" data-v-a40f30ab><path d=\"M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2\" data-v-a40f30ab></path><path d=\"M8 8v8M11 8v8M14 8v8M17 8v8\" data-v-a40f30ab></path></svg></span><span class=\"pse-cvp-head-text\" data-v-a40f30ab><h2 class=\"pse-cvp-title\" data-v-a40f30ab>CVP-station</h2><p class=\"pse-cvp-subtitle\" data-v-a40f30ab> Scan een artikel om de order af te ronden, of een bak om zijn label naar de machine te sturen. </p></span></header>", 1)),
						createBaseVNode("label", _hoisted_5, [_cache[9] || (_cache[9] = createBaseVNode("span", { class: "pse-cvp-field-label" }, "Scan", -1)), withDirectives(createBaseVNode("input", {
							ref_key: "scanInput",
							ref: scanInput,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => scanValue.value = $event),
							class: "pse-cvp-input",
							type: "text",
							autocomplete: "off",
							spellcheck: "false",
							placeholder: "Artikel of bak",
							disabled: !cvpReachable.value,
							"data-1p-ignore": "",
							"data-lpignore": "true",
							"data-form-type": "other",
							onKeydown: _cache[1] || (_cache[1] = withKeys(withModifiers(($event) => onScan(), ["prevent"]), ["enter"]))
						}, null, 40, _hoisted_6), [[vModelText, scanValue.value]])]),
						waiting.value > 0 ? (openBlock(), createElementBlock("p", _hoisted_7, toDisplayString(waiting.value == 1 ? "1 scan wacht" : `${waiting.value} scans wachten`) + " op de order die nu wordt afgerond. ", 1)) : createCommentVNode("", true)
					]),
					current.value ? (openBlock(), createElementBlock("section", {
						key: 0,
						class: normalizeClass(["pse-cvp-result", `is-${tone(current.value)}`]),
						"aria-live": "polite"
					}, [
						createBaseVNode("div", _hoisted_8, [createBaseVNode("span", _hoisted_9, toDisplayString(current.value.kind == "bin" ? "Bak" : "Artikel") + " · " + toDisplayString(codeLabel(current.value)), 1), createBaseVNode("span", _hoisted_10, toDisplayString(time(current.value.scannedAt)), 1)]),
						createBaseVNode("h3", _hoisted_11, [current.value.state == "working" ? (openBlock(), createElementBlock("span", _hoisted_12)) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(title(current.value)), 1)]),
						current.value.kind == "order" && (current.value.state == "working" || current.value.state == "done") ? (openBlock(), createElementBlock("ol", _hoisted_13, [(openBlock(), createElementBlock(Fragment, null, renderList(STEPS, (entry) => {
							return createBaseVNode("li", {
								key: entry.step,
								class: normalizeClass(`is-${stepState(current.value, entry.step)}`)
							}, toDisplayString(entry.label), 3);
						}), 64))])) : createCommentVNode("", true),
						current.value.order || current.value.bin?.customer || current.value.bin?.orderReference ? (openBlock(), createElementBlock("dl", _hoisted_14, [current.value.order ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
							_cache[14] || (_cache[14] = createBaseVNode("dt", null, "Reservering", -1)),
							createBaseVNode("dd", null, toDisplayString(current.value.order.reservationNumber), 1),
							current.value.order.orderReference ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [_cache[11] || (_cache[11] = createBaseVNode("dt", null, "Order", -1)), createBaseVNode("dd", null, toDisplayString(current.value.order.orderReference), 1)], 64)) : createCommentVNode("", true),
							current.value.order.customer ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[12] || (_cache[12] = createBaseVNode("dt", null, "Klant", -1)), createBaseVNode("dd", null, toDisplayString(current.value.order.customer), 1)], 64)) : createCommentVNode("", true),
							_cache[15] || (_cache[15] = createBaseVNode("dt", null, "Product", -1)),
							createBaseVNode("dd", null, toDisplayString(current.value.order.product), 1),
							current.value.order.units > 1 ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [_cache[13] || (_cache[13] = createBaseVNode("dt", null, "Aantal", -1)), createBaseVNode("dd", null, toDisplayString(current.value.order.units) + " stuks", 1)], 64)) : createCommentVNode("", true)
						], 64)) : current.value.bin ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
							current.value.bin.orderReference ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [_cache[16] || (_cache[16] = createBaseVNode("dt", null, "Order", -1)), createBaseVNode("dd", null, toDisplayString(current.value.bin.orderReference), 1)], 64)) : createCommentVNode("", true),
							current.value.bin.customer ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[17] || (_cache[17] = createBaseVNode("dt", null, "Klant", -1)), createBaseVNode("dd", null, toDisplayString(current.value.bin.customer), 1)], 64)) : createCommentVNode("", true),
							current.value.bin.itemCount ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [_cache[18] || (_cache[18] = createBaseVNode("dt", null, "Artikelen", -1)), createBaseVNode("dd", null, toDisplayString(current.value.bin.itemCount) + " stuks", 1)], 64)) : createCommentVNode("", true)
						], 64)) : createCommentVNode("", true), current.value.trackings?.length || current.value.bin?.trackings?.length ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [_cache[19] || (_cache[19] = createBaseVNode("dt", null, "Label", -1)), createBaseVNode("dd", _hoisted_15, toDisplayString((current.value.trackings ?? current.value.bin?.trackings ?? []).join(", ")), 1)], 64)) : createCommentVNode("", true)])) : createCommentVNode("", true),
						current.value.kind == "order" && current.value.state == "done" ? (openBlock(), createElementBlock("p", {
							key: 2,
							class: normalizeClass(["pse-cvp-label", `is-${labelTone(current.value)}`])
						}, [_cache[20] || (_cache[20] = createBaseVNode("span", {
							class: "pse-cvp-label-dot",
							"aria-hidden": "true"
						}, null, -1)), createTextVNode(" " + toDisplayString(labelStatusText(current.value)), 1)], 2)) : createCommentVNode("", true),
						current.value.bin?.waitingFor?.length ? (openBlock(), createElementBlock("p", _hoisted_16, " Scan ook " + toDisplayString(current.value.bin.waitingFor.map(unref(binLabel)).join(", ")) + ". ", 1)) : createCommentVNode("", true),
						current.value.kind == "bin" && current.value.state == "done" && current.value.message ? (openBlock(), createElementBlock("p", _hoisted_17, toDisplayString(current.value.message), 1)) : createCommentVNode("", true),
						current.value.bin?.showHeldList ? (openBlock(), createElementBlock("div", _hoisted_18, [
							_cache[21] || (_cache[21] = createBaseVNode("h4", { class: "pse-cvp-held-title" }, "Vastgehouden labels bij de CVP-brug", -1)),
							current.value.heldError ? (openBlock(), createElementBlock("p", _hoisted_19, toDisplayString(current.value.heldError), 1)) : current.value.held && current.value.held.length == 0 ? (openBlock(), createElementBlock("p", _hoisted_20, " De CVP-brug houdt geen labels vast. ")) : createCommentVNode("", true),
							current.value.held?.length ? (openBlock(), createElementBlock("ul", _hoisted_21, [(openBlock(true), createElementBlock(Fragment, null, renderList(current.value.held, (label) => {
								return openBlock(), createElementBlock("li", { key: label.id }, [createBaseVNode("span", _hoisted_22, [
									createBaseVNode("strong", _hoisted_23, toDisplayString(label.tracking ?? "Onleesbaar label"), 1),
									createBaseVNode("span", null, toDisplayString([
										label.customer,
										label.reference,
										label.bin ? unref(binLabel)(label.bin) : null
									].filter(Boolean).join(" · ") || "Nog geen bak gescand"), 1),
									createBaseVNode("span", _hoisted_24, toDisplayString(heldAge(label)) + " vastgehouden", 1)
								]), createBaseVNode("span", _hoisted_25, [label.tracking && label.status == "Held" ? (openBlock(), createElementBlock("button", {
									key: 0,
									type: "button",
									class: "pse-cvp-button",
									disabled: current.value.busy,
									onClick: ($event) => heldToMachine(current.value, label)
								}, toDisplayString(confirmingHeld.value == label.id ? "Zeker? Naar de machine" : "Naar de machine"), 9, _hoisted_26)) : createCommentVNode("", true), createBaseVNode("button", {
									type: "button",
									class: "pse-cvp-button is-quiet",
									disabled: current.value.busy,
									onClick: ($event) => heldToZebra(current.value, label)
								}, " Op de Zebra ", 8, _hoisted_27)])]);
							}), 128))])) : createCommentVNode("", true),
							current.value.heldMessage ? (openBlock(), createElementBlock("p", {
								key: 3,
								class: normalizeClass(["pse-cvp-held-result", `is-${current.value.heldTone}`])
							}, toDisplayString(current.value.heldMessage), 3)) : createCommentVNode("", true)
						])) : createCommentVNode("", true),
						current.value.parcelsUrl || current.value.bin?.canPrintOnZebra && current.value.state != "done" ? (openBlock(), createElementBlock("div", _hoisted_28, [current.value.bin?.canPrintOnZebra && current.value.state != "done" ? (openBlock(), createElementBlock("button", {
							key: 0,
							type: "button",
							class: "pse-cvp-button",
							disabled: current.value.busy,
							onClick: _cache[2] || (_cache[2] = ($event) => runBin(current.value, true))
						}, " Labels op de Zebra printen ", 8, _hoisted_29)) : createCommentVNode("", true), current.value.parcelsUrl ? (openBlock(), createElementBlock("button", {
							key: 1,
							type: "button",
							class: "pse-cvp-button is-quiet",
							onClick: _cache[3] || (_cache[3] = ($event) => openParcels(current.value.parcelsUrl))
						}, " Openen in Pack & Ship ")) : createCommentVNode("", true)])) : createCommentVNode("", true)
					], 2)) : (openBlock(), createElementBlock("section", _hoisted_30, " Nog niets gescand. Het resultaat van elke scan verschijnt hier. ")),
					earlier.value.length > 0 ? (openBlock(), createElementBlock("ul", _hoisted_31, [(openBlock(true), createElementBlock(Fragment, null, renderList(earlier.value, (job) => {
						return openBlock(), createElementBlock("li", {
							key: job.id,
							class: normalizeClass(`is-${tone(job)}`)
						}, [
							_cache[22] || (_cache[22] = createBaseVNode("span", {
								class: "pse-cvp-history-dot",
								"aria-hidden": "true"
							}, null, -1)),
							createBaseVNode("span", _hoisted_32, toDisplayString(codeLabel(job)), 1),
							createBaseVNode("span", _hoisted_33, [createTextVNode(toDisplayString(title(job)), 1), job.order ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" · " + toDisplayString(job.order.reservationNumber), 1)], 64)) : createCommentVNode("", true)]),
							createBaseVNode("span", _hoisted_34, toDisplayString(time(job.scannedAt)), 1)
						], 2);
					}), 128))])) : createCommentVNode("", true)
				]), createVNode(CvpStatusPanel_default, {
					class: "pse-cvp-side",
					onReachable
				})]), (openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal" }, {
					default: withCtx(() => [counting.value ? (openBlock(), createBlock(ModalShell_default, {
						key: 0,
						title: "Tel de stuks op de band",
						size: "sm",
						dismissable: false,
						onClose: _cache[8] || (_cache[8] = ($event) => counting.value.answer(false))
					}, {
						footer: withCtx(() => [createBaseVNode("button", {
							type: "button",
							class: "pse-dialog-btn pse-dialog-btn-quiet",
							onClick: _cache[6] || (_cache[6] = ($event) => counting.value.answer(false))
						}, " Pak met de hand "), createBaseVNode("button", {
							type: "button",
							class: "pse-dialog-btn",
							disabled: !typedMatches.value,
							onClick: _cache[7] || (_cache[7] = ($event) => onCount())
						}, " Bevestig " + toDisplayString(counting.value.order.units) + " stuks ", 9, _hoisted_40)]),
						default: withCtx(() => [
							createBaseVNode("p", _hoisted_35, [createBaseVNode("strong", null, toDisplayString(counting.value.order.units), 1), createBaseVNode("span", null, "× " + toDisplayString(counting.value.order.product), 1)]),
							createBaseVNode("p", _hoisted_36, [createTextVNode(" Reservering " + toDisplayString(counting.value.order.reservationNumber), 1), counting.value.order.customer ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" · " + toDisplayString(counting.value.order.customer), 1)], 64)) : createCommentVNode("", true)]),
							createBaseVNode("p", _hoisted_37, " Leg alle " + toDisplayString(counting.value.order.units) + " op de band. Scan elk stuk, of typ het aantal en druk op Enter. ", 1),
							createBaseVNode("p", _hoisted_38, [
								_cache[23] || (_cache[23] = createTextVNode(" Gescand: ", -1)),
								createBaseVNode("strong", null, toDisplayString(counting.value.scanned), 1),
								createTextVNode(" van " + toDisplayString(counting.value.order.units), 1)
							]),
							withDirectives(createBaseVNode("input", {
								ref_key: "countInput",
								ref: countInput,
								"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => counting.value.typed = $event),
								class: "pse-dialog-input pse-cvp-count-input",
								type: "text",
								inputmode: "numeric",
								autocomplete: "off",
								spellcheck: "false",
								placeholder: "Aantal of scan",
								"aria-label": "Aantal of scan",
								"data-1p-ignore": "",
								"data-lpignore": "true",
								"data-form-type": "other",
								onKeydown: _cache[5] || (_cache[5] = withKeys(withModifiers(($event) => onCount(), ["prevent"]), ["enter"]))
							}, null, 544), [[vModelText, counting.value.typed]]),
							counting.value.problem ? (openBlock(), createElementBlock("p", _hoisted_39, toDisplayString(counting.value.problem), 1)) : createCommentVNode("", true)
						]),
						_: 1
					})) : createCommentVNode("", true)]),
					_: 1
				})]))]);
			};
		}
	}), [["__scopeId", "data-v-a40f30ab"]]);
	var _hoisted_1 = { class: "pse-idle-lead" };
	var _hoisted_2 = { class: "pse-idle-count" };
	var IdleLogoutWarning_default = _plugin_vue_export_helper_default(defineComponent({
		__name: "IdleLogoutWarning",
		setup(__props) {
			const label = computed(() => {
				const seconds = Math.max(0, idleState.secondsLeft);
				return seconds == 1 ? "1 seconde" : `${seconds} seconden`;
			});
			function stay() {
				noteActivity(true);
			}
			return (_ctx, _cache) => {
				return openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal" }, {
					default: withCtx(() => [unref(idleState).warning ? (openBlock(), createBlock(ModalShell_default, {
						key: 0,
						title: "Nog aanwezig?",
						size: "sm",
						dismissable: false
					}, {
						footer: withCtx(() => [createBaseVNode("button", {
							type: "button",
							class: "pse-dialog-btn pse-dialog-btn-quiet",
							onClick: _cache[0] || (_cache[0] = ($event) => unref(logOut)())
						}, " Nu uitloggen "), createBaseVNode("button", {
							type: "button",
							class: "pse-dialog-btn",
							onClick: _cache[1] || (_cache[1] = ($event) => stay())
						}, " Ingelogd blijven ")]),
						default: withCtx(() => [createBaseVNode("p", _hoisted_1, [
							_cache[2] || (_cache[2] = createTextVNode(" Deze werkplek wordt over ", -1)),
							createBaseVNode("strong", _hoisted_2, toDisplayString(label.value), 1),
							_cache[3] || (_cache[3] = createTextVNode(" uitgelogd omdat er niets is gedaan. ", -1))
						]), _cache[4] || (_cache[4] = createBaseVNode("p", { class: "pse-idle-hint" }, " Druk op een toets, scan iets, of klik hieronder om ingelogd te blijven. ", -1))]),
						_: 1
					})) : createCommentVNode("", true)]),
					_: 1
				})]);
			};
		}
	}), [["__scopeId", "data-v-86dcdcbd"]]);
	var DUTCH_LANGUAGE_VALUE = "nl-NL";
	var pickerStyle;
	function hideLanguagePicker() {
		if (!pickerStyle) {
			pickerStyle = document.createElement("style");
			document.documentElement.append(pickerStyle);
		}
		pickerStyle.textContent = `
		${LANGUAGE_FORM_SELECTOR}, ${LANGUAGE_SELECT_SELECTOR} { display: none !important; }
	`;
	}
	function getLanguageSelect() {
		return document.querySelector(LANGUAGE_SELECT_SELECTOR);
	}
	function applyDutchLanguage() {
		const select = getLanguageSelect();
		if (!select) return;
		if (select.value == DUTCH_LANGUAGE_VALUE) return;
		if (!Array.from(select.options).some((option) => option.value == DUTCH_LANGUAGE_VALUE)) {
			console.warn(`Dutch (${DUTCH_LANGUAGE_VALUE}) is not offered by the portal, leaving the session as it is.`);
			return;
		}
		debug(`Applying Dutch language, was (${select.value}).`);
		select.value = DUTCH_LANGUAGE_VALUE;
		$(select).trigger("change");
	}
	var HEIGHT_PROPERTY = "--pse-footer-height";
	var PINNED_CLASS = "pse-fixed-footer";
	async function pinFooter() {
		await domReady();
		const footer = document.querySelector("footer");
		if (!footer) {
			debug("No footer to pin.");
			return;
		}
		const publish = () => document.documentElement.style.setProperty(HEIGHT_PROPERTY, `${footer.offsetHeight}px`);
		publish();
		document.documentElement.classList.add(PINNED_CLASS);
		new ResizeObserver(publish).observe(footer);
	}
	_css(":root .mainContainerBorder{border:1px solid var(--pse-chrome-dark)}:root .footer{background-color:var(--pse-chrome-dark)}:root .btn-primary{background-color:var(--pse-brand);border-color:var(--pse-brand)}:root .btn-primary:hover{background-color:var(--pse-chrome-active);border-color:var(--pse-chrome-active)}:root .btn-primary:focus,:root .btn-primary.focus,:root .btn-primary:not(:disabled):not(.disabled):active:focus,:root .btn-primary:not(:disabled):not(.disabled).active:focus,:root .show>.btn-primary.dropdown-toggle:focus{box-shadow:0 0 0 .2rem var(--pse-brand-ring)}:root .btn-primary:not(:disabled):not(.disabled):active,:root .btn-primary:not(:disabled):not(.disabled).active,:root .show>.btn-primary.dropdown-toggle{background-color:var(--pse-chrome-active);border-color:var(--pse-chrome-active)}:root .backButton{background-color:var(--pse-brand)}:root .retailvista-packing-ui .btn-outline-primary{border-color:var(--pse-brand)}:root .retailvista-packing-ui .btn-outline-primary:not(:disabled):not(.disabled).active{background-color:var(--pse-brand);border-color:var(--pse-brand)}:root .retailvista-packing-ui .btn-outline-primary .tab-parcelnumber{color:var(--pse-brand)}:root .retailvista-packing-ui .btn-outline-primary:hover,:root .btn-outline-primary:not(:disabled):not(.disabled):active,:root .btn-outline-primary:not(:disabled):not(.disabled).active,:root .show>.btn-outline-primary.dropdown-toggle{background-color:var(--pse-chrome-tint);border-color:var(--pse-chrome-active)}:root .btn-outline-primary:not(:disabled):not(.disabled):active:focus,:root .btn-outline-primary:not(:disabled):not(.disabled).active:focus,:root .show>.btn-outline-primary.dropdown-toggle:focus{box-shadow:0 0 0 .2rem var(--pse-brand-ring)}:root .btn:focus,:root .btn.focus,:root .btn-outline-primary:focus,:root .btn-outline-primary.focus{box-shadow:0 0 0 .2rem #0000}:root .btn-link,:root .btn-link:disabled,:root .btn-link.disabled{color:var(--pse-chrome-on-dark)}:root .btn-link:hover,:root .btn-link:focus,:root .btn-link.focus,:root .btn-link:active{color:#fff}:root .pse-footer-cell .btn-link{letter-spacing:.03em;border:0;padding:0;font-size:12px;font-weight:700;line-height:1.5;text-decoration:none}:root .pse-footer-cell .btn-link:hover,:root .pse-footer-cell .btn-link:focus{text-decoration:none}:root .btn-link{transition:none}:root .form-control:focus{box-shadow:0 0 0 .2rem var(--pse-brand-ring);border-color:var(--pse-chrome-active)}:root .form-control:disabled,:root .readonlyInput[readonly],:root .searchCarrierDialog,:root .searchProductDialog{background-color:var(--pse-chrome-tint)}:root .alert-info{color:var(--pse-chrome-active);background-color:var(--pse-chrome-tint);border-color:var(--pse-chrome-active)}:root .text-muted{color:#d3d3d3!important}:root .loading{background-color:var(--pse-scrim);-webkit-backdrop-filter:blur(3px);opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s,background-color .15s linear,-webkit-backdrop-filter .15s linear,backdrop-filter .15s linear;display:block!important}:root body.busy .loading{opacity:1;visibility:visible}:is(:root body:has(.pse-modal) .loading,:root body:has(.modal-backdrop.show) .loading){-webkit-backdrop-filter:blur();background-color:#0000}:root .nfSpinner{border:1px solid var(--pse-line);text-align:center;background-color:#fff;border-radius:16px;flex-direction:column;justify-content:center;align-items:center;gap:16px;width:auto;min-width:200px;height:auto;margin:0;padding:30px 38px;transition:transform .2s cubic-bezier(.2,.9,.3,1);display:flex;top:50%;left:50%;transform:translate(-50%,-50%)scale(.96);box-shadow:0 18px 46px #1b2b222e}:root body.busy .nfSpinner{transform:translate(-50%,-50%)scale(1)}:root .nfSpinner>div{display:none}:root .nfSpinner:before{content:\"\";border:3px solid var(--pse-brand-ring);border-top-color:var(--pse-brand);border-radius:50%;width:34px;height:34px;animation:.7s linear infinite pse-busy-spin}:root .nfSpinner .loadingBanner{letter-spacing:.01em;width:auto;color:var(--pse-ink);margin:0;font-size:15px;font-weight:600}:root .nfSpinner .pse-busy-note{background-color:var(--pse-attention-soft);max-width:280px;color:var(--pse-attention-ink);border-radius:12px;margin:0;padding:11px 14px;font-size:14.5px;font-weight:650;line-height:1.4;display:none}:root body.pse-announcing .nfSpinner .pse-busy-note{display:block}@keyframes pse-busy-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){:root .loading,:root .nfSpinner{transition:none}:root .nfSpinner:before{animation-duration:1.6s}}:root #add-parcel>img{background:url(https://i.imgur.com/zJ9sNJR.png) no-repeat!important;width:0!important;height:0!important;padding-top:42px!important;padding-left:42px!important}:root .pse-footer-login a{color:var(--pse-chrome-on-dark)}:root .pse-footer-login a:hover,:root .pse-footer-login a:focus{color:#fff}:root #ParcelsContainer h4{color:var(--pse-ink);margin:0 0 12px;font-size:17px;font-weight:650;line-height:1.3}:root .searchProductDialog{border:1px solid var(--pse-line);background-color:#fff;border-radius:14px;margin:0 0 22px;box-shadow:0 1px 2px #1430210a;padding:14px!important}:root .searchProductDialog .form-control{border:1px solid var(--pse-line);background-color:var(--pse-well);height:46px;color:var(--pse-ink);border-right:0;border-radius:11px 0 0 11px;font-size:15px}:root .searchProductDialog .form-control:focus{border-color:var(--pse-brand);box-shadow:0 0 0 3px var(--pse-brand-ring);background-color:#fff}:root .searchProductDialog .btn{background-color:var(--pse-brand-ink);border:0;border-color:var(--pse-brand-ink);border-radius:0 11px 11px 0;height:46px;font-size:14.5px;font-weight:650}:root .searchProductDialog .btn:hover{background-color:var(--pse-brand-ink-strong);border-color:var(--pse-brand-ink-strong)}:root #tabs-parcels{gap:8px;margin-bottom:14px!important}:root #tabs-parcels .nav-item{margin-right:0!important}:root #tabs-parcels .btn-outline-primary{border:1px solid var(--pse-line);background-color:#fff;border-radius:13px;justify-content:center;align-items:center;gap:7px;min-width:62px;height:52px;padding:0 14px;font-weight:650;transition:border-color .15s,background-color .15s;display:flex}:root #tabs-parcels .btn-outline-primary:hover{border-color:var(--pse-brand);background-color:var(--pse-brand-soft)}:root #tabs-parcels .btn-outline-primary.active{border-color:var(--pse-brand-ink);background-color:var(--pse-brand-ink)}:root #tabs-parcels .btn-outline-primary .tab-parcelnumber{color:var(--pse-ink-soft);font-size:15px}:root #tabs-parcels .btn-outline-primary.active .tab-parcelnumber{color:#fff}:root #tabs-parcels .btn-outline-primary.active img{filter:brightness(0)invert()}:root #tabs-parcels .pse-bin-divider{border-left:1px solid var(--pse-line);letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);align-self:center;margin-left:6px;padding-left:14px;font-size:10.5px;font-weight:650}:root #tabs-parcels .btn-outline-primary.pse-bin-tab{color:var(--pse-attention-ink);background-color:#fffaf0;border-color:#ba822073}:root #tabs-parcels .btn-outline-primary.pse-bin-tab:hover{border-color:var(--pse-attention-ink);background-color:var(--pse-attention-soft)}:root #tabs-parcels .btn-outline-primary.pse-bin-tab.active{color:#ffe163;background-color:#3c3c3b;border-color:#3c3c3b}:root #tabs-parcels .pse-bin-tab .tab-parcelnumber,:root #tabs-parcels .pse-bin-tab img{display:none}:root #tabs-parcels .pse-bin-code{letter-spacing:.02em;font-size:15px;font-weight:650}:root #tabs-parcels .pse-bin-hint{color:var(--pse-ink-soft);align-items:center;gap:6px;padding:0 4px;font-size:13px;font-weight:550;display:flex}:root #tabs-parcels .pse-bin-hint .material-icons{color:var(--pse-ink-faint);font-size:20px}:root .parcels-content .pse-bin-card .card-header{background-color:#fffaf0}:root .parcels-content .pse-bin-card .pse-bin-note{color:var(--pse-attention-ink);font-weight:650}:root .parcels-content .card{border:1px solid var(--pse-line);background-color:#fff;border-radius:16px;overflow:hidden;box-shadow:0 1px 2px #1430210a,0 18px 40px -30px #14302173}:root .parcels-content .card-header{border-bottom:1px solid var(--pse-line);background-color:var(--pse-well);padding:15px 18px}:root .parcels-content .card-title{color:var(--pse-ink);margin:0;font-size:15.5px;font-weight:650}:root .parcels-content .card-text{color:var(--pse-ink-soft);margin:3px 0 0;font-size:12.5px;line-height:1.45}:root .parcels-content .card-body{padding:6px 18px 14px}:root .parcels-content .table th,:root .parcels-content .table td{border-color:var(--pse-line);vertical-align:middle;padding:11px 0}:root .parcels-content .table thead th,:root .parcels-content .table tbody tr:first-child th{border-top:0;border-bottom:1px solid var(--pse-line);letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);font-size:10.5px;font-weight:650}:root .parcels-content .btn,:root #ParcelsContainer>div>div:last-child .btn{border-radius:10px;font-size:13.5px;font-weight:650}:root .parcels-content .input-group>.form-control:first-child{border-top-left-radius:10px;border-bottom-left-radius:10px}:root .parcels-content .input-group-append .btn{border-top-left-radius:0;border-bottom-left-radius:0}:root .parcels-content .input-group-prepend .btn{border-top-right-radius:0;border-bottom-right-radius:0}:root .pse-parcels-loading{min-height:232px;position:relative}:root .pse-parcels-loading>*{visibility:hidden}:root .pse-parcels-loading:before{content:\"\";background-color:var(--pse-line);border-radius:13px;width:62px;height:52px;animation:1.4s ease-in-out infinite pse-parcels-pulse;position:absolute;top:0;left:0}:root .pse-parcels-loading:after{content:\"\";border:1px solid var(--pse-line);background-color:var(--pse-well);border-radius:16px;height:166px;animation:1.4s ease-in-out .15s infinite pse-parcels-pulse;position:absolute;top:66px;left:0;right:0}@keyframes pse-parcels-pulse{50%{opacity:.45}}@media (prefers-reduced-motion:reduce){:root .pse-parcels-loading:before,:root .pse-parcels-loading:after{animation:none}}:root.pse-fixed-footer .footer{z-index:10;bottom:0;left:0;right:0;position:fixed!important}:root.pse-fixed-footer .retailvista-packing-ui{min-height:calc(100vh - var(--pse-footer-height,56px));height:auto!important}:root.pse-fixed-footer .mainContainer .container-fluid.h-100,:root.pse-fixed-footer .mainContainer .container-fluid>div.d-flex.flex-column.h-100,:root.pse-fixed-footer .mainContent>.container.h-100{height:auto!important}:root.pse-fixed-footer body{padding-bottom:var(--pse-footer-height,56px)}:root .mainContent>.container.p-5{max-width:1800px;padding-top:28px!important}:root .loading.pse-busy-supplied{display:none}:root body.busy .loading.pse-busy-supplied{display:block}:root .modal-backdrop{background-color:var(--pse-scrim)}:root .modal-backdrop.show{opacity:1}:root #editParcelModal .modal-content,:root #deleteParcelModal .modal-content{border-radius:var(--pse-dialog-radius);box-shadow:var(--pse-dialog-shadow);background-color:#fff;border:0}:root #editParcelModal .modal-header,:root #deleteParcelModal .modal-header{border-bottom:1px solid var(--pse-line);align-items:center;padding:17px 20px}:root #editParcelModal .modal-title,:root #deleteParcelModal .modal-title{color:var(--pse-ink);font-size:16px;font-weight:650;line-height:1.3}:root #editParcelModal .close,:root #deleteParcelModal .close{width:32px;height:32px;color:var(--pse-ink-faint);opacity:1;text-shadow:none;background-color:#0000;border-radius:9px;justify-content:center;align-items:center;margin:0;padding:0;font-size:21px;font-weight:400;line-height:1;transition:background-color .15s,color .15s;display:flex}:root #editParcelModal .close:hover,:root #deleteParcelModal .close:hover{background-color:var(--pse-well);color:var(--pse-ink);opacity:1}:root #editParcelModal .modal-body,:root #deleteParcelModal .modal-body{color:var(--pse-ink);padding:20px;font-size:14px;line-height:1.5}:root #editParcelModal .modal-footer,:root #deleteParcelModal .modal-footer{border-top:1px solid var(--pse-line);justify-content:flex-end;gap:9px;padding:15px 20px}:root #editParcelModal .modal-footer>*,:root #deleteParcelModal .modal-footer>*{margin:0}:root #deleteParcelModal #deleteBtns{justify-content:flex-end;gap:9px;display:flex}:root #editParcelModal .modal-footer .btn,:root #deleteParcelModal .modal-footer .btn{border:1px solid #0000;border-radius:11px;min-width:104px;height:40px;padding:0 18px;font-size:14px;font-weight:650;line-height:38px}:root #editParcelModal .modal-footer .btn-primary,:root #deleteParcelModal .modal-footer .btn-primary,:root #deleteParcelModal .modal-footer .btn-danger{background-color:var(--pse-brand-ink);border-color:var(--pse-brand-ink);color:#fff}:root #editParcelModal .modal-footer .btn-primary:hover,:root #deleteParcelModal .modal-footer .btn-primary:hover{background-color:var(--pse-brand-ink-strong);border-color:var(--pse-brand-ink-strong)}:root #deleteParcelModal .modal-footer .btn-danger{background-color:#a3372c;border-color:#a3372c}:root #deleteParcelModal .modal-footer .btn-danger:hover{background-color:#8d2f25;border-color:#8d2f25}:root #editParcelModal .modal-footer .btn-secondary,:root #deleteParcelModal .modal-footer .btn-secondary{border-color:var(--pse-line);color:var(--pse-ink-soft);background-color:#fff}:root #editParcelModal .modal-footer .btn-secondary:hover,:root #deleteParcelModal .modal-footer .btn-secondary:hover{border-color:var(--pse-ink-faint);background-color:var(--pse-well);color:var(--pse-ink)}:root #editParcelModal .modal-body .form-control,:root #editParcelModal .modal-body select{border:1px solid var(--pse-line);background-color:var(--pse-well);height:42px;color:var(--pse-ink);border-radius:11px;padding:0 13px;font-size:14.5px}:root #editParcelModal .modal-body select{appearance:none;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236b7d73' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\");background-position:right 14px center;background-repeat:no-repeat;background-size:13px;padding-right:40px}:root #editParcelModal .modal-body .input-group>.form-control:first-child{border-top-right-radius:0;border-bottom-right-radius:0}:root #editParcelModal .modal-body .input-group-append .input-group-text,:root #editParcelModal .modal-body .input-group-append .btn{border:1px solid var(--pse-line);background-color:var(--pse-line);height:42px;color:var(--pse-ink-soft);border-left:0;border-radius:0 11px 11px 0;padding:0 14px;font-size:13px;font-weight:600}:root #editParcelModal .modal-body .input-group-prepend .input-group-text{border:1px solid var(--pse-line);background-color:var(--pse-line);height:42px;color:var(--pse-ink-soft);border-right:0;border-radius:11px 0 0 11px;padding:0 14px;font-size:13px;font-weight:600}:root #editParcelModal .modal-body .form-control:focus,:root #editParcelModal .modal-body select:focus{border-color:var(--pse-brand);box-shadow:0 0 0 3px var(--pse-brand-ring);background-color:#fff}:root #editParcelModal .modal-body label{letter-spacing:.07em;text-transform:uppercase;color:var(--pse-ink-soft);margin-bottom:6px;font-size:11px;font-weight:650}:root .card-header .pse-has-reprint{flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:0;display:flex}");
	_css(":root{--pse-brand:#689f69;--pse-brand-ink:#4b7f4d;--pse-brand-ink-strong:#3f6b41;--pse-brand-soft:#689f6924;--pse-brand-ring:#689f694d;--pse-ink:#1b2b22;--pse-ink-soft:#6b7d73;--pse-ink-faint:#9aa8a0;--pse-line:#e2eae5;--pse-well:#f6f9f7;--pse-alert:#b03a2e;--pse-alert-ink:#a3372c;--pse-alert-soft:#b03a2e1f;--pse-alert-wash:#b03a2e0d;--pse-attention-ink:#8a5a12;--pse-attention-soft:#ba822029;--pse-attention-wash-strong:#e2a02e2e;--pse-attention-line-soft:#ba822038;--pse-scrim:#14231b85;--pse-dialog-shadow:0 1px 2px #1430210f, 0 28px 64px -24px #0b1a128c;--pse-dialog-radius:20px;--pse-chrome-dark:#3e5f42;--pse-chrome-tint:#eff6f3;--pse-chrome-active:#537f5f;--pse-chrome-on-dark:#c8d6cb}body{padding-left:calc(100vw - 100%)}html:not(.pse-ready) *{transition:none!important}.v-enter-active,.v-leave-active{transition:opacity .25s,transform .1s}.v-enter-from,.v-leave-to{opacity:0;transform:scaleY(0)}.modal-enter-active,.modal-leave-active{transition:opacity .2s}.modal-enter-from,.modal-leave-to{opacity:0}.modal-enter-active .pse-modal-panel,.modal-leave-active .pse-modal-panel{transition:transform .2s cubic-bezier(.2,.9,.3,1)}.modal-enter-from .pse-modal-panel,.modal-leave-to .pse-modal-panel{transform:translateY(10px)scale(.98)}@media (prefers-reduced-motion:reduce){.modal-enter-active .pse-modal-panel,.modal-leave-active .pse-modal-panel{transition:none}}.pse-dialog-btn{background-color:var(--pse-brand-ink);min-width:104px;height:40px;font:inherit;color:#fff;white-space:nowrap;cursor:pointer;border:1px solid #0000;border-radius:11px;justify-content:center;align-items:center;gap:8px;padding:0 18px;font-size:14px;font-weight:650;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pse-dialog-btn:hover:not(:disabled){background-color:var(--pse-brand-ink-strong)}.pse-dialog-btn:focus{outline:none}.pse-dialog-btn:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-dialog-btn:disabled{color:#fff;cursor:not-allowed;background-color:#dfe6e2}.pse-dialog-btn-quiet{border-color:var(--pse-line);color:var(--pse-ink-soft);background-color:#fff}.pse-dialog-btn-quiet:hover:not(:disabled){border-color:var(--pse-ink-faint);background-color:var(--pse-well);color:var(--pse-ink)}.pse-dialog-btn-quiet:disabled{border-color:var(--pse-line);color:var(--pse-ink-faint);background-color:#fff}.pse-dialog-label{letter-spacing:.07em;text-transform:uppercase;color:var(--pse-ink-soft);font-size:11px;font-weight:650;display:block;margin-bottom:6px!important}.pse-dialog-input{box-sizing:border-box;border:1px solid var(--pse-line);background-color:var(--pse-well);width:100%;height:42px;font:inherit;color:var(--pse-ink);border-radius:11px;margin:0;padding:0 13px;font-size:14.5px;transition:border-color .15s,background-color .15s,box-shadow .15s;display:block}.pse-dialog-input:focus{border-color:var(--pse-brand);box-shadow:0 0 0 3px var(--pse-brand-ring);background-color:#fff;outline:none}.pse-dialog-input:disabled{color:var(--pse-ink-faint);cursor:not-allowed}select.pse-dialog-input{appearance:none;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236b7d73' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\");background-position:right 14px center;background-repeat:no-repeat;background-size:13px;padding-right:40px}.pse-dialog-hint{color:var(--pse-ink-soft);margin-top:6px;font-size:12.5px;line-height:1.4;display:block}@supports (appearance:base-select){select.pse-dialog-input,:root #editParcelModal .modal-body select{appearance:base-select}select.pse-dialog-input::picker(select){appearance:base-select}:root #editParcelModal .modal-body select::picker(select){appearance:base-select}select.pse-dialog-input,:root #editParcelModal .modal-body select{background-image:none;align-items:center;gap:10px;padding:0 14px;display:flex}select.pse-dialog-input::picker-icon{color:var(--pse-ink-soft);margin-left:auto;transition:transform .15s}:root #editParcelModal .modal-body select::picker-icon{color:var(--pse-ink-soft);margin-left:auto;transition:transform .15s}select.pse-dialog-input:open::picker-icon{transform:rotate(180deg)}:root #editParcelModal .modal-body select:open::picker-icon{transform:rotate(180deg)}select.pse-dialog-input::picker(select){border:1px solid var(--pse-line);background-color:#fff;border-radius:14px;max-height:320px;margin-top:6px;padding:6px;box-shadow:0 1px 2px #1430210f,0 18px 44px -20px #0b1a1273}:root #editParcelModal .modal-body select::picker(select){border:1px solid var(--pse-line);background-color:#fff;border-radius:14px;max-height:320px;margin-top:6px;padding:6px;box-shadow:0 1px 2px #1430210f,0 18px 44px -20px #0b1a1273}select.pse-dialog-input option,:root #editParcelModal .modal-body select option{color:var(--pse-ink);border-radius:9px;padding:9px 11px;font-size:14px}select.pse-dialog-input option:hover,:root #editParcelModal .modal-body select option:hover{background-color:var(--pse-well)}select.pse-dialog-input option:checked,:root #editParcelModal .modal-body select option:checked{background-color:var(--pse-brand-soft);color:var(--pse-brand-ink);font-weight:650}select.pse-dialog-input option::checkmark{display:none}:root #editParcelModal .modal-body select option::checkmark{display:none}}.pse-footer-row{align-items:center}.pse-footer-cell{flex-wrap:wrap;align-items:center;gap:20px 22px;display:flex}.pse-footer-cell .btn-link:focus{box-shadow:none}.pse-footer-end{color:#ffffff73;white-space:nowrap;justify-content:flex-end;align-items:center;gap:18px;font-size:11.5px;display:flex}.pse-footer-end form{margin:0}.pse-vendor{white-space:nowrap}.pse-environment-locked{color:#ffffffb8;font-weight:600}.pse-footer-login{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 22px;display:flex}.pse-footer-row{row-gap:22px}.pse-footer-cell>.row>.col.ml-2{margin-left:0!important}@media (width<=1199.98px){.pse-footer-end{justify-content:flex-start}}@media (width<=991px){.pse-footer-end{flex-wrap:wrap;gap:6px 16px}}.pse-portal-replaced{display:none!important}.pse-products-head{justify-content:space-between;align-items:baseline;gap:16px;margin-bottom:12px;display:flex}.pse-products-title{color:var(--pse-ink);margin:0;font-size:17px;font-weight:650;line-height:1.3}.pse-products-card{border:1px solid var(--pse-line);background-color:#fff;border-radius:16px;overflow:hidden}.pse-table{border-collapse:collapse;width:100%;margin:0;font-size:14px}.pse-table th{border-bottom:1px solid var(--pse-line);background-color:var(--pse-well);letter-spacing:.06em;text-transform:uppercase;color:var(--pse-ink-faint);white-space:nowrap;padding:11px 16px;font-size:10.5px;font-weight:650}.pse-table td{border-top:1px solid var(--pse-line);vertical-align:middle;padding:12px 16px}.pse-table tbody tr:first-child td{border-top:0}.pse-table-centre{text-align:center}.pse-table-right{text-align:right}.pse-cell-description{width:100%;color:var(--pse-ink);font-weight:600}.pse-cell-barcode{font-variant-numeric:tabular-nums;color:var(--pse-ink-soft);white-space:nowrap;font-size:13.5px}.pse-copy{width:26px;height:26px;color:var(--pse-ink-faint);cursor:pointer;background-color:#0000;border:0;border-radius:8px;flex:none;justify-content:center;align-items:center;padding:0;transition:background-color .15s,color .15s;display:inline-flex}.pse-copy:hover{background-color:var(--pse-well);color:var(--pse-ink)}.pse-copy:focus{outline:none}.pse-copy:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-copy.is-copied{color:var(--pse-brand-ink);background-color:var(--pse-brand-soft)}.pse-copy.is-failed{color:#a3372c;background-color:#b03a2e1a}.pse-copy-icon{font-size:15px;line-height:1}.pse-copy-cell{align-items:center;gap:2px;display:inline-flex}.pse-actions{gap:6px;display:inline-flex}.pse-action{background-color:var(--pse-brand-ink);cursor:pointer;border:1px solid #0000;border-radius:10px;justify-content:center;align-items:center;width:34px;height:34px;padding:0;transition:background-color .15s,border-color .15s,opacity .15s;display:inline-flex}.pse-action img{filter:invert();display:block}.pse-action:hover:not(:disabled){background-color:var(--pse-brand-ink-strong)}.pse-action:focus{outline:none}.pse-action:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-action:disabled{cursor:not-allowed;background-color:#dfe6e2}.pse-action-quiet{border-color:var(--pse-line);background-color:#fff}.pse-action-quiet img{filter:none;opacity:.55}.pse-action-quiet:hover:not(:disabled){border-color:var(--pse-brand);background-color:var(--pse-brand-soft)}.pse-action-quiet:hover:not(:disabled) img{opacity:.9}.pse-back{color:var(--pse-ink-soft);border-radius:9px;flex:none;align-items:center;gap:3px;padding:4px 10px 4px 4px;font-size:13px;font-weight:600;text-decoration:none;transition:background-color .15s,color .15s;display:inline-flex}.pse-back:hover{background-color:var(--pse-brand-soft);color:var(--pse-brand-ink);text-decoration:none}.pse-back-icon{font-size:19px}.pse-slot-chip{border:1px solid var(--pse-brand-ring);background-color:var(--pse-brand-soft);min-width:58px;height:32px;font:inherit;font-variant-numeric:tabular-nums;color:var(--pse-brand-ink);white-space:nowrap;cursor:pointer;border-radius:10px;justify-content:center;align-items:center;gap:5px;padding:0 12px;font-size:13px;font-weight:700;transition:border-color .15s,background-color .15s,color .15s,box-shadow .15s;display:inline-flex}.pse-slot-chip:hover:not(:disabled):not(.is-static){border-color:var(--pse-brand-ink);background-color:var(--pse-brand-ink);color:#fff}.pse-slot-chip:focus{outline:none}.pse-slot-chip:focus-visible{box-shadow:0 0 0 3px var(--pse-brand-ring);outline:none}.pse-slot-chip.is-empty{border-style:dashed;border-color:var(--pse-line);color:var(--pse-ink-faint);background-color:#0000;font-weight:600}.pse-slot-chip.is-empty:hover:not(:disabled){border-style:solid;border-color:var(--pse-brand);background-color:var(--pse-brand-soft);color:var(--pse-brand-ink)}.pse-slot-chip.is-empty:disabled{border-style:dashed;border-color:var(--pse-line);color:var(--pse-ink-faint);opacity:.55;background-color:#0000}.pse-slot-chip:disabled{border-color:var(--pse-line);background-color:var(--pse-well);color:var(--pse-ink-faint);cursor:not-allowed}.pse-slot-chip.is-large{letter-spacing:.02em;width:100%;height:46px;font-size:20px}.pse-slot-chip.is-static{cursor:default}.pse-slot-chip-empty{align-items:center;gap:4px;font-size:13px;display:inline-flex}.pse-slot-chip-empty-icon{font-size:17px}.pse-erp-frame{pointer-events:none;border:0;width:1280px;height:900px;position:fixed;top:0;left:-10000px}");
	var pickerScrollbar_default = "/* ---- The select dropdown's scrollbar ---- *\n * Split out of `src/style.css`, and imported as raw text by `src/main.ts`\n * rather than as a stylesheet, for one reason: lightningcss -- the minifier the\n * build runs every other stylesheet through -- fails outright on\n * `::picker(select)::-webkit-scrollbar`, and takes the whole build down with\n * it. Text it never parses is text it cannot refuse.\n *\n * What it draws: Chrome's default scrollbar in the picker is the wide one with\n * a stepper button at each end, drawn hard against the panel's inner edge -- so\n * it ran the full height straight through both rounded corners and put two\n * little arrows in a card that has no other chrome on it. A thumb on an empty\n * track instead: the transparent border with `background-clip` insets it from\n * the edge, and the margin on the track holds it clear of the corners at either\n * end.\n *\n * The `::-webkit-` pseudo-elements rather than `scrollbar-width` and\n * `scrollbar-color`: they cannot be mixed -- Chrome drops these the moment the\n * standard properties are set on the same element -- and the standard pair can\n * neither inset the thumb nor hold it off the corners, which is the whole point\n * of the exercise.\n *\n * Spelled out flat, one selector per rule. Chrome matches a\n * `::-webkit-scrollbar` chained onto `::picker(select)` only written this way:\n * the same thing nested as `&::-webkit-scrollbar` inside the picker's own rule\n * parses, survives the build and then matches nothing, because nesting resolves\n * the parent into an `:is()` that a pseudo-element cannot live in.\n *\n * The values track `src/style.css`: `--pse-line` for the thumb, `--pse-ink-faint`\n * on hover, and a track margin a little over the picker's 14px corner radius.\n */\n@supports (appearance: base-select) {\n	select.pse-dialog-input::picker(select)::-webkit-scrollbar {\n		width: 11px;\n	}\n\n	select.pse-dialog-input::picker(select)::-webkit-scrollbar-track {\n		margin: 10px 0;\n		background: transparent;\n	}\n\n	select.pse-dialog-input::picker(select)::-webkit-scrollbar-thumb {\n		border: 3px solid transparent;\n		border-radius: 999px;\n		background-color: var(--pse-line);\n		background-clip: content-box;\n	}\n\n	select.pse-dialog-input::picker(select)::-webkit-scrollbar-thumb:hover {\n		background-color: var(--pse-ink-faint);\n	}\n\n	:root #editParcelModal .modal-body select::picker(select)::-webkit-scrollbar {\n		width: 11px;\n	}\n\n	:root #editParcelModal .modal-body select::picker(select)::-webkit-scrollbar-track {\n		margin: 10px 0;\n		background: transparent;\n	}\n\n	:root #editParcelModal .modal-body select::picker(select)::-webkit-scrollbar-thumb {\n		border: 3px solid transparent;\n		border-radius: 999px;\n		background-color: var(--pse-line);\n		background-clip: content-box;\n	}\n\n	:root #editParcelModal .modal-body select::picker(select)::-webkit-scrollbar-thumb:hover {\n		background-color: var(--pse-ink-faint);\n	}\n}\n";
	var pickerScrollbarStyle = document.createElement("style");
	pickerScrollbarStyle.textContent = pickerScrollbar_default;
	document.documentElement.append(pickerScrollbarStyle);
	var appendToBody = (host) => document.body.append(host);
	function mountIntoMainContent(host) {
		const main = document.querySelector(MAIN_CONTENT_SELECTOR);
		if (main) {
			main.append(host);
			return;
		}
		appendToBody(host);
	}
	var searchReservationsRoute = {
		pattern: /outdoor\/packship/,
		component: SearchReservationsPage_default,
		attach: (host) => getSearchBlock()?.insertAdjacentElement("afterend", host)
	};
	var cvpStationRoute = {
		...searchReservationsRoute,
		component: CvpStationPage_default
	};
	var routes = [
		{
			pattern: /outdoor\/packship\/Identity\/Account\/Login/,
			component: LoginPage_default,
			attach: (host) => document.querySelector("footer")?.insertAdjacentElement("beforebegin", host) ?? document.body.append(host),
			bareLayout: true
		},
		{
			pattern: /outdoor\/packship\/Identity\/Account\/Logout/,
			component: LogoutPage_default,
			attach: appendToBody
		},
		{
			pattern: /outdoor\/packship\/CompleteReservations/,
			component: CompletedPage_default,
			attach: (host) => mountIntoMainContent(host)
		},
		{
			pattern: /outdoor\/packship\/Parcels/,
			component: CreateParcelsPage_default,
			attach: (host) => getParcelContainerParent()?.insertAdjacentElement("afterbegin", host),
			anchor: getParcelContainerParent
		},
		{
			pattern: /outdoor\/packship\/Reservations\/Index\//,
			component: VerifyProductsPage_default,
			attach: (host) => mountIntoMainContent(host)
		},
		{
			pattern: /outdoor\/packship\/AddParcels\/Search\?ReservationNumber=/,
			matchQuery: true,
			component: AddParcelsPage_default,
			attach: appendToBody
		},
		{
			pattern: /outdoor\/packship\/AnnounceParcels/,
			component: CompletedPage_default,
			attach: (host) => mountIntoMainContent(host),
			props: { announced: true }
		},
		searchReservationsRoute
	];
	Settings.load();
	var path = window.location.pathname;
	var pathWithQuery = path + window.location.search;
	var route = routes.find((candidate) => candidate.pattern.test(candidate.matchQuery ? pathWithQuery : path));
	armReveal();
	installManifest();
	Promise.all([
		lockPicker(),
		lockLanguage(),
		mountHeader(),
		mountFooter(),
		pinFooter(),
		boot()
	]).catch((error) => console.error("Pack&Ship Extended failed to start.", error)).then(() => nextTick()).then(reveal);
	async function lockPicker() {
		if (route?.bareLayout || !(Settings.environmentId > 0)) return;
		hideEnvironmentPicker();
		await whenPresent(getEnvironmentSelect);
		lockEnvironmentPicker();
	}
	function lockLanguage() {
		if (route?.bareLayout) return;
		hideLanguagePicker();
	}
	async function mountHeader() {
		if (route?.bareLayout) return;
		const header = await findPortalHeader();
		if (header) {
			header.classList.add("pse-portal-replaced");
			mountApp(Header_default, (host) => header.insertAdjacentElement("beforebegin", host));
			return;
		}
		const column = document.querySelector(PAGE_COLUMN_SELECTOR);
		if (!column) return;
		mountApp(Header_default, (host) => column.insertAdjacentElement("afterbegin", host));
	}
	function findPortalHeader() {
		return Promise.race([whenPresent(getPortalHeader), domReady().then(getPortalHeader)]);
	}
	async function mountFooter() {
		if (route?.bareLayout) return;
		centreFooterRow(await whenPresent(() => document.querySelector(FOOTER_SLOT_SELECTOR)));
		mountApp(Footer_default, appendToBody);
		await moveVendorBuildLine();
	}
	function centreFooterRow(slot) {
		const cell = slot?.parentElement;
		if (!cell) return;
		cell.classList.add("pse-footer-cell");
		cell.parentElement?.classList.add("pse-footer-row");
	}
	async function moveVendorBuildLine() {
		const target = (await whenPresent(() => document.querySelector(ENVIRONMENT_FORM_SELECTOR)))?.parentElement;
		const footer = document.querySelector("footer");
		if (!target || !footer) return;
		const vendor = /NedFox|retail platform/i;
		const walker = document.createTreeWalker(footer, NodeFilter.SHOW_TEXT);
		const lines = [];
		for (let node = walker.nextNode(); node; node = walker.nextNode()) if (vendor.test(node.nodeValue ?? "")) lines.push(node);
		if (lines.length == 0) return;
		const moved = document.createElement("span");
		moved.className = "pse-vendor";
		moved.textContent = lines.map((line) => line.nodeValue?.trim()).filter(Boolean).join(" ");
		for (const line of lines) line.nodeValue = "";
		target.classList.add("pse-footer-end");
		target.prepend(moved);
	}
	function servedRoute(current) {
		const served = asServed(current);
		return served == searchReservationsRoute && isCvpStation() ? cvpStationRoute : served;
	}
	function asServed(current) {
		if (current?.component != AddParcelsPage_default) return current;
		return !document.querySelector("#ReservationOverview") && Boolean(getSearchBlock()) ? searchReservationsRoute : current;
	}
	function armIdleLogout() {
		if (completePendingLogout()) return;
		startIdleLogout();
		guardLogoutForm();
		startErpKeepAlive();
		mountApp(IdleLogoutWarning_default, (host) => document.body.append(host));
	}
	async function boot() {
		try {
			if (route?.component && route.attach && route.anchor) {
				await whenPresent(route.anchor);
				mountApp(route.component, route.attach, route.props);
			}
			await domReady();
			const served = servedRoute(route);
			if (served?.component && served.attach && !served.anchor) mountApp(served.component, served.attach, served.props);
			if (!route?.bareLayout) {
				applyConfiguredEnvironment();
				applyDutchLanguage();
				armIdleLogout();
			}
			await nextTick();
		} catch (error) {
			console.error("Pack&Ship Extended failed to mount.", error);
		}
	}
})();
