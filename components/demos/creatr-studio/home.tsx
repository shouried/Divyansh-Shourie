import { JAKARTA, type Hot, type View } from "./model";

const STARTER_ICONS = {
  spark: <path d="M12 3.5l1.7 4.8L18.5 10l-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5z" />,
  plus: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      <path d="M8 12h8M12 8v8" />
    </>
  ),
  doc: (
    <>
      <path d="M6.5 3h8L18 6.5V21h-11.5V3z" />
      <path d="M14.5 3v3.5H18" />
    </>
  ),
};

/** New build: one prompt, three ways in. */
export function Home({ v, hot }: { v: View; hot: Hot }) {
  return (
    <div style={{ background: "#fff", borderRadius: "24px", boxShadow: "0 0 20px rgba(0,0,0,0.03)", boxSizing: "border-box", padding: "30px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "52px", height: "892px" }}>
      <div style={{ width: "100%", maxWidth: "700px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <div style={{ width: "60px", height: "60px", borderRadius: "17px", background: "linear-gradient(160deg, #ffffff 0%, #f4f5f7 55%, #e9eaee 100%)", boxShadow: "0 6px 18px rgba(16,24,40,0.10), inset 0 0 0 1px rgba(16,24,40,0.05)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: JAKARTA, fontSize: "29px", fontWeight: "700", color: "rgb(14,18,27)", letterSpacing: "-0.045em", lineHeight: "1" }}>
            Cr
          </span>
        </div>
        <div style={{ fontFamily: JAKARTA, fontSize: "36px", fontWeight: "600", color: "rgb(14,18,27)", textAlign: "center", letterSpacing: "-0.03em", lineHeight: "1.15" }}>
          What are we building, Divyansh?
        </div>
        <div style={{ fontSize: "16px", fontWeight: "500", color: "rgb(82,88,102)", textAlign: "center", lineHeight: "1.55", maxWidth: "520px", textWrap: "pretty" }}>
          Describe the idea once. Creatr carries it from requirements to flows to designs in a single thread.
        </div>
      </div>
      <div style={{ width: "100%", maxWidth: "760px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "12px" }}>
          {v.starters.map((c, i) => (
            <div key={i} style={{ borderRadius: 16, boxShadow: "inset 0 0 0 1px rgb(240,241,244)", padding: 16, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14, background: "#fff" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={c.iconBox}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={c.iconFg} strokeWidth="1.7">
                    {STARTER_ICONS[c.icon]}
                  </svg>
                </span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgb(203,208,219)" strokeWidth="1.8">
                  <path d="M5 12h13" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: JAKARTA, fontSize: "15px", fontWeight: "600", color: "rgb(14,18,27)", letterSpacing: "-0.012em" }}>
                  {c.title}
                </div>
                <div style={{ fontSize: "13px", fontWeight: "500", color: "rgb(82,88,102)", marginTop: "3px", lineHeight: "1.45", textWrap: "pretty" }}>
                  {c.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ width: "100%", maxWidth: "760px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ borderRadius: "18px", boxShadow: "inset 0 0 0 1px rgb(225,228,234)", padding: "20px", display: "flex", flexDirection: "column", gap: "26px" }}>
          <span style={{ fontSize: "16px", fontWeight: "500", color: "rgb(153,160,174)", lineHeight: "1.55" }}>
            A fitness app that builds workout and nutrition plans people actually stick to …
          </span>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ display: "flex", gap: "2px", borderRadius: "100px", background: "rgb(249,250,252)", padding: "3px" }}>
                <span style={v.pipeStyle.full}>Idea → designs</span>
                <span style={v.pipeStyle.prd}>PRD only</span>
              </div>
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
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "12px", fontWeight: "500", color: "rgb(153,160,174)" }}>1 credit</span>
              <div {...hot("start")} style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgb(51,92,255)", color: "#fff", borderRadius: "100px", padding: "9px 16px", fontSize: "13.5px", fontWeight: "500" }}>
                Start build
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9">
                  <path d="M5 12h13" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0 4px" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(153,160,174)" strokeWidth="1.7">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 11v5.5" />
            <circle cx="12" cy="8" r="0.8" fill="rgb(153,160,174)" />
          </svg>
          <span style={{ fontSize: "12.5px", fontWeight: "500", color: "rgb(153,160,174)" }}>{v.hintLine}</span>
        </div>
      </div>
    </div>
  );
}
