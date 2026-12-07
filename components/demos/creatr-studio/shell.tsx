import { JAKARTA, INK, type View } from "./model";

function Wordmark() {
  return (
    <svg viewBox="0 0 99.6 24" width="78" height="19" fill={INK} role="img" aria-label="Creatr" style={{ flexShrink: 0 }}>
      <path d="M 11.912 24 C 5.019 24 0 18.343 0 11.983 C 0 5.59 5.019 0 11.912 0 C 15.794 0 18.605 1.607 20.679 3.883 L 17.367 7.264 C 16.229 5.992 14.522 4.72 11.912 4.72 C 7.629 4.72 4.718 8.268 4.718 11.983 C 4.718 15.933 7.864 19.28 11.912 19.28 C 14.288 19.28 16.196 18.31 17.333 16.77 L 20.679 20.084 C 18.605 22.527 15.593 24 11.912 24 Z M 23.717 23.431 L 23.717 5.523 L 28.167 5.523 L 28.167 7.598 C 29.004 5.992 31.581 5.423 33.722 5.523 L 33.722 10.209 C 31.012 9.741 28.402 11.448 28.402 14.259 L 28.402 23.431 L 23.717 23.431 Z M 44.028 23.766 C 38.607 23.766 34.959 18.979 34.959 14.36 C 34.959 9.54 38.138 4.987 43.593 5.021 C 49.549 5.054 53.698 9.741 52.025 16.435 L 40.079 16.435 C 40.313 18.042 42.221 19.582 44.496 19.582 C 45.734 19.615 47.876 19.046 48.478 18.209 L 52.025 20.921 C 50.218 22.962 47.307 23.766 44.028 23.766 Z M 40.046 12.385 L 47.441 12.385 C 47.608 11.18 46.638 9.138 43.76 9.138 C 41.284 9.138 40.046 10.946 40.046 12.385 Z M 63.512 23.632 C 58.392 23.632 54.243 19.481 54.243 14.36 C 54.243 9.272 58.392 5.121 63.512 5.121 C 68.599 5.121 72.748 9.272 72.748 14.36 L 72.748 23.766 L 68.063 23.766 L 68.063 21.556 C 67.026 22.795 65.386 23.632 63.512 23.632 Z M 63.512 18.946 C 66.022 18.946 68.063 16.904 68.063 14.36 C 68.063 11.849 66.022 9.808 63.512 9.808 C 60.969 9.808 58.928 11.849 58.928 14.36 C 58.928 16.904 60.969 18.946 63.512 18.946 Z M 86.554 23.531 C 82.772 23.531 76.883 22.527 76.883 16.033 L 76.883 10.209 L 75.244 10.209 L 75.244 5.523 L 76.883 5.523 L 76.883 1.808 L 81.568 1.808 L 81.568 5.523 L 85.918 5.523 L 85.918 10.209 L 81.568 10.209 L 81.568 14.996 C 81.568 18.51 84.178 18.845 86.554 18.845 L 86.554 23.531 Z M 89.595 23.431 L 89.595 5.523 L 94.045 5.523 L 94.045 7.598 C 94.882 5.992 97.458 5.423 99.6 5.523 L 99.6 10.209 C 96.89 9.741 94.28 11.448 94.28 14.259 L 94.28 23.431 L 89.595 23.431 Z" />
    </svg>
  );
}

