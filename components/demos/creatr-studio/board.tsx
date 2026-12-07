import { JAKARTA, type Hot, type View } from "./model";

/** Wireframes: the flow map and the screen-by-screen IA. */
export function Board({ v, hot }: { v: View; hot: Hot }) {
  return (
    <div style={{ background: "#fff", borderRadius: "24px", boxShadow: "0 0 20px rgba(0,0,0,0.03)", boxSizing: "border-box", display: "flex", flexDirection: "column", height: "892px", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "13px 22px", borderBottom: "1px solid rgb(240,241,244)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
          {v.featureTabs.map((t, i) => (
            <div key={i} style={t.style}>{t.label}</div>
          ))}
        </div>
        <div style={{ flex: "1" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "2px", background: "rgb(249,250,252)", borderRadius: "10px", padding: "3px" }}>
          <div style={v.viewTab.map}>Flow map</div>
          <div {...hot("screen-ia")} style={v.viewTab.screens}>Screen IA</div>
        </div>
        <span style={{ fontSize: "12.5px", fontWeight: "500", color: "rgb(153,160,174)" }}>{v.boardMeta}</span>
        <div {...hot("designs")} style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgb(14,18,27)", color: "#fff", borderRadius: "100px", padding: "10px 18px", fontSize: "13.5px", fontWeight: "500" }}>
          Generate designs
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9">
            <path d="M5 12h13" />
            <path d="M13 6l6 6-6 6" />
          </svg>
        </div>
      </div>
      <div style={{ flex: "1", minHeight: "0", position: "relative", background: "rgb(252,252,253)", backgroundImage: "radial-gradient(rgb(233,234,237) 1px, transparent 1px)", backgroundSize: "24px 24px", overflow: "hidden" }}>
        {v.isFlow && (
          <>
            <div style={{ display: "flex", alignItems: "center", padding: "26px 32px 100px 32px", minHeight: "100%", boxSizing: "border-box" }}>
              <div style={{ width: "136px", flexShrink: "0", display: "flex", justifyContent: "flex-end" }}>
                <div style={{ background: "rgb(14,18,27)", borderRadius: "10px", padding: "11px 14px" }}>
                  <span style={{ fontSize: "12.5px", fontWeight: "600", color: "#fff", whiteSpace: "nowrap" }}>{v.featureTabs[0].label}</span>
                </div>
              </div>
              <div style={{ width: "40px", flexShrink: "0" }}>
                <svg width="40" height="600" viewBox="0 0 40 600" fill="none" stroke="rgb(225,228,234)" strokeWidth="1.5">
                  <path d="M0 300 C20 300 20 78 40 78" />
                  <path d="M0 300 C20 300 20 226 40 226" />
                  <path d="M0 300 C20 300 20 374 40 374" />
                  <path d="M0 300 C20 300 20 522 40 522" />
                </svg>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
                {v.flows.map((fl, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", height: "122px" }}>
                    <div style={{ width: "186px", flexShrink: "0", background: "#fff", borderRadius: "10px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", padding: "11px 13px" }}>
                      <div style={{ fontSize: "12.5px", fontWeight: "600", color: "rgb(14,18,27)", lineHeight: "1.4", textWrap: "pretty" }}>
                        {fl.label}
                      </div>
                      <div style={{ fontSize: "11px", fontWeight: "500", color: "rgb(153,160,174)", marginTop: "3px" }}>{fl.count} screens</div>
                    </div>
                    <div style={{ width: "16px", height: "1px", background: "rgb(225,228,234)", flexShrink: "0" }} />
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      {fl.screens.map((s, i) => (
                        <div key={i} style={{ width: "74px", height: "116px", borderRadius: "9px", background: "#fff", boxShadow: "0 1px 4px rgba(16,24,40,0.07), inset 0 0 0 1px rgb(240,241,244)", padding: "8px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "5px", flexShrink: "0", alignItems: s.center ? "center" : undefined }}>
                          {s.blocks.map((bk, i) => (
                            <div key={i} style={bk} />
                          ))}
                        </div>
                      ))}
                      <div style={{ width: "74px", height: "116px", borderRadius: "9px", border: "1px dashed rgb(225,228,234)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px", flexShrink: "0" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.8">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        <span style={{ fontSize: "10px", fontWeight: "600", color: "rgb(153,160,174)" }}>Add</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
        {v.isScreens && (
          <>
            <div style={{ padding: "28px 32px 100px 32px", display: "flex", gap: "40px", alignItems: "flex-start" }}>
              {v.boardScreens.map((sc, i) => (
                <div key={i} style={{ marginTop: sc.marginTop }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                    <span style={{ fontSize: "12.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>{sc.title}</span>
                    <span style={{ fontSize: "11px", fontWeight: "500", color: "rgb(153,160,174)" }}>{sc.meta}</span>
                  </div>
                  <div style={{ width: "318px", background: "#fff", borderRadius: "18px", boxShadow: "0 6px 24px rgba(16,24,40,0.07), inset 0 0 0 1px rgb(240,241,244)", padding: "15px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", fontWeight: "600", color: "rgb(153,160,174)" }}>
                      <span>9:41</span>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <span style={{ width: "14px", height: "8px", borderRadius: "2px", background: "rgb(203,208,219)" }} />
                        <span style={{ width: "20px", height: "9px", borderRadius: "2px", boxShadow: "inset 0 0 0 1px rgb(203,208,219)" }} />
                      </span>
                    </div>
                    <div style={{ fontFamily: JAKARTA, fontSize: "17px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.016em" }}>
                      {sc.heading}
                    </div>
                    {sc.blocks.map((bl, i) => (
                      <div key={i} style={bl.style}>
                        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "10px" }}>
                          <div style={{ minWidth: "0" }}>
                            <div style={{ fontSize: "10.5px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(153,160,174)" }}>
                              Section
                            </div>
                            <div style={{ fontSize: "14px", fontWeight: "600", color: "rgb(14,18,27)", marginTop: "3px", letterSpacing: "-0.006em" }}>
                              {bl.name}
                            </div>
                          </div>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.9" style={{ flexShrink: "0", marginTop: "6px" }}>
                            <path d="M6 9.5l6 6 6-6" />
                          </svg>
                        </div>
                        {bl.open && (
                          <>
                            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid rgb(240,241,244)" }}>
                              <div>
                                <div style={{ fontSize: "10.5px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(153,160,174)" }}>
                                  Purpose
                                </div>
                                <div style={{ fontSize: "13px", fontWeight: "500", color: "rgb(14,18,27)", lineHeight: "1.55", marginTop: "4px", textWrap: "pretty" }}>
                                  {bl.purpose}
                                </div>
                              </div>
                              <div>
                                <div style={{ fontSize: "10.5px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(153,160,174)" }}>
                                  IA components
                                </div>
                                <div style={{ fontSize: "13px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.55", marginTop: "4px", textWrap: "pretty" }}>
                                  {bl.ia}
                                </div>
                              </div>
                              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(82,88,102)", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", borderRadius: "100px", padding: "6px 13px", background: "#fff" }}>
                                  Rewrite
                                </span>
                                <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(82,88,102)", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", borderRadius: "100px", padding: "6px 13px", background: "#fff" }}>
                                  Remove
                                </span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        <div style={{ position: "sticky", bottom: "0", left: "0", padding: "0 32px 20px 32px", display: "flex", justifyContent: "center", pointerEvents: "none" }}>
          <div style={{ width: "100%", maxWidth: "660px", background: "#fff", borderRadius: "14px", boxShadow: "0 14px 34px rgba(16,24,40,0.14), inset 0 0 0 1px rgb(240,241,244)", padding: "8px 8px 8px 16px", display: "flex", alignItems: "center", gap: "12px", pointerEvents: "auto" }}>
            <span style={{ width: "24px", height: "24px", borderRadius: "8px", background: "rgb(14,18,27)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                <path d="M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5z" />
              </svg>
            </span>
            <span style={{ flex: "1", fontSize: "13.5px", fontWeight: "500", color: "rgb(153,160,174)" }}>{v.boardPrompt}</span>
            <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(153,160,174)", background: "rgb(249,250,252)", borderRadius: "6px", padding: "4px 8px" }}>
              ⌘K
            </span>
            <div style={{ width: "32px", height: "32px", borderRadius: "100px", background: "rgb(51,92,255)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                <path d="M12 19V5" />
                <path d="M6 11l6-6 6 6" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
