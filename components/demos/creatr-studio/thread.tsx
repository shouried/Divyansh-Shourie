import { BLUE, JAKARTA, type Hot, type View } from "./model";
import { ThinkBrief, ThinkFeats, ThinkPrd, type Load } from "./loading";

/**
 * The thread: the brief, the drafted PRD and the feature pick, one
 * conversation. While Creatr is `think`ing, the newest reply is a thinking
 * block; when it lands it rises in.
 */
export function Thread({ v, hot, think, beat = 0 }: { v: View; hot: Hot; think?: Load; beat?: number }) {
  return (
    <div style={{ background: "#fff", borderRadius: "24px", boxShadow: "0 0 20px rgba(0,0,0,0.03)", boxSizing: "border-box", display: "flex", flexDirection: "column", height: "892px", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "15px 24px", borderBottom: "1px solid rgb(240,241,244)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ width: "28px", height: "28px", borderRadius: "9px", background: "rgb(14,18,27)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
              <path d="M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5z" />
            </svg>
          </span>
          <span style={{ fontSize: "15px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.008em" }}>Fitness tracking app</span>
          <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(82,88,102)", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", borderRadius: "100px", padding: "3px 9px" }}>
            {v.stageBadge}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {v.pipeline.map((p, i) => (
              <span key={i} style={p.style}>{p.label}</span>
            ))}
          </div>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.7">
            <circle cx="12" cy="6" r="1.4" />
            <circle cx="12" cy="12" r="1.4" />
            <circle cx="12" cy="18" r="1.4" />
          </svg>
        </div>
      </div>
      <div data-thread-scroll="1" style={{ flex: "1", minHeight: "0", overflowY: "hidden", padding: "26px 28px 22px 28px" }}>
        <div style={{ maxWidth: "840px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ maxWidth: "540px", background: "rgb(249,250,252)", borderRadius: "16px 16px 6px 16px", padding: "14px 18px", fontSize: "14.5px", fontWeight: "500", lineHeight: "1.6", color: "rgb(14,18,27)", textWrap: "pretty" }}>
              A fitness app that builds workout and nutrition plans people actually stick to. Wearable sync, community challenges, weekly insights.
            </div>
          </div>
          {think === "brief" ? (
            <ThinkBrief />
          ) : (
          <div className="proto-fade-up" style={{ display: "flex", gap: "14px" }}>
            <span style={{ width: "30px", height: "30px", borderRadius: "10px", background: "rgb(14,18,27)", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
                <path d="M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5z" />
              </svg>
            </span>
            <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ fontSize: "14.5px", fontWeight: "500", color: "rgb(14,18,27)", lineHeight: "1.65", textWrap: "pretty" }}>
                {"Solid start. Three answers will change the document most. Confirm them and I'll draft it."}
              </div>
              <div style={{ borderRadius: "18px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "13px 18px", borderBottom: "1px solid rgb(240,241,244)" }}>
                  <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(153,160,174)" }}>
                    Brief
                  </span>
                  <span style={{ flex: "1" }} />
                  <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(82,88,102)", fontVariantNumeric: "tabular-nums" }}>
                    {v.briefProgress}
                  </span>
                </div>
                <div style={{ padding: "22px", display: "flex", flexDirection: "column", gap: "26px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ fontSize: "13px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.006em" }}>
                      Who is it mainly for?
                    </div>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {v.segments.map((sg, i) => (
                        <div key={i} style={sg.style}>{sg.label}</div>
                      ))}
                    </div>
                  </div>
                  <div style={{ height: "1px", background: "rgb(240,241,244)" }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ fontSize: "13px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.006em" }}>
                      How deep should the document go?
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      {v.depths.map((d, i) => (
                        <div key={i} style={d.style}>
                          <span style={{ fontSize: "13.5px", fontWeight: "600" }}>{d.label}</span>
                          <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)" }}>{d.sub}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ height: "1px", background: "rgb(240,241,244)" }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ fontSize: "13px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.006em" }}>
                      Anything I should read first?
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", borderRadius: "12px", border: "1.5px dashed rgb(222,226,233)", padding: "13px 14px" }}>
                      <span style={{ width: "32px", height: "32px", borderRadius: "9px", background: "rgb(249,250,252)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.8">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                      <div style={{ flex: "1", minWidth: "0" }}>
                        <div style={{ fontSize: "13.5px", fontWeight: "500", color: "rgb(14,18,27)" }}>Attach a doc, deck or research note</div>
                        <div style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)", marginTop: "1px" }}>
                          Optional · PDF, DOCX or a link
                        </div>
                      </div>
                      <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(51,92,255)" }}>Upload</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "13px", fontWeight: "500", color: "rgb(51,92,255)" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(51,92,255)" strokeWidth="1.9">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      Add a PRD template to match your house style
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", padding: "13px 18px", borderTop: "1px solid rgb(240,241,244)" }}>
                  <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)" }}>Drafting uses 1 of 60 remaining credits.</span>
                  <div {...hot("draft")} style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgb(51,92,255)", color: "#fff", borderRadius: "100px", padding: "10px 18px", fontSize: "13.5px", fontWeight: "500" }}>
                    Draft the PRD
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9">
                      <path d="M5 12h13" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          )}
          {v.isPrdReady && (
            <>
              <div className="proto-fade-up" style={{ display: "flex", justifyContent: "flex-end" }}>
                <div style={{ background: "rgb(249,250,252)", borderRadius: "16px 16px 6px 16px", padding: "12px 18px", fontSize: "14.5px", fontWeight: "500", color: "rgb(14,18,27)" }}>
                  Go ahead.
                </div>
              </div>
              {think === "prd" ? (
                <ThinkPrd beat={beat} />
              ) : (
              <div className="proto-fade-up" style={{ display: "flex", gap: "14px" }}>
                <span style={{ width: "30px", height: "30px", borderRadius: "10px", background: "rgb(14,18,27)", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
                    <path d="M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5z" />
                  </svg>
                </span>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div style={{ fontSize: "14.5px", fontWeight: "500", color: "rgb(14,18,27)", lineHeight: "1.65" }}>
                    Drafted in 38 seconds: eight sections at balanced depth. Skim it and tell me what to change.
                  </div>
                  <div style={{ borderRadius: "18px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", padding: "20px", display: "flex", gap: "20px", alignItems: "flex-start" }}>
                    <div style={{ width: "96px", flexShrink: "0", borderRadius: "10px", background: "rgb(249,250,252)", padding: "12px 10px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "5px" }}>
                      <div style={{ height: "6px", width: "70%", borderRadius: "3px", background: "rgb(14,18,27)" }} />
                      <div style={{ height: "4px", borderRadius: "2px", background: "rgb(225,228,234)" }} />
                      <div style={{ height: "4px", width: "82%", borderRadius: "2px", background: "rgb(225,228,234)" }} />
                      <div style={{ height: "4px", borderRadius: "2px", background: "rgb(225,228,234)" }} />
                      <div style={{ height: "4px", width: "54%", borderRadius: "2px", background: "rgb(225,228,234)" }} />
                      <div style={{ height: "24px", borderRadius: "5px", background: "#fff", marginTop: "4px" }} />
                      <div style={{ height: "4px", width: "66%", borderRadius: "2px", background: "rgb(225,228,234)" }} />
                      <div style={{ height: "4px", width: "40%", borderRadius: "2px", background: "rgb(51,92,255)" }} />
                    </div>
                    <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
                      <div>
                        <div style={{ fontFamily: JAKARTA, fontSize: "17px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.014em" }}>
                          Fitness tracking application · PRD v0.3
                        </div>
                        <div style={{ fontSize: "12.5px", fontWeight: "500", color: "rgb(153,160,174)", marginTop: "4px" }}>
                          8 sections · balanced depth · 8 min read
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div {...hot("open-doc")} style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgb(14,18,27)", color: "#fff", borderRadius: "100px", padding: "10px 18px", fontSize: "13.5px", fontWeight: "500" }}>
                          Open document
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9">
                            <path d="M7 17L17 7" />
                            <path d="M9 7h8v8" />
                          </svg>
                        </div>
                        <div style={{ borderRadius: "100px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", color: "rgb(14,18,27)", padding: "10px 18px", fontSize: "13.5px", fontWeight: "500" }}>
                          Approve &amp; pick features
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              )}
            </>
          )}
          {v.isFeatures && (
            <>
              <div className="proto-fade-up" style={{ display: "flex", justifyContent: "flex-end" }}>
                <div style={{ background: "rgb(249,250,252)", borderRadius: "16px 16px 6px 16px", padding: "12px 18px", fontSize: "14.5px", fontWeight: "500", color: "rgb(14,18,27)" }}>
                  {"Approved, let's wireframe."}
                </div>
              </div>
              {think === "feats" ? (
                <ThinkFeats />
              ) : (
              <div className="proto-fade-up" style={{ display: "flex", gap: "14px" }}>
                <span style={{ width: "30px", height: "30px", borderRadius: "10px", background: "rgb(14,18,27)", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
                    <path d="M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5z" />
                  </svg>
                </span>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ fontSize: "14.5px", fontWeight: "500", color: "rgb(14,18,27)", lineHeight: "1.65" }}>
                    Four features came out of section 6. Your trial covers two, so pick the pair you want screens for.
                  </div>
                  {v.feats.map((f, i) => (
                    <div key={i} style={f.card}>
                      <div style={f.box}>
                        {f.checked && (
                          <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4">
                              <path d="M5 12.5l4.5 4.5L19 7" />
                            </svg>
                          </>
                        )}
                      </div>
                      <div style={{ flex: "1", minWidth: "0" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span style={{ fontFamily: JAKARTA, fontSize: "15.5px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.012em" }}>
                            {f.title}
                          </span>
                          <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(82,88,102)", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", borderRadius: "100px", padding: "2px 8px", background: "#fff" }}>
                            {f.effort}
                          </span>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "6px 24px", marginTop: "10px" }}>
                          {f.bullets.map((b, i) => (
                            <span key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "13px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.5" }}>
                              <span style={{ width: "4px", height: "4px", borderRadius: "100px", background: "rgb(203,208,219)", marginTop: "7px", flexShrink: "0" }} />
                              <span style={{ textWrap: "pretty" }}>{b}</span>
                            </span>
                          ))}
                        </div>
                        <div style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)", marginTop: "10px" }}>{f.meta}</div>
                      </div>
                      <div style={{ display: "flex", gap: "6px", flexShrink: "0" }}>
                        <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#fff", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.8">
                            <path d="M4.5 19.5l3.5-.9 8.5-8.5-2.6-2.6-8.5 8.5-.9 3.5z" />
                          </svg>
                        </div>
                        <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#fff", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.8">
                            <path d="M5 7h14" />
                            <path d="M7 7l1 13h8l1-13" />
                            <path d="M10 4h4" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", borderRadius: "14px", background: "rgb(249,250,252)", padding: "13px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "13.5px", fontWeight: "600", color: "rgb(14,18,27)" }}>{v.countLabel}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, borderRadius: 100, padding: "3px 9px", color: BLUE, background: "rgb(235,241,255)" }}>Ready</span>
                    </div>
                    <div {...hot("wireframe")} style={{ display: "flex", alignItems: "center", gap: 8, borderRadius: 100, padding: "11px 20px", fontSize: 13.5, fontWeight: 500, background: BLUE, color: "#fff" }}>
                      Create wireframes
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9">
                        <path d="M5 12h13" />
                        <path d="M13 6l6 6-6 6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              )}
            </>
          )}
        </div>
      </div>
      <div style={{ padding: "14px 28px 18px 28px", borderTop: "1px solid rgb(240,241,244)" }}>
        <div style={{ maxWidth: "840px", margin: "0 auto", borderRadius: "14px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", padding: "13px 14px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <span style={{ fontSize: "14.5px", fontWeight: "500", color: "rgb(153,160,174)" }}>{v.composerHint}</span>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "11px", fontWeight: "600", color: "rgb(82,88,102)", background: "rgb(249,250,252)", borderRadius: "100px", padding: "6px 12px" }}>
                {v.stageBadge}
              </span>
              <div style={{ width: "1px", height: "18px", background: "rgb(240,241,244)" }} />
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.7">
                <path d="M9 15l6-6" />
                <path d="M8 12L5.5 14.5a3 3 0 0 0 4.2 4.2L12 16.5" />
                <path d="M16 12l2.5-2.5a3 3 0 0 0-4.2-4.2L12 7.5" />
              </svg>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.7">
                <path d="M6.5 3h8L18 6.5V21h-11.5V3z" />
                <path d="M14.5 3v3.5H18" />
              </svg>
            </div>
            <div style={{ width: "34px", height: "34px", borderRadius: "100px", background: "rgb(51,92,255)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9">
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