/** The workspace sidebar: builds, documents, wireframes, designs, the trial. */
export function Sidebar({ v }: { v: View }) {
  return (
    <div style={{ width: "256px", flexShrink: "0", background: "#fff", borderRadius: "24px", boxShadow: "0 0 20px rgba(0,0,0,0.03)", boxSizing: "border-box", padding: "18px 16px 16px 16px", display: "flex", flexDirection: "column", gap: "18px", height: "952px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 4px 0 4px" }}>
        <Wordmark />
        <div style={{ flex: "1" }} />
        <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "rgb(14,18,27)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.6" style={{ flexShrink: "0" }}>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M10 4v16" />
        </svg>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", height: "40px", padding: "0 12px", fontSize: "14px", fontWeight: "500", color: "rgb(153,160,174)", letterSpacing: "-0.006em" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.7">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
        <span style={{ flex: "1" }}>Search builds</span>
        <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(153,160,174)", background: "rgb(249,250,252)", borderRadius: "5px", padding: "2px 6px" }}>
          ⌘K
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
        <div style={{ padding: "0 10px 6px 10px", fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", color: "rgb(153,160,174)", textTransform: "uppercase" }}>
          Workspace
        </div>
        <div style={v.navStyle.builds}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={v.navColor.builds} strokeWidth="1.6">
            <rect x="3" y="4" width="18" height="12" rx="3" />
            <path d="M8 16l-2 3v-3" />
          </svg>
          <span style={{ flex: "1", fontSize: "14px", fontWeight: "500", color: v.navColor.builds, letterSpacing: "-0.006em" }}>Builds</span>
          <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)", fontVariantNumeric: "tabular-nums" }}>3</span>
        </div>
        <div style={v.navStyle.docs}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={v.navColor.docs} strokeWidth="1.6">
            <path d="M6.5 3h8L18 6.5V21h-11.5V3z" />
            <path d="M14.5 3v3.5H18" />
            <path d="M9.5 12h5M9.5 16h3" />
          </svg>
          <span style={{ flex: "1", fontSize: "14px", fontWeight: "500", color: v.navColor.docs, letterSpacing: "-0.006em" }}>Documents</span>
        </div>
        <div style={v.navStyle.wire}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={v.navColor.wire} strokeWidth="1.6">
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <path d="M3 9h18M9 9v11" />
          </svg>
          <span style={{ flex: "1", fontSize: "14px", fontWeight: "500", color: v.navColor.wire, letterSpacing: "-0.006em" }}>Wireframes</span>
        </div>
        <div style={v.navStyle.design}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={v.navColor.design} strokeWidth="1.6">
            <path d="M4.5 19.5l3.5-.9 8.5-8.5-2.6-2.6-8.5 8.5-.9 3.5z" />
            <path d="M13.9 7.5l2.6 2.6" />
            <path d="M15.5 4.5l4 4" />
          </svg>
          <span style={{ flex: "1", fontSize: "14px", fontWeight: "500", color: v.navColor.design, letterSpacing: "-0.006em" }}>Designs</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 10px", borderRadius: "12px" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.6">
            <rect x="4" y="4" width="16" height="16" rx="3" />
            <path d="M4 9.5h16" />
            <path d="M9.5 9.5V20" />
          </svg>
          <span style={{ flex: "1", fontSize: "14px", fontWeight: "500", color: "rgb(82,88,102)", letterSpacing: "-0.006em" }}>Templates</span>
          <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(82,88,102)", background: "rgb(249,250,252)", borderRadius: "6px", padding: "2px 7px" }}>
            24
          </span>
        </div>
      </div>
      <div style={{ height: "1px", background: "rgb(240,241,244)", margin: "2px 0" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
        <div style={{ padding: "0 10px 6px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", color: "rgb(153,160,174)", textTransform: "uppercase" }}>
            Recent builds
          </span>
          <span style={{ fontSize: "11px", fontWeight: "500", color: "rgb(153,160,174)" }}>Today</span>
        </div>
        <div style={v.threadActive}>
          <span style={{ width: "6px", height: "6px", borderRadius: "100px", background: "rgb(51,92,255)", flexShrink: "0" }} />
          <div style={{ flex: "1", minWidth: "0" }}>
            <div style={{ fontSize: "13.5px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.006em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              Fitness tracking app
            </div>
            <div style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)", marginTop: "1px" }}>{v.stageLabel}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 10px", borderRadius: "12px" }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "100px", background: "rgb(225,228,234)", flexShrink: "0" }} />
          <div style={{ flex: "1", minWidth: "0" }}>
            <div style={{ fontSize: "13.5px", fontWeight: "500", color: "rgb(82,88,102)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              Field service scheduler
            </div>
            <div style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)", marginTop: "1px" }}>Designs · 12 screens</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 10px", borderRadius: "12px" }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "100px", background: "rgb(225,228,234)", flexShrink: "0" }} />
          <div style={{ flex: "1", minWidth: "0" }}>
            <div style={{ fontSize: "13.5px", fontWeight: "500", color: "rgb(82,88,102)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              Payments dashboard v2
            </div>
            <div style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)", marginTop: "1px" }}>PRD · draft</div>
          </div>
        </div>
      </div>
      <div style={{ flex: "1" }} />
      <div style={{ borderRadius: "16px", background: "rgb(249,250,252)", padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "13px", fontWeight: "600", color: "rgb(14,18,27)" }}>Free trial</span>
          <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(82,88,102)", fontVariantNumeric: "tabular-nums" }}>40 / 100</span>
        </div>
        <div style={{ height: "4px", borderRadius: "4px", background: "rgb(225,228,234)" }}>
          <div style={{ height: "4px", width: "40%", borderRadius: "4px", background: "rgb(51,92,255)" }} />
        </div>
        <div style={{ fontSize: "12px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.45" }}>2 features left this cycle.</div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "500", color: "rgb(51,92,255)" }}>
          Upgrade to Pro
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(51,92,255)" strokeWidth="2">
            <path d="M5 12h13" />
            <path d="M13 6l6 6-6 6" />
          </svg>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgb(240,241,244)", paddingTop: "12px", display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ width: "34px", height: "34px", borderRadius: "999px", background: "rgb(14,18,27)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: JAKARTA, fontSize: "14px", fontWeight: "600", flexShrink: "0", letterSpacing: "0" }}>
          D
        </div>
        <div style={{ flex: "1", minWidth: "0" }}>
          <div style={{ fontSize: "13.5px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.006em" }}>Divyansh</div>
          <div style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            divyansh@getcreatr.xyz
          </div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.6">
          <circle cx="12" cy="6" r="1.4" />
          <circle cx="12" cy="12" r="1.4" />
          <circle cx="12" cy="18" r="1.4" />
        </svg>
      </div>
    </div>
  );
}

