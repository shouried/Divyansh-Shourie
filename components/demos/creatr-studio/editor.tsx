import { BLUE, FAINT, INK, JAKARTA, type Hot, type View } from "./model";

/** The design editor: layers, canvas, and the Ask / Iterations panel. */
export function Editor({ v, hot }: { v: View; hot: Hot }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ background: "#fff", borderRadius: "20px", boxShadow: "0 0 20px rgba(0,0,0,0.03)", padding: "10px 16px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ fontSize: "14px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.008em", whiteSpace: "nowrap", flexShrink: "0" }}>
          Today
        </span>
        <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(82,88,102)", background: "rgb(249,250,252)", borderRadius: "6px", padding: "3px 8px", whiteSpace: "nowrap", flexShrink: "0" }}>
          v0.3
        </span>
        <div style={{ width: "1px", height: "22px", background: "rgb(240,241,244)", flexShrink: "0" }} />
        <span style={{ fontSize: "12.5px", fontWeight: "500", color: "rgb(153,160,174)", whiteSpace: "nowrap", flexShrink: "0" }}>
          Activity tracking · Screen 01
        </span>
        <div style={{ flex: "1", minWidth: "0" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "3px", background: "rgb(249,250,252)", borderRadius: "10px", padding: "3px", flexShrink: "0" }}>
          <div style={v.toolStyle.cursor}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="1.8">
              <path d="M6 3l12 8-5.5 1.5L10 20 6 3z" />
            </svg>
          </div>
          <div style={v.toolStyle.idle}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={FAINT} strokeWidth="1.8">
              <path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V11M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-2.5a1.5 1.5 0 0 1 3 0" />
            </svg>
          </div>
          <div style={v.toolStyle.idle}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={FAINT} strokeWidth="1.8">
              <path d="M4 6h16v10H13l-3 3v-3H4V6z" />
            </svg>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "2px", flexShrink: "0" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.8">
              <path d="M9 10H5V6" />
              <path d="M5 10a8 8 0 1 1 3 6" />
            </svg>
          </div>
          <div style={{ width: "32px", height: "32px", borderRadius: "9px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgb(203,208,219)" strokeWidth="1.8">
              <path d="M15 10h4V6" />
              <path d="M19 10a8 8 0 1 0-3 6" />
            </svg>
          </div>
        </div>
        <div style={{ width: "1px", height: "22px", background: "rgb(240,241,244)", flexShrink: "0" }} />
        <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(82,88,102)", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", flexShrink: "0" }}>
          40/100 credits
        </span>
        <div style={{ borderRadius: "11px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", padding: "8px 16px", fontSize: "13.5px", fontWeight: "500", color: "rgb(14,18,27)", whiteSpace: "nowrap", flexShrink: "0" }}>
          Share
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "7px", background: "rgb(14,18,27)", color: "#fff", borderRadius: "11px", padding: "8px 16px", fontSize: "13.5px", fontWeight: "500", whiteSpace: "nowrap", flexShrink: "0" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9">
            <path d="M12 4v12" />
            <path d="M8 12l4 4 4-4" />
            <path d="M4.5 19h15" />
          </svg>
          Export
        </div>
      </div>
      <div style={{ display: "flex", gap: "14px", alignItems: "stretch" }}>
        <div style={{ width: "216px", flexShrink: "0", background: "#fff", borderRadius: "24px", boxShadow: "0 0 20px rgba(0,0,0,0.03)", boxSizing: "border-box", display: "flex", flexDirection: "column", height: "818px", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "2px", padding: "12px 12px", borderBottom: "1px solid rgb(240,241,244)" }}>
            <div style={v.leftTabStyle.layers}>Layers</div>
            <div style={v.leftTabStyle.assets}>Assets</div>
          </div>
          <div style={{ flex: "1", minHeight: "0", overflowY: "hidden", padding: "10px" }}>
            {v.layers.map((l, i) => (
              <div key={i} style={l.style}>
                <span style={l.indent} />
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={l.color} strokeWidth="1.7" style={{ flexShrink: "0" }}>
                  <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
                  <path d="M3.5 9h17" />
                </svg>
                <span style={{ flex: "1", fontSize: "13px", fontWeight: "500", color: l.color, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {l.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: "1", minWidth: "0", borderRadius: "24px", background: "#fff", boxShadow: "0 0 20px rgba(0,0,0,0.03)", backgroundImage: "radial-gradient(rgb(240,241,244) 1px, transparent 1px)", backgroundSize: "22px 22px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", height: "818px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "20px", padding: "0 16px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              <span style={{ fontSize: "11.5px", fontWeight: "600", color: "rgb(82,88,102)", letterSpacing: "-0.004em", paddingLeft: "2px" }}>
                Today
              </span>
              <div style={{ width: "226px", height: "552px", background: "#fff", borderRadius: "24px", boxShadow: "0 10px 34px rgba(16,24,40,0.07), inset 0 0 0 1px rgb(235,237,242)", display: "flex", flexDirection: "column", overflow: "hidden", boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px 4px 16px" }}>
                  <span style={{ fontSize: "10px", fontWeight: "600", color: "rgb(14,18,27)" }}>9:41</span>
                  <div style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                    <div style={{ width: "13px", height: "7px", borderRadius: "2px", background: "rgb(14,18,27)" }} />
                    <div style={{ width: "13px", height: "7px", borderRadius: "2px", background: "rgb(203,208,219)" }} />
                  </div>
                </div>
                <div style={{ flex: "1", minHeight: "0", display: "flex", flexDirection: "column", gap: "12px", padding: "12px 16px 0 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ fontFamily: JAKARTA, fontSize: "17px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.02em" }}>
                      Good morning
                    </div>
                    <div style={{ width: "26px", height: "26px", borderRadius: "999px", background: "rgb(237,241,248)" }} />
                  </div>
                  <div style={{ borderRadius: "14px", background: "rgb(245,247,251)", padding: "14px", display: "flex", alignItems: "center", gap: "14px" }}>
                    <svg width="58" height="58" viewBox="0 0 58 58">
                      <circle cx="29" cy="29" r="23" fill="none" stroke="rgb(224,229,238)" strokeWidth="7" />
                      <circle cx="29" cy="29" r="23" fill="none" stroke="rgb(51,92,255)" strokeWidth="7" strokeLinecap="round" strokeDasharray="103 145" transform="rotate(-90 29 29)" />
                    </svg>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ fontFamily: JAKARTA, fontSize: "19px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.02em" }}>
                        612 kcal
                      </span>
                      <span style={{ fontSize: "11px", fontWeight: "500", color: "rgb(82,88,102)" }}>71% of daily goal</span>
                      <div style={{ display: "flex", gap: "5px" }}>
                        <span style={{ fontSize: "10px", fontWeight: "600", color: "rgb(51,92,255)", background: "rgb(232,237,255)", borderRadius: "100px", padding: "2px 7px" }}>
                          On track
                        </span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "11.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>{"Today's plan"}</span>
                    <span style={{ fontSize: "10.5px", fontWeight: "500", color: "rgb(51,92,255)" }}>See all</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px rgb(240,241,244)", padding: "9px 10px" }}>
                      <div style={{ width: "34px", height: "34px", borderRadius: "9px", background: "rgb(237,241,248)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgb(186,197,216)" strokeWidth="1.6">
                          <rect x="3" y="5" width="18" height="14" rx="2.5" />
                          <path d="M3 15l5-4 4 3 3-2 6 4" />
                        </svg>
                      </div>
                      <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "11.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>Full body strength</span>
                        <div style={{ height: "4px", width: "64%", borderRadius: "3px", background: "rgb(240,241,244)" }} />
                      </div>
                      <span style={{ fontSize: "10.5px", fontWeight: "600", color: "rgb(82,88,102)" }}>32m</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px rgb(240,241,244)", padding: "9px 10px" }}>
                      <div style={{ width: "34px", height: "34px", borderRadius: "9px", background: "rgb(237,241,248)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgb(186,197,216)" strokeWidth="1.6">
                          <rect x="3" y="5" width="18" height="14" rx="2.5" />
                          <path d="M3 15l5-4 4 3 3-2 6 4" />
                        </svg>
                      </div>
                      <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "11.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>Lunch · 520 kcal</span>
                        <div style={{ height: "4px", width: "48%", borderRadius: "3px", background: "rgb(240,241,244)" }} />
                      </div>
                      <span style={{ fontSize: "10.5px", fontWeight: "600", color: "rgb(82,88,102)" }}>1pm</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px rgb(240,241,244)", padding: "9px 10px" }}>
                      <div style={{ width: "34px", height: "34px", borderRadius: "9px", background: "rgb(237,241,248)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgb(186,197,216)" strokeWidth="1.6">
                          <rect x="3" y="5" width="18" height="14" rx="2.5" />
                          <path d="M3 15l5-4 4 3 3-2 6 4" />
                        </svg>
                      </div>
                      <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "11.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>Evening walk</span>
                        <div style={{ height: "4px", width: "56%", borderRadius: "3px", background: "rgb(240,241,244)" }} />
                      </div>
                      <span style={{ fontSize: "10.5px", fontWeight: "600", color: "rgb(82,88,102)" }}>20m</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", borderTop: "1px solid rgb(240,241,244)", padding: "9px 0 12px 0" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(51,92,255)" strokeWidth="1.8">
                      <path d="M4 11l8-6.5 8 6.5v8.5H4V11z" />
                    </svg>
                    <span style={{ fontSize: "9px", fontWeight: "600", color: "rgb(51,92,255)" }}>Today</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(186,197,216)" strokeWidth="1.8">
                      <path d="M5 18V9M12 18V5M19 18v-6" />
                    </svg>
                    <span style={{ fontSize: "9px", fontWeight: "600", color: "rgb(153,160,174)" }}>Trends</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(186,197,216)" strokeWidth="1.8">
                      <rect x="4" y="5" width="16" height="15" rx="2.5" />
                      <path d="M4 10h16M9 3v4" />
                    </svg>
                    <span style={{ fontSize: "9px", fontWeight: "600", color: "rgb(153,160,174)" }}>Plan</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(186,197,216)" strokeWidth="1.8">
                      <circle cx="12" cy="8.5" r="3.5" />
                      <path d="M5 20c1.4-3.4 4-5 7-5s5.6 1.6 7 5" />
                    </svg>
                    <span style={{ fontSize: "9px", fontWeight: "600", color: "rgb(153,160,174)" }}>You</span>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              <span style={{ fontSize: "11.5px", fontWeight: "600", color: "rgb(82,88,102)", letterSpacing: "-0.004em", paddingLeft: "2px" }}>
                Workout detail
              </span>
              <div style={{ width: "226px", height: "552px", background: "#fff", borderRadius: "24px", boxShadow: "0 10px 34px rgba(16,24,40,0.07), inset 0 0 0 1px rgb(235,237,242)", display: "flex", flexDirection: "column", overflow: "hidden", boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px 4px 16px" }}>
                  <span style={{ fontSize: "10px", fontWeight: "600", color: "rgb(14,18,27)" }}>9:41</span>
                  <div style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                    <div style={{ width: "13px", height: "7px", borderRadius: "2px", background: "rgb(14,18,27)" }} />
                    <div style={{ width: "13px", height: "7px", borderRadius: "2px", background: "rgb(203,208,219)" }} />
                  </div>
                </div>
                <div style={{ flex: "1", minHeight: "0", display: "flex", flexDirection: "column", gap: "12px", padding: "10px 16px 16px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(14,18,27)" strokeWidth="1.9">
                      <path d="M14 6l-6 6 6 6" />
                    </svg>
                    <span style={{ fontSize: "12px", fontWeight: "600", color: "rgb(14,18,27)" }}>Workout</span>
                  </div>
                  <div style={{ height: "116px", borderRadius: "14px", background: "rgb(237,241,248)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="rgb(186,197,216)" strokeWidth="1.5">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" />
                      <path d="M3 15l5-4 4 3 3-2 6 4" />
                      <circle cx="8.5" cy="9.5" r="1.3" />
                    </svg>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    <span style={{ fontFamily: JAKARTA, fontSize: "17px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.02em", lineHeight: "1.25" }}>
                      Full Body Strength
                    </span>
                    <span style={{ fontSize: "11px", fontWeight: "500", color: "rgb(82,88,102)" }}>32 min · 8 exercises · Intermediate</span>
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <div style={{ flex: "1", borderRadius: "11px", background: "rgb(245,247,251)", padding: "9px", display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "rgb(14,18,27)" }}>320</span>
                      <span style={{ fontSize: "9.5px", fontWeight: "500", color: "rgb(82,88,102)" }}>kcal</span>
                    </div>
                    <div style={{ flex: "1", borderRadius: "11px", background: "rgb(245,247,251)", padding: "9px", display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "rgb(14,18,27)" }}>3</span>
                      <span style={{ fontSize: "9.5px", fontWeight: "500", color: "rgb(82,88,102)" }}>sets</span>
                    </div>
                    <div style={{ flex: "1", borderRadius: "11px", background: "rgb(245,247,251)", padding: "9px", display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "13px", fontWeight: "600", color: "rgb(14,18,27)" }}>45s</span>
                      <span style={{ fontSize: "9.5px", fontWeight: "500", color: "rgb(82,88,102)" }}>rest</span>
                    </div>
                  </div>
                  <span style={{ fontSize: "11.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>Exercises</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "7px", flex: "1", minHeight: "0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: "rgb(237,241,248)", flexShrink: "0" }} />
                      <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(14,18,27)" }}>Goblet squat</span>
                        <div style={{ height: "4px", width: "40%", borderRadius: "3px", background: "rgb(240,241,244)" }} />
                      </div>
                      <span style={{ fontSize: "10px", fontWeight: "600", color: "rgb(82,88,102)" }}>3 × 12</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: "rgb(237,241,248)", flexShrink: "0" }} />
                      <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(14,18,27)" }}>Incline press</span>
                        <div style={{ height: "4px", width: "52%", borderRadius: "3px", background: "rgb(240,241,244)" }} />
                      </div>
                      <span style={{ fontSize: "10px", fontWeight: "600", color: "rgb(82,88,102)" }}>3 × 10</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: "rgb(237,241,248)", flexShrink: "0" }} />
                      <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(14,18,27)" }}>Romanian deadlift</span>
                        <div style={{ height: "4px", width: "34%", borderRadius: "3px", background: "rgb(240,241,244)" }} />
                      </div>
                      <span style={{ fontSize: "10px", fontWeight: "600", color: "rgb(82,88,102)" }}>3 × 8</span>
                    </div>
                  </div>
                  <div style={{ borderRadius: "100px", background: "rgb(51,92,255)", color: "#fff", textAlign: "center", padding: "11px", fontSize: "12.5px", fontWeight: "600" }}>
                    Start workout
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: "2px" }}>
                <span style={{ fontSize: "11.5px", fontWeight: "600", color: "rgb(51,92,255)", letterSpacing: "-0.004em" }}>Weekly summary</span>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <div style={{ width: "20px", height: "20px", borderRadius: "6px", background: "rgb(51,92,255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                      <rect x="8" y="8" width="12" height="12" rx="2" />
                      <path d="M4 16V4h12" />
                    </svg>
                  </div>
                  <div style={{ width: "20px", height: "20px", borderRadius: "6px", background: "rgb(51,92,255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                      <path d="M5 7h14M9 7V5h6v2M8 7l1 13h6l1-13" />
                    </svg>
                  </div>
                </div>
              </div>
              <div style={{ position: "relative" }}>
                <div style={{ width: "226px", height: "552px", background: "#fff", borderRadius: "24px", boxShadow: "0 10px 34px rgba(16,24,40,0.07), inset 0 0 0 2px rgb(51,92,255)", display: "flex", flexDirection: "column", overflow: "hidden", boxSizing: "border-box" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px 4px 16px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "600", color: "rgb(14,18,27)" }}>9:41</span>
                    <div style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                      <div style={{ width: "13px", height: "7px", borderRadius: "2px", background: "rgb(14,18,27)" }} />
                      <div style={{ width: "13px", height: "7px", borderRadius: "2px", background: "rgb(203,208,219)" }} />
                    </div>
                  </div>
                  <div style={{ flex: "1", minHeight: "0", display: "flex", flexDirection: "column", gap: "13px", padding: "12px 16px 16px 16px" }}>
                    <div style={{ fontFamily: JAKARTA, fontSize: "17px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.02em" }}>
                      This week
                    </div>
                    <div style={{ borderRadius: "14px", boxShadow: "inset 0 0 0 1px rgb(240,241,244)", padding: "13px", display: "flex", flexDirection: "column", gap: "11px" }}>
                      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: "74px" }}>
                        <div style={{ width: "15px", height: "38%", borderRadius: "4px", background: "rgb(232,237,255)" }} />
                        <div style={{ width: "15px", height: "62%", borderRadius: "4px", background: "rgb(232,237,255)" }} />
                        <div style={{ width: "15px", height: "48%", borderRadius: "4px", background: "rgb(232,237,255)" }} />
                        <div style={{ width: "15px", height: "84%", borderRadius: "4px", background: "rgb(51,92,255)" }} />
                        <div style={{ width: "15px", height: "56%", borderRadius: "4px", background: "rgb(232,237,255)" }} />
                        <div style={{ width: "15px", height: "30%", borderRadius: "4px", background: "rgb(232,237,255)" }} />
                        <div style={{ width: "15px", height: "44%", borderRadius: "4px", background: "rgb(232,237,255)" }} />
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "9.5px", fontWeight: "500", color: "rgb(153,160,174)" }}>Mon</span>
                        <span style={{ fontSize: "9.5px", fontWeight: "500", color: "rgb(153,160,174)" }}>Sun</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "9px" }}>
                      <div style={{ flex: "1", borderRadius: "12px", background: "rgb(245,247,251)", padding: "11px", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontFamily: JAKARTA, fontSize: "16px", fontWeight: "600", color: "rgb(14,18,27)" }}>
                          5
                        </span>
                        <span style={{ fontSize: "10px", fontWeight: "500", color: "rgb(82,88,102)" }}>workouts done</span>
                      </div>
                      <div style={{ flex: "1", borderRadius: "12px", background: "rgb(245,247,251)", padding: "11px", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <span style={{ fontFamily: JAKARTA, fontSize: "16px", fontWeight: "600", color: "rgb(14,18,27)" }}>
                          2.8k
                        </span>
                        <span style={{ fontSize: "10px", fontWeight: "500", color: "rgb(82,88,102)" }}>kcal burned</span>
                      </div>
                    </div>
                    <span style={{ fontSize: "11.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>Highlights</span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1", minHeight: "0" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px rgb(240,241,244)", padding: "9px 10px" }}>
                        <div style={{ width: "30px", height: "30px", borderRadius: "999px", background: "rgb(232,237,255)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(51,92,255)" strokeWidth="1.9">
                            <path d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5L12 3z" />
                          </svg>
                        </div>
                        <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                          <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(14,18,27)" }}>Longest streak</span>
                          <div style={{ height: "4px", width: "44%", borderRadius: "3px", background: "rgb(240,241,244)" }} />
                        </div>
                        <span style={{ fontSize: "10.5px", fontWeight: "600", color: "rgb(82,88,102)" }}>12d</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px rgb(240,241,244)", padding: "9px 10px" }}>
                        <div style={{ width: "30px", height: "30px", borderRadius: "999px", background: "rgb(237,241,248)", flexShrink: "0" }} />
                        <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                          <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(14,18,27)" }}>Best session</span>
                          <div style={{ height: "4px", width: "58%", borderRadius: "3px", background: "rgb(240,241,244)" }} />
                        </div>
                        <span style={{ fontSize: "10.5px", fontWeight: "600", color: "rgb(82,88,102)" }}>48m</span>
                      </div>
                    </div>
                    <div style={{ borderRadius: "100px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", textAlign: "center", padding: "10px", fontSize: "12px", fontWeight: "600", color: "rgb(14,18,27)" }}>
                      Share report
                    </div>
                  </div>
                </div>
                <div style={{ position: "absolute", left: "-4px", top: "-4px", width: "8px", height: "8px", borderRadius: "2px", background: "#fff", boxShadow: "0 0 0 1.5px rgb(51,92,255)" }} />
                <div style={{ position: "absolute", right: "-4px", top: "-4px", width: "8px", height: "8px", borderRadius: "2px", background: "#fff", boxShadow: "0 0 0 1.5px rgb(51,92,255)" }} />
                <div style={{ position: "absolute", left: "-4px", bottom: "-4px", width: "8px", height: "8px", borderRadius: "2px", background: "#fff", boxShadow: "0 0 0 1.5px rgb(51,92,255)" }} />
                <div style={{ position: "absolute", right: "-4px", bottom: "-4px", width: "8px", height: "8px", borderRadius: "2px", background: "#fff", boxShadow: "0 0 0 1.5px rgb(51,92,255)" }} />
                <div style={{ position: "absolute", left: "50%", bottom: "-26px", transform: "translateX(-50%)", background: "rgb(51,92,255)", color: "#fff", borderRadius: "6px", padding: "3px 9px", fontSize: "10px", fontWeight: "600", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>
                  226 × 552
                </div>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", right: "14px", bottom: "14px", display: "flex", alignItems: "center", background: "#fff", borderRadius: "11px", boxShadow: "0 6px 20px rgba(16,24,40,0.1), inset 0 0 0 1px rgb(240,241,244)" }}>
            <div style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="2">
                <path d="M5 12h14" />
              </svg>
            </div>
            <span style={{ fontSize: "12px", fontWeight: "600", color: "rgb(14,18,27)", width: "38px", textAlign: "center", fontVariantNumeric: "tabular-nums" }}>
              100%
            </span>
            <div style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="2">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </div>
          </div>
        </div>
        <div style={{ width: "292px", flexShrink: "0", background: "#fff", borderRadius: "24px", boxShadow: "0 0 20px rgba(0,0,0,0.03)", boxSizing: "border-box", display: "flex", flexDirection: "column", height: "818px", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "2px", padding: "12px", borderBottom: "1px solid rgb(240,241,244)" }}>
            <div style={v.rightTabStyle.edit}>Ask</div>
            <div {...hot("iterations")} style={v.rightTabStyle.iterations}>Iterations</div>
            <div style={v.rightTabStyle.code}>Code</div>
            <div style={{ flex: "1" }} />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.8" style={{ marginRight: "4px" }}>
              <path d="M10 6l6 6-6 6" />
            </svg>
          </div>
          {v.showEdit && (
            <>
              <div style={{ flex: "1", minHeight: "0", display: "flex", flexDirection: "column" }}>
                <div style={{ flex: "1", minHeight: "0", overflowY: "hidden", padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <span style={{ width: "26px", height: "26px", borderRadius: "8px", background: "rgb(14,18,27)", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                        <path d="M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5z" />
                      </svg>
                    </span>
                    <div style={{ flex: "1", fontSize: "13.5px", fontWeight: "500", color: "rgb(14,18,27)", lineHeight: "1.6", textWrap: "pretty" }}>
                      Select a component and tell me what to change, or ask for a whole new section.
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                    <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(153,160,174)" }}>
                      Try
                    </div>
                    {v.askPrompts.map((ap, i) => (
                      <div key={i} style={{ borderRadius: "12px", boxShadow: "inset 0 0 0 1px rgb(240,241,244)", padding: "11px 13px", fontSize: "13px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.5" }}>
                        {ap}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderRadius: "12px", background: "rgb(249,250,252)", padding: "11px 13px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                      <span style={{ width: 18, height: 18, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: BLUE }}>
                                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4">
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: "500", color: "rgb(14,18,27)" }}>Apply to all instances</span>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "12px 14px 16px 14px", borderTop: "1px solid rgb(240,241,244)" }}>
                  <div style={{ borderRadius: "12px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", padding: "11px 12px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <span style={{ fontSize: "13.5px", fontWeight: "500", color: "rgb(153,160,174)" }}>Describe the change …</span>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(51,92,255)" }}>How to prompt</span>
                      <div style={{ background: "rgb(51,92,255)", color: "#fff", borderRadius: "100px", padding: "8px 16px", fontSize: "13px", fontWeight: "500" }}>
                        Submit
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
          {v.showIterations && (
            <>
              <div style={{ flex: "1", minHeight: "0", overflowY: "hidden", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "13.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>3 layouts generated</span>
                  <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(51,92,255)" }}>Regenerate</span>
                </div>
                {v.iterations.map((it, i) => (
                  <div key={i} style={it.card}>
                    <div style={it.preview}>
                      <div style={{ width: "70%", display: "flex", flexDirection: "column", gap: "6px", alignItems: "flex-start" }}>
                        {it.parts.map((pt, i) => (
                          <div key={i} style={pt} />
                        ))}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "11px" }}>
                      <span style={{ fontFamily: JAKARTA, fontSize: "14.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>
                        {it.label}
                      </span>
                      {it.active && (
                        <>
                          <span style={{ fontSize: "11px", fontWeight: "600", color: "#fff", background: "rgb(51,92,255)", borderRadius: "100px", padding: "3px 9px" }}>
                            Applied
                          </span>
                        </>
                      )}
                    </div>
                    <div style={{ fontSize: "12.5px", fontWeight: "500", color: "rgb(82,88,102)", marginTop: "3px", lineHeight: "1.5" }}>
                      {it.sub}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
