import { JAKARTA, type Hot, type View } from "./model";

/** The PRD, open at section seven. */
export function Doc({ v, hot }: { v: View; hot: Hot }) {
  return (
    <div style={{ background: "#fff", borderRadius: "24px", boxShadow: "0 0 20px rgba(0,0,0,0.03)", boxSizing: "border-box", display: "flex", height: "892px", overflow: "hidden" }}>
      <div style={{ width: "230px", flexShrink: "0", borderRight: "1px solid rgb(240,241,244)", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "18px 18px 12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", color: "rgb(153,160,174)", textTransform: "uppercase" }}>
            Sections
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.8">
            <path d="M14 6l-6 6 6 6" />
          </svg>
        </div>
        <div style={{ flex: "1", minHeight: "0", overflowY: "hidden", padding: "0 10px 12px 10px", display: "flex", flexDirection: "column", gap: "2px" }}>
          {v.sections.map((sec, i) => (
            <div key={i} style={sec.style}>
              <span style={{ width: "16px", flexShrink: "0", fontSize: "11px", fontWeight: "600", color: sec.num, fontVariantNumeric: "tabular-nums" }}>
                {sec.i}
              </span>
              <span style={{ flex: "1", fontSize: "13px", fontWeight: "500", color: sec.color, lineHeight: "1.4", textWrap: "pretty" }}>
                {sec.label}
              </span>
            </div>
          ))}
        </div>
        <div style={{ padding: "14px 16px", borderTop: "1px solid rgb(240,241,244)", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgb(51,92,255)", flexShrink: "0" }} />
          <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)", lineHeight: "1.4" }}>Reviewing section 7 of 8</span>
        </div>
      </div>
      <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "15px 28px", borderBottom: "1px solid rgb(240,241,244)" }}>
          <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase", color: "rgb(153,160,174)" }}>
            Section 07
          </span>
          <span style={{ flex: "1", height: "3px", borderRadius: "3px", background: "rgb(240,241,244)" }}>
            <span style={{ display: "block", height: "3px", width: "87%", borderRadius: "3px", background: "rgb(14,18,27)" }} />
          </span>
          <span style={{ fontSize: "13px", fontWeight: "500", color: "rgb(82,88,102)" }}>8 min read</span>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "34px", height: "34px", borderRadius: "10px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.7">
                <path d="M4 6h16v10H13l-3 3v-3H4V6z" />
              </svg>
            </div>
            <div style={{ width: "34px", height: "34px", borderRadius: "10px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.7">
                <path d="M12 4v12" />
                <path d="M8 12l4 4 4-4" />
                <path d="M4.5 19h15" />
              </svg>
            </div>
          </div>
          <div style={{ width: "1px", height: "22px", background: "rgb(240,241,244)" }} />
          <div style={{ borderRadius: "11px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", padding: "9px 15px", fontSize: "13px", fontWeight: "500", color: "rgb(82,88,102)", whiteSpace: "nowrap" }}>
            Back to thread
          </div>
          <div {...hot("approve")} style={{ display: "flex", alignItems: "center", gap: "7px", background: "rgb(14,18,27)", color: "#fff", borderRadius: "11px", padding: "9px 16px", fontSize: "13px", fontWeight: "500", whiteSpace: "nowrap" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4">
              <path d="M5 12.5l4.5 4.5L19 7" />
            </svg>
            Approve &amp; continue
          </div>
        </div>
        <div style={{ flex: "1", minHeight: "0", overflowY: "hidden", padding: "48px 64px 110px 64px" }}>
          <div style={{ maxWidth: "620px", margin: "0 auto", display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "rgb(153,160,174)" }}>
              Section seven
            </div>
            <h1 style={{ margin: "14px 0 0 0", fontFamily: JAKARTA, fontSize: "36px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.03em", lineHeight: "1.15" }}>
              Launch &amp; go-to-market strategy
            </h1>
            <p style={{ margin: "18px 0 0 0", fontSize: "17px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.7", textWrap: "pretty" }}>
              Three levers carry the launch: personalisation that proves value inside week one, community that earns the day-three return, and evidence that the plans actually work.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "26px", padding: "14px 0", borderTop: "1px solid rgb(240,241,244)", borderBottom: "1px solid rgb(240,241,244)" }}>
              <div style={{ width: "26px", height: "26px", borderRadius: "999px", background: "rgb(14,18,27)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: JAKARTA, fontSize: "11px", fontWeight: "600", flexShrink: "0", letterSpacing: "0" }}>
                D
              </div>
              <span style={{ fontSize: "13px", fontWeight: "500", color: "rgb(82,88,102)" }}>Drafted by Creatr · edited by Divyansh</span>
              <span style={{ flex: "1" }} />
              <span style={{ fontSize: "13px", fontWeight: "500", color: "rgb(153,160,174)" }}>Updated 2 min ago</span>
            </div>
            <h2 style={{ margin: "44px 0 0 0", fontFamily: JAKARTA, fontSize: "21px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.018em" }}>
              7.1 &nbsp;Positioning levers
            </h2>
            <p style={{ margin: "14px 0 0 0", fontSize: "16px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.8", textWrap: "pretty" }}>
              Each lever owns a stage of the first month. They are sequenced, not parallel: the community surface only matters once a plan already exists to talk about.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "26px" }}>
              <div style={{ display: "flex", gap: "18px" }}>
                <span style={{ width: "2px", flexShrink: "0", background: "rgb(14,18,27)", borderRadius: "2px" }} />
                <div>
                  <div style={{ fontSize: "15px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.008em" }}>AI personalisation</div>
                  <div style={{ fontSize: "15px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.7", marginTop: "5px", textWrap: "pretty" }}>
                    Workout and nutrition plans generated from goals, history and wearable data, adjusted weekly.
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "18px" }}>
                <span style={{ width: "2px", flexShrink: "0", background: "rgb(225,228,234)", borderRadius: "2px" }} />
                <div>
                  <div style={{ fontSize: "15px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.008em" }}>
                    Community engagement
                  </div>
                  <div style={{ fontSize: "15px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.7", marginTop: "5px", textWrap: "pretty" }}>
                    Challenges and shared progress that give a new member a reason to open the app on day three.
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "18px" }}>
                <span style={{ width: "2px", flexShrink: "0", background: "rgb(225,228,234)", borderRadius: "2px" }} />
                <div>
                  <div style={{ fontSize: "15px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.008em" }}>Success stories</div>
                  <div style={{ fontSize: "15px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.7", marginTop: "5px", textWrap: "pretty" }}>
                    Real member transformations, surfaced in onboarding and in paid acquisition creative.
                  </div>
                </div>
              </div>
            </div>
            <h2 style={{ margin: "48px 0 0 0", fontFamily: JAKARTA, fontSize: "21px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.018em" }}>
              7.2 &nbsp;Success metrics
            </h2>
            <p style={{ margin: "14px 0 0 0", fontSize: "16px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.8" }}>
              Targets for the first two quarters after general availability.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "1px", marginTop: "24px", background: "rgb(240,241,244)", borderRadius: "14px", overflow: "hidden" }}>
              {v.metrics.map((m, i) => (
                <div key={i} style={{ background: "#fff", padding: "18px 16px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={m.valueStyle}>{m.value}</span>
                  <span style={{ fontSize: "13px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.4" }}>{m.label}</span>
                  <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)" }}>{m.note}</span>
                </div>
              ))}
            </div>
            <h2 style={{ margin: "48px 0 0 0", fontFamily: JAKARTA, fontSize: "21px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.018em" }}>
              7.3 &nbsp;Timeline
            </h2>
            <div style={{ marginTop: "22px", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "grid", gridTemplateColumns: "120px minmax(0,1fr) 96px", gap: "16px", paddingBottom: "10px", borderBottom: "1px solid rgb(240,241,244)" }}>
                <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.07em", textTransform: "uppercase", color: "rgb(153,160,174)" }}>
                  Phase
                </span>
                <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.07em", textTransform: "uppercase", color: "rgb(153,160,174)" }}>
                  Jun – Nov
                </span>
                <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "0.07em", textTransform: "uppercase", color: "rgb(153,160,174)", textAlign: "right" }}>
                  Owner
                </span>
              </div>
              {v.phases.map((ph, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "120px minmax(0,1fr) 96px", gap: "16px", alignItems: "center", padding: "16px 0", borderBottom: "1px solid rgb(240,241,244)" }}>
                  <span style={{ fontSize: "14px", fontWeight: "600", color: "rgb(14,18,27)" }}>{ph.label}</span>
                  <span style={{ height: "10px", borderRadius: "5px", background: "rgb(249,250,252)", position: "relative" }}>
                    <span style={ph.bar} />
                  </span>
                  <span style={{ fontSize: "13px", fontWeight: "500", color: "rgb(82,88,102)", textAlign: "right" }}>{ph.owner}</span>
                </div>
              ))}
            </div>
            <p style={{ margin: "12px 0 0 0", fontSize: "13px", fontWeight: "500", color: "rgb(153,160,174)" }}>
              Estimate: phases shift with market feedback and product readiness.
            </p>
            <h2 style={{ margin: "48px 0 0 0", fontFamily: JAKARTA, fontSize: "21px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.018em" }}>
              7.4 &nbsp;Conclusion
            </h2>
            <p style={{ margin: "14px 0 0 0", fontSize: "16px", fontWeight: "500", color: "rgb(82,88,102)", lineHeight: "1.8", textWrap: "pretty" }}>
              The plan is deliberately narrow: win week one with personalisation, hold month one with community, prove the outcome with real stories. 
              <span style={{ color: "rgb(14,18,27)", fontWeight: "600", background: "rgb(235,241,255)", boxShadow: "0 0 0 3px rgb(235,241,255)" }}>
                Focus on the target user profile
              </span>
               before broadening acquisition spend.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "44px", paddingTop: "22px", borderTop: "1px solid rgb(240,241,244)" }}>
              <span style={{ fontSize: "13px", fontWeight: "500", color: "rgb(153,160,174)" }}>End of section 07</span>
              <span style={{ flex: "1" }} />
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "500", color: "rgb(51,92,255)" }}>
                Next: Success metrics
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgb(51,92,255)" strokeWidth="1.9">
                  <path d="M5 12h13" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: "50%", bottom: "22px", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: "2px", background: "#fff", borderRadius: "14px", padding: "6px", boxShadow: "0 14px 34px rgba(16,24,40,0.16), inset 0 0 0 1px rgb(240,241,244)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "7px", padding: "8px 12px", borderRadius: "10px", fontSize: "13px", fontWeight: "500", color: "rgb(14,18,27)" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.7">
              <path d="M4 18l12-12 4 4L8 22H4v-4z" />
            </svg>
            Highlight
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "7px", padding: "8px 12px", borderRadius: "10px", fontSize: "13px", fontWeight: "500", color: "rgb(14,18,27)" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(82,88,102)" strokeWidth="1.7">
              <path d="M4 6h16v10H13l-3 3v-3H4V6z" />
            </svg>
            Comment
          </div>
          <div style={{ width: "1px", height: "18px", background: "rgb(240,241,244)", margin: "0 5px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "7px", padding: "8px 14px", borderRadius: "10px", fontSize: "13px", fontWeight: "600", color: "#fff", background: "rgb(51,92,255)" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
              <path d="M12 4l1.4 4L17.5 9.5 13.4 11 12 15l-1.4-4L6.5 9.5 10.6 8 12 4z" />
            </svg>
            Rewrite with Creatr
          </div>
        </div>
      </div>
    </div>
  );
}