/** The collapsed rail the design editor uses to give the canvas room. */
export function Rail({ v }: { v: View }) {
  return (
    <div style={{ width: "64px", flexShrink: "0", background: "#fff", borderRadius: "24px", boxShadow: "0 0 20px rgba(0,0,0,0.03)", boxSizing: "border-box", padding: "16px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px", height: "952px" }}>
      <span style={{ width: "34px", height: "34px", borderRadius: "11px", background: "linear-gradient(160deg,#ffffff 0%,#f4f5f7 55%,#e9eaee 100%)", boxShadow: "0 3px 10px rgba(16,24,40,0.08), inset 0 0 0 1px rgba(16,24,40,0.05)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
        <span style={{ fontFamily: JAKARTA, fontSize: "16px", fontWeight: "700", color: "rgb(14,18,27)", letterSpacing: "-0.045em", lineHeight: "1" }}>
          Cr
        </span>
      </span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.6" style={{ flexShrink: "0" }}>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M14 4v16" />
      </svg>
      <div style={{ width: "32px", height: "1px", background: "rgb(240,241,244)" }} />
      <div style={{ width: "36px", height: "36px", borderRadius: "11px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.9">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>
      <div style={v.railStyle.builds}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={v.navColor.builds} strokeWidth="1.6">
          <rect x="3" y="4" width="18" height="12" rx="3" />
          <path d="M8 16l-2 3v-3" />
        </svg>
      </div>
      <div style={v.railStyle.docs}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={v.navColor.docs} strokeWidth="1.6">
          <path d="M6.5 3h8L18 6.5V21h-11.5V3z" />
          <path d="M14.5 3v3.5H18" />
        </svg>
      </div>
      <div style={v.railStyle.wire}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={v.navColor.wire} strokeWidth="1.6">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M3 9h18M9 9v11" />
        </svg>
      </div>
      <div style={v.railStyle.design}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={v.navColor.design} strokeWidth="1.6">
          <path d="M4.5 19.5l3.5-.9 8.5-8.5-2.6-2.6-8.5 8.5-.9 3.5z" />
          <path d="M13.9 7.5l2.6 2.6" />
        </svg>
      </div>
      <div style={{ flex: "1" }} />
      <div style={{ width: "32px", height: "32px", borderRadius: "999px", background: "rgb(14,18,27)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: JAKARTA, fontSize: "13.5px", fontWeight: "600", flexShrink: "0", letterSpacing: "0" }}>
        D
      </div>
    </div>
  );
}

/** Title, subtitle and the PRD / Wireframes / Designs switch. */
export function Header({ v }: { v: View }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "56px" }}>
      <div>
        <div style={{ fontFamily: JAKARTA, fontSize: "21px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.022em" }}>
          {v.headTitle}
        </div>
        <div style={{ fontSize: "14px", fontWeight: "500", color: "rgb(82,88,102)", marginTop: "3px" }}>{v.headSub}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {v.showStages && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: "2px", background: "#fff", borderRadius: "12px", padding: "3px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)" }}>
              <div style={v.stageTab.prd}>PRD</div>
              <div style={v.stageTab.wire}>Wireframes</div>
              <div style={v.stageTab.design}>Designs</div>
            </div>
          </>
        )}
        <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#fff", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.7">
            <path d="M7 17L17 7" />
            <path d="M9 7h8v8" />
          </svg>
        </div>
        <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#fff", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.7">
            <path d="M12 4.5a5 5 0 0 0-5 5V13l-1.5 3h13L17 13V9.5a5 5 0 0 0-5-5z" />
            <path d="M10 18a2 2 0 0 0 4 0" />
          </svg>
        </div>
        <div style={{ width: "40px", height: "40px", borderRadius: "999px", background: "rgb(14,18,27)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: JAKARTA, fontSize: "16px", fontWeight: "600", flexShrink: "0", letterSpacing: "0" }}>
          D
        </div>
      </div>
    </div>
  );
}
