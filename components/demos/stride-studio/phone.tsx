/* eslint-disable @next/next/no-img-element -- the design file's own fixed-size assets, drawn at its pixel sizes */
import type { View, Hot } from "./model";
import { HOURS, INTER, OUTFIT, SYMBOLS } from "./model";

/**
 * The phone, 375 × 812, ported from the design file's mobile frame. Every
 * surface is here; the view model decides which one shows and how the
 * sheet, the photos and the onboarding bar sit for it. Only elements marked
 * with `hot()` respond, one per step.
 */
export function Phone({ v, hot }: { v: View; hot: Hot }) {
  return (
    <>
    {v.isMobile && (
      <>
        <div style={{ position: "relative", width: "375px", height: "812px", overflow: "hidden", background: "#0A0A0C", borderRadius: "0", boxShadow: "0 30px 90px rgba(10,13,18,0.22)" }}>
          <div style={v.photoA} />
          <div style={v.photoB} />
          <div style={v.mLogo}>
            <img src="/work/stride/proto/mark.svg" alt="Stride" style={{ width: "55px", height: "32px", filter: "brightness(0) invert(1)" }} />
            <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "30px", lineHeight: "24px", letterSpacing: "-0.02em", color: "#FFFFFF" }}>
              Stride
            </span>
          </div>
          <div style={v.mHero}>
            <div style={{ width: "327px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }}>
              <span style={{ alignSelf: "stretch", fontFamily: OUTFIT, fontWeight: "500", fontSize: "34px", lineHeight: "40px", letterSpacing: "-0.02em", color: "#FFFFFF" }}>
                “I use Stride to kick start every project”
              </span>
              <span style={{ alignSelf: "stretch", fontFamily: OUTFIT, fontWeight: "400", fontSize: "18px", lineHeight: "19px", color: "#FFFFFF", whiteSpace: "pre-line" }}>
                {"Catilyn King\nLead Designer, CentralApp"}
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "row", gap: "10px", alignItems: "center", marginTop: "56px" }}>
              <div style={v.dot0} />
              <div style={v.dot1} />
              <div style={v.dot2} />
            </div>
          </div>
          {v.showTiles && (
            <>
              <div style={{ position: "absolute", left: "24px", top: "120px", width: "327px", height: "113px", pointerEvents: "none", animation: "sp-tileIn .7s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".1s" }}>
                <img src="/work/stride/proto/overlay16.png" alt="" style={{ width: "327px", height: "113px", objectFit: "contain" }} />
              </div>
              <div style={{ position: "absolute", left: "322px", top: "23px", width: "24px", height: "24px", color: "#FFFFFF", animation: "sp-fadeIn .4s both", animationDelay: ".3s" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ position: "absolute", left: "4px", top: "4px" }}>
                  <path d="M2 2 14 14M14 2 2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </>
          )}
          {/* sheet */}
          <div style={v.sheet}>
            <div style={v.leave}>
              {v.isWelcome && (
                <>
                  <div style={{ position: "absolute", left: "0", top: "32px", width: "375px", display: "flex", flexDirection: "column", gap: "32px", alignItems: "center" }}>
                    <div style={{ width: "327px", display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both" }}>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "24px", lineHeight: "28px", textAlign: "center", color: "#181D27" }}>
                        Welcome to Stride
                      </span>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "16px", lineHeight: "24px", textAlign: "center", color: "#535862" }}>
                        Start your 30-day free trial.
                      </span>
                    </div>
                    <div style={{ width: "327px", display: "flex", flexDirection: "column", gap: "16px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".07s" }}>
                      <div style={{ height: "48px", borderRadius: "99px", background: "#0A0A0C", boxShadow: "inset 0 0 0 1px rgba(10,13,18,0.18), 0 1px 2px 0 rgba(10,13,18,0.05)", display: "flex", gap: "6px", padding: "12px 16px", justifyContent: "center", alignItems: "center", boxSizing: "border-box", transition: "transform .18s cubic-bezier(.2,.8,.2,1), box-shadow .18s" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "24px", color: "#FFFFFF" }}>
                          Get started
                        </span>
                      </div>
                      <div {...hot("google")} style={{ height: "48px", borderRadius: "99px", background: "#FFFFFF", boxShadow: "inset 0 0 0 1px #D5D7DA, 0 1px 2px 0 rgba(10,13,18,0.05)", display: "flex", gap: "12px", padding: "12px 16px", justifyContent: "center", alignItems: "center", boxSizing: "border-box", transition: "transform .18s cubic-bezier(.2,.8,.2,1), box-shadow .18s" }}>
                        <svg width="24" height="24" viewBox="0 0 48 48" style={{ flexShrink: "0" }}>
                          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                        </svg>
                        <span style={{ fontFamily: INTER, fontWeight: "500", fontSize: "16px", lineHeight: "24px", color: "#414651" }}>
                          Continue with Google
                        </span>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "row", gap: "4px", justifyContent: "center", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".13s" }}>
                      <span style={{ fontFamily: INTER, fontWeight: "400", fontSize: "14px", lineHeight: "20px", color: "#535862" }}>
                        Already have an account?
                      </span>
                      <span style={{ fontFamily: INTER, fontWeight: "500", fontSize: "14px", lineHeight: "20px", color: "#0A0A0C" }}>
                        Log in
                      </span>
                    </div>
                  </div>
                </>
              )}
              {v.isType && (
                <>
                  <div style={{ position: "absolute", left: "0", top: "48px", width: "375px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }}>
                    <div style={{ width: "327px", display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both" }}>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "24px", lineHeight: "28px", textAlign: "center", color: "#181D27" }}>
                        Choose an account type
                      </span>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "16px", lineHeight: "24px", textAlign: "center", color: "#535862" }}>
                        Start your 30-day free trial.
                      </span>
                    </div>
                    <div style={{ width: "327px", display: "flex", flexDirection: "column", gap: "24px", marginTop: "24px" }}>
                      <div style={v.cardA}>
                        <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#F9F9FA", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <img src="/work/stride/proto/ic-tools.svg" alt="" style={{ width: "25.5px", height: "25.5px" }} />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "20px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                            Build from scratch
                          </span>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "12px", lineHeight: "14px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                            Answer a couple of questions to build it
                          </span>
                        </div>
                      </div>
                      <div style={v.cardB}>
                        <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#F9F9FA", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <img src="/work/stride/proto/ic-import.svg" alt="" style={{ width: "26.7px", height: "26.7px" }} />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "20px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                            Import profile from Google
                          </span>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "12px", lineHeight: "14px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                            Get all the details from your business profile
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div {...hot("create")} style={{ position: "absolute", left: "24px", bottom: "40px", width: "327px", height: "48px", borderRadius: "99px", background: "#0A0A0C", boxShadow: "inset 0 0 0 1px rgba(10,13,18,0.18), 0 1px 2px 0 rgba(10,13,18,0.05)", display: "flex", justifyContent: "center", alignItems: "center", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".16s", transition: "transform .18s, box-shadow .18s" }}>
                    <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "24px", color: "#FFFFFF" }}>
                      Create account
                    </span>
                  </div>
                </>
              )}
              {v.isOb1 && (
                <>
                  <div style={{ position: "absolute", left: "24px", top: "88px", width: "327px", display: "flex", flexDirection: "column", gap: "32px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both" }}>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "24px", lineHeight: "100%", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                        Tell us a bit about you
                      </span>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "16px", lineHeight: "20px", color: "#414143" }}>
                        That will help us better account setup for you
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".06s" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "22px", color: "#414143" }}>
                          Business name
                        </span>
                        <input value="Alex Bistro" readOnly style={{ height: "48px", borderRadius: "8px", background: "#FFFFFF", border: "none", outline: "none", padding: "0 14px", boxSizing: "border-box", fontSize: "16px", fontWeight: "400", letterSpacing: "0.01em", color: "#0A0A0C", transition: "box-shadow .2s" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".12s" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "22px", color: "#414143" }}>
                          Business Address
                        </span>
                        <input value="Brussels" readOnly style={{ height: "48px", borderRadius: "8px", background: "#FFFFFF", border: "none", outline: "none", padding: "0 14px", boxSizing: "border-box", fontSize: "16px", fontWeight: "400", letterSpacing: "0.01em", color: "#0A0A0C", transition: "box-shadow .2s" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", position: "relative", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".18s" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "22px", color: "#414143" }}>
                          Main Language
                        </span>
                        <div style={{ height: "48px", borderRadius: "8px", background: "#FFFFFF", display: "flex", gap: "10px", padding: "0 14px", alignItems: "center", boxSizing: "border-box" }}>
                          <span style={{ flexGrow: "1", fontFamily: OUTFIT, fontWeight: "400", fontSize: "16px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                            {v.lang}
                          </span>
                          <img src="/work/stride/proto/chevron-down.svg" alt="" style={v.chev} />
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
              {v.isOb2 && (
                <>
                  <div style={{ position: "absolute", left: "24px", top: "88px", width: "327px", display: "flex", flexDirection: "column", gap: "32px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both" }}>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "24px", lineHeight: "100%", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                        What is the primary purpose of your website?
                      </span>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "16px", lineHeight: "20px", color: "#414143" }}>
                        This will help us find you some starting ideas and examples
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".07s" }}>
                      <div style={{ display: "flex", flexDirection: "row", alignItems: "baseline", gap: "10px" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "22px", color: "#414143" }}>
                          Recommended
                        </span>
                        <span style={v.purposeHintM}>{v.purposeHint}</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "16px" }}>
                        {v.chipsM.map((c, i) => (
                          <div key={i} {...(c.label === "Restaurants" ? hot("chip") : {})} style={c.style}>
                            <span style={c.iconStyle} />
                            <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "14px", lineHeight: "100%", letterSpacing: "0.01em", color: "#1D1D1D" }}>
                              {c.label}
                            </span>
                            <span style={c.tick}>check</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".14s" }}>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "22px", color: "#414143" }}>
                        Don’t see what you’re looking for?
                      </span>
                      <input placeholder="Describe your site.." value="" readOnly tabIndex={-1} style={{ height: "48px", borderRadius: "8px", background: "#FFFFFF", border: "none", outline: "none", padding: "0 14px", boxSizing: "border-box", fontSize: "14px", fontWeight: "300", letterSpacing: "0.01em", color: "#0A0A0C", transition: "box-shadow .2s" }} />
                    </div>
                  </div>
                </>
              )}
              {v.isOb3 && (
                <>
                  <div style={{ position: "absolute", left: "24px", top: "88px", width: "327px", display: "flex", flexDirection: "column", gap: "32px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both" }}>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "24px", lineHeight: "100%", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                        How do you want to create your website?
                      </span>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "16px", lineHeight: "20px", color: "#414143" }}>
                        We’ll get you started with personalized recommendations based on your focus
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                      <div style={v.card3A}>
                        <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#F9F9FA", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <img src="/work/stride/proto/ic-biceps.svg" alt="" style={{ width: "26.2px", height: "26.2px" }} />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "20px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                            Do it yourself
                          </span>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "12px", lineHeight: "14px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                            Answer a couple of questions to build it
                          </span>
                        </div>
                      </div>
                      <div style={v.card3B}>
                        <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#F9F9FA", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <img src="/work/stride/proto/ic-support.svg" alt="" style={{ width: "31px", height: "31px" }} />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", lineHeight: "20px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                            Do it for me
                          </span>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "12px", lineHeight: "14px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                            Book a slot to connect with our expert
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
              {v.isFeat && (
                <>
                  <div style={{ position: "absolute", left: "0", top: "76px", width: "375px", height: "600px", overflowY: "auto", boxSizing: "border-box", padding: "8px 24px 24px" }}>
                    <div style={{ width: "327px", display: "flex", flexDirection: "column", gap: "20px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "24px", lineHeight: "28px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                          Add features to your site
                        </span>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "15px", lineHeight: "21px", color: "#414143" }}>
                          Pick the tools you want live on day one.
                        </span>
                        <div style={{ display: "flex", flexDirection: "row", gap: "6px", alignItems: "center", marginTop: "2px" }}>
                          <img src="/work/stride/proto/ic-ai.svg" alt="" style={{ width: "14px", height: "14px" }} />
                          <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "13px", color: "#717680" }}>
                            Recommended for “
                            <span style={{ fontWeight: "500", color: "#0A0A0C" }}>{v.pickedChip}</span>
                            ”
                          </span>
                        </div>
                      </div>
                      <div style={{ background: "#FFFFFF", borderRadius: "8px", padding: "0 16px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".07s" }}>
                        {v.featureRowsM.map((f, i) => (
                          <div key={i} style={f.row}>
                            <div style={f.tile}>
                              <span style={f.glyph}>{f.icon}</span>
                            </div>
                            <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "1px" }}>
                              <span style={f.title}>{f.name}</span>
                              <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "12px", lineHeight: "16px", color: "#717680" }}>
                                {f.sub}
                              </span>
                            </div>
                            <div style={f.check}>
                              <span style={f.checkInk}>check</span>
                            </div>
                          </div>
                        ))}
                        <div style={{ borderTop: "1px solid #F1F1F4", height: "48px", display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "13px", color: "#717680" }}>{v.featureCount}</span>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "13px", color: "#0A0A0C" }}>
                            {v.featureAllLabel}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "12px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".12s" }}>
                        <div style={{ display: "flex", flexDirection: "row", gap: "6px", alignItems: "center", alignSelf: "flex-start" }}>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "15px", color: "#0A0A0C" }}>Explore more features</span>
                          <span style={v.exploreChev}>expand_more</span>
                        </div>
                        <div style={v.exploreWrap}>
                          {v.extraChipsM.map((e, i) => (
                            <div key={i} style={e.style}>
                              <span style={e.glyph}>{e.icon}</span>
                              <span style={e.ink}>{e.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
              {v.isAction && (
                <>
                  <div style={{ position: "absolute", left: "0", top: "76px", width: "375px", height: "600px", overflowY: "auto", boxSizing: "border-box", padding: "8px 24px 24px" }}>
                    <div style={{ width: "327px", display: "flex", flexDirection: "column", gap: "18px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "24px", lineHeight: "28px", letterSpacing: "0.01em", color: "#0A0A0C" }}>
                          What should visitors do first?
                        </span>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "15px", lineHeight: "21px", color: "#414143" }}>
                          Pick one. It becomes the main button on your site.
                        </span>
                      </div>
                      <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "14px", display: "flex", flexDirection: "column", gap: "12px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".06s" }}>
                        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "8px" }}>
                          <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "10px", letterSpacing: "0.14em", color: "#95979B" }}>
                            LIVE PREVIEW
                          </span>
                          <div style={{ flex: "1" }} />
                          <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "11px", color: "#B4B4BA" }}>yourbusiness.site</span>
                        </div>
                        <div style={{ borderRadius: "10px", overflow: "hidden", boxShadow: "inset 0 0 0 1px #ECECEF" }}>
                          <div style={{ height: "24px", background: "#F4F4F5", display: "flex", flexDirection: "row", alignItems: "center", gap: "4px", padding: "0 9px" }}>
                            <div style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#DCDCE1" }} />
                            <div style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#DCDCE1" }} />
                            <div style={{ width: "5px", height: "5px", borderRadius: "3px", background: "#DCDCE1" }} />
                          </div>
                          <div style={{ background: "#FFFFFF", padding: "9px 10px", display: "flex", flexDirection: "row", alignItems: "center", gap: "8px", borderBottom: "1px solid #F1F1F4" }}>
                            <img src="/work/stride/proto/mark.svg" alt="" style={{ width: "26px", height: "15px", flexShrink: "0" }} />
                            <div style={{ flex: "1", display: "flex", flexDirection: "row", gap: "6px", alignItems: "center" }}>
                              <div style={{ width: "22px", height: "5px", borderRadius: "3px", background: "#E9E9ED" }} />
                              <div style={{ width: "16px", height: "5px", borderRadius: "3px", background: "#EFEFF2" }} />
                            </div>
                            <div style={v.previewBtnM}>
                              <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "14px", color: "#FFFFFF", whiteSpace: "nowrap" }}>
                                {v.previewLabel}
                              </span>
                            </div>
                          </div>
                          <div style={{ background: "#FBFBFC", padding: "14px 10px 16px", display: "flex", flexDirection: "column", gap: "7px" }}>
                            <div style={{ height: "8px", width: "72%", borderRadius: "4px", background: "#E4E4E8" }} />
                            <div style={{ height: "8px", width: "48%", borderRadius: "4px", background: "#EFEFF2" }} />
                            <div style={v.previewGhostM}>
                              <span style={v.previewGhostInk}>{v.previewLabel}</span>
                            </div>
                          </div>
                        </div>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "12px", lineHeight: "17px", color: "#717680" }}>
                          Shown in your header and repeated in the hero on every page.
                        </span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "12px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".12s" }}>
                        <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "10px" }}>
                          {v.actionChipsM.map((a, i) => (
                            <div key={i} style={a.style}>
                              <span style={a.glyph}>{a.icon}</span>
                              <span style={a.ink}>{a.label}</span>
                            </div>
                          ))}
                        </div>
                        <span style={v.actionNoteM}>{v.actionNoteText}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
              {v.isDone && (
                <>
                  <div style={{ position: "absolute", left: "0", top: "0", width: "375px", height: "812px", boxSizing: "border-box", padding: "0 24px", display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center" }}>
                    <div style={{ position: "relative", width: "116px", height: "116px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="116" height="116" viewBox="0 0 100 100" style={{ position: "absolute", left: "0", top: "0", transform: "rotate(-90deg)" }}>
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#DCDCE1" strokeWidth="0.8" />
                        <circle cx="50" cy="50" r="44" fill="none" stroke="#0A0A0C" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="276" style={{ animation: "sp-drawRing 1.15s cubic-bezier(.4,0,.2,1) both", animationDelay: ".1s" }} />
                      </svg>
                      <div style={{ position: "absolute", width: "96px", height: "96px", borderRadius: "50%", boxShadow: "inset 0 0 0 1px #E4E4E8", animation: "sp-ringPulse 3s cubic-bezier(.2,.8,.2,1) 1.2s infinite" }} />
                      <div style={{ position: "relative", width: "74px", height: "74px", borderRadius: "50%", background: "#0A0A0C", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(10,13,18,0.20)", animation: "sp-popIn .6s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".42s" }}>
                        <img src="/work/stride/proto/mark.svg" alt="" style={{ width: "38px", height: "22px", filter: "brightness(0) invert(1)" }} />
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "28px" }}>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "30px", lineHeight: "36px", letterSpacing: "-0.01em", color: "#0A0A0C", animation: "sp-enterUp .55s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".34s" }}>
                        Your workspace is ready
                      </span>
                      <span style={{ width: "295px", fontFamily: OUTFIT, fontWeight: "400", fontSize: "16px", lineHeight: "24px", color: "#717680", animation: "sp-enterUp .55s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".4s" }}>
                        We’ve set up your account. You can change any of this later in settings.
                      </span>
                    </div>
                    <div style={{ width: "327px", display: "flex", flexDirection: "column", marginTop: "36px", borderTop: "1px solid #E9EAEB" }}>
                      <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #E9EAEB", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".48s" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "14px", color: "#717680" }}>Business</span>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "14px", color: "#0A0A0C" }}>Alex Bistro</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #E9EAEB", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".54s" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "14px", color: "#717680" }}>Category</span>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "14px", color: "#0A0A0C" }}>{v.pickedChip}</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #E9EAEB", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".6s" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "14px", color: "#717680" }}>Language</span>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "14px", color: "#0A0A0C" }}>{v.lang}</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #E9EAEB", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".66s" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "14px", color: "#717680" }}>Build method</span>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "14px", color: "#0A0A0C" }}>{v.pickedBuild}</span>
                      </div>
                    </div>
                    <div style={{ width: "327px", display: "flex", flexDirection: "column", gap: "14px", marginTop: "40px" }}>
                      <div {...hot("dash")} style={{ height: "48px", borderRadius: "99px", background: "#0A0A0C", display: "flex", justifyContent: "center", alignItems: "center", animation: "sp-enterUp .55s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".74s", transition: "transform .18s, box-shadow .18s" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "16px", color: "#FFFFFF" }}>Go to dashboard</span>
                      </div>
                      <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "14px", textAlign: "center", color: "#717680", animation: "sp-fadeIn .5s both", animationDelay: ".8s" }}>
                        Restart the flow
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          {v.isCheck && (
            <>
              <div style={v.fullLayer}>
                <div>
                  <div style={{ height: "64px", background: "#FFFFFF", borderBottom: "1px solid #ECECEF", display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: "0 24px", position: "sticky", top: "0", zIndex: "2" }}>
                    <span style={{ fontFamily: SYMBOLS, fontVariationSettings: "'wght' 300", fontSize: "22px", color: "#0A0A0C" }}>
                      arrow_back
                    </span>
                    <div style={{ display: "flex", flexDirection: "row", gap: "8px" }}>
                      <div style={v.mCpStep1} />
                      <div style={v.mCpStep2} />
                      <div style={v.mCpStep3} />
                      <div style={v.mCpStep4} />
                    </div>
                    <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "14px", color: "#717680" }}>Skip</span>
                  </div>
                  <div style={{ width: "327px", margin: "0 auto", padding: "36px 0 56px", display: "flex", flexDirection: "column" }}>
                    <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "26px", lineHeight: "32px", letterSpacing: "-0.01em", color: "#0A0A0C", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both" }}>
                      {v.cpTitle}
                    </span>
                    <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "15px", lineHeight: "21px", color: "#717680", marginTop: "8px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".05s" }}>
                      {v.cpSub}
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "9px", marginTop: "24px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both", animationDelay: ".1s" }}>
                      <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "13px", color: "#717680" }}>{v.cpProgressLabel}</span>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "13px", color: "#0A0A0C" }}>{v.cpPct}</span>
                      </div>
                      <div style={{ height: "6px", borderRadius: "3px", background: "#E9EAEB", overflow: "hidden" }}>
                        <div style={v.cpBar} />
                      </div>
                    </div>
                    <div style={v.cpSavedToggleWrap}>
                      <div style={{ display: "flex", flexDirection: "row", gap: "6px", alignItems: "center", alignSelf: "flex-start" }}>
                        <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "13px", color: "#717680" }}>{v.cpSavedLabel}</span>
                        <span style={v.cpSavedChev}>expand_more</span>
                      </div>
                      <div style={v.cpSavedList}>
                        {v.cpSaved.map((sv, i) => (
                          <div key={i} style={v.cpSavedRow}>
                            <span style={v.cpSavedGlyph}>check</span>
                            <span style={v.cpSavedInk}>{sv.label}</span>
                            <div style={{ flex: "1" }} />
                            <span style={v.cpSavedEditInk}>Edit</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={v.cpStageM}>
                      {v.cpHasTask && (
                        <>
                          <div style={v.cpCardM}>
                            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "10px" }}>
                              <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "11px", letterSpacing: "0.14em", color: "#95979B" }}>
                                {v.cpStepLabel}
                              </span>
                              <div style={{ flex: "1" }} />
                              <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "12px", color: "#95979B" }}>{v.cpTaskTime}</span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                              <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "17px", lineHeight: "22px", color: "#0A0A0C" }}>
                                {v.cpTaskTitle}
                              </span>
                              <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "13px", lineHeight: "18px", color: "#717680" }}>
                                {v.cpTaskHint}
                              </span>
                            </div>
                            {v.cpIsArea && (
                              <>
                                <textarea placeholder={v.cpTaskPh} value={v.cpDraft} readOnly tabIndex={-1} style={{ width: "100%", height: "92px", border: "none", outline: "none", boxShadow: "inset 0 0 0 1px #E4E4E8", borderRadius: "8px", background: "#FFFFFF", padding: "12px", boxSizing: "border-box", fontFamily: OUTFIT, fontSize: "14px", fontWeight: "400", lineHeight: "20px", color: "#0A0A0C", resize: "none", transition: "box-shadow .2s" }} />
                              </>
                            )}
                            {v.cpIsText && (
                              <>
                                <input placeholder={v.cpTaskPh} value={v.cpDraft} readOnly tabIndex={-1} style={{ width: "100%", height: "46px", border: "none", outline: "none", boxShadow: "inset 0 0 0 1px #E4E4E8", borderRadius: "8px", background: "#FFFFFF", padding: "0 12px", boxSizing: "border-box", fontFamily: OUTFIT, fontSize: "14px", fontWeight: "400", color: "#0A0A0C", transition: "box-shadow .2s" }} />
                              </>
                            )}
                            {v.cpIsChoice && (
                              <>
                                <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "8px" }}>
                                  {v.cpChoices.map((opt, i) => (
                                    <div key={i} {...(opt.label === HOURS ? hot("hours") : {})} style={opt.style}>
                                      <span style={opt.ink}>{opt.label}</span>
                                    </div>
                                  ))}
                                </div>
                              </>
                            )}
                            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: "12px", marginTop: "2px" }}>
                              <span style={v.cpCounter}>{v.cpCounterText}</span>
                              <div {...hot("save")} style={v.cpSaveBtn}>
                                <span style={v.cpSaveInk}>Save</span>
                                <span style={v.cpSaveGlyph}>arrow_forward</span>
                              </div>
                            </div>
                          </div>
                          <div style={v.cpSkipWrap}>
                            <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "13px", color: "#95979B" }}>
                              Do this one later
                            </span>
                          </div>
                        </>
                      )}
                      {v.cpAllDone && (
                        <>
                          <div style={{ background: "#FFFFFF", borderRadius: "12px", padding: "14px", display: "flex", flexDirection: "column", gap: "12px", animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both" }}>
                            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "8px" }}>
                              <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "10px", letterSpacing: "0.14em", color: "#95979B" }}>
                                READY TO PUBLISH
                              </span>
                              <div style={{ flex: "1" }} />
                              <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "11px", color: "#B4B4BA" }}>yourbusiness.site</span>
                            </div>
                            <div style={{ borderRadius: "10px", overflow: "hidden", boxShadow: "inset 0 0 0 1px #ECECEF" }}>
                              <div style={{ height: "24px", background: "#F4F4F5", display: "flex", flexDirection: "row", alignItems: "center", gap: "5px", padding: "0 10px" }}>
                                <div style={{ width: "6px", height: "6px", borderRadius: "3px", background: "#DCDCE1" }} />
                                <div style={{ width: "6px", height: "6px", borderRadius: "3px", background: "#DCDCE1" }} />
                                <div style={{ width: "6px", height: "6px", borderRadius: "3px", background: "#DCDCE1" }} />
                              </div>
                              <div style={{ background: "#FFFFFF", padding: "10px 12px", display: "flex", flexDirection: "row", alignItems: "center", gap: "10px", borderBottom: "1px solid #F1F1F4" }}>
                                <img src="/work/stride/proto/mark.svg" alt="" style={{ width: "26px", height: "15px", flexShrink: "0" }} />
                                <div style={{ flex: "1", display: "flex", flexDirection: "row", gap: "6px", alignItems: "center" }}>
                                  <div style={{ width: "26px", height: "5px", borderRadius: "3px", background: "#E9E9ED" }} />
                                  <div style={{ width: "18px", height: "5px", borderRadius: "3px", background: "#EFEFF2" }} />
                                </div>
                                <div style={v.previewBtnM}>
                                  <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "12px", color: "#FFFFFF", whiteSpace: "nowrap" }}>
                                    {v.previewLabel}
                                  </span>
                                </div>
                              </div>
                              <div style={{ background: "#FBFBFC", padding: "16px 12px 18px", display: "flex", flexDirection: "column", gap: "6px" }}>
                                <span style={{ fontFamily: OUTFIT, fontWeight: "500", fontSize: "18px", lineHeight: "23px", letterSpacing: "-0.01em", color: "#0A0A0C" }}>
                                  Alex Bistro
                                </span>
                                <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "12px", lineHeight: "17px", color: "#717680" }}>
                                  {v.cpPubDesc}
                                </span>
                                <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "6px" }}>
                                  <div style={v.cpPubMetaRowM}>
                                    <span style={v.cpPubGlyphM}>schedule</span>
                                    <span style={v.cpPubMetaInkM}>{v.cpPubHours}</span>
                                  </div>
                                  <div style={v.cpPubMetaRowM}>
                                    <span style={v.cpPubGlyphM}>mail</span>
                                    <span style={v.cpPubMetaInkM}>{v.cpPubEmail}</span>
                                  </div>
                                  <div style={v.cpPubMetaRowM}>
                                    <span style={v.cpPubGlyphM}>link</span>
                                    <span style={v.cpPubMetaInkM}>{v.cpPubSocial}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "12px", lineHeight: "17px", color: "#717680" }}>
                              Everything you added is live on this page. Tap any completed detail above to change it.
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                    <div {...hot("publish")} style={v.publishBtn}>
                      <span style={v.publishGlyph}>lock</span>
                      <span style={v.publishInk}>{v.publishLabel}</span>
                    </div>
                    <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "13px", textAlign: "center", color: "#95979B", marginTop: "12px" }}>
                      {v.cpFooter}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
          <div style={v.mObBar}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ position: "absolute", left: "24px", top: "32px", pointerEvents: "auto" }}>
              <path d="M9.57 5.93 3.5 12l6.07 6.07M20.5 12H3.67" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ position: "absolute", left: "88px", top: "41px", width: "199px", display: "flex", flexDirection: "row", gap: "7px" }}>
              <div style={v.step1} />
              <div style={v.step2} />
              <div style={v.step3} />
              <div style={v.step4} />
              <div style={v.step5} />
            </div>
            <div style={{ position: "absolute", left: "322px", top: "32px", width: "24px", height: "24px", color: "#000000", pointerEvents: "auto" }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ position: "absolute", left: "4px", top: "4px" }}>
                <path d="M2 2 14 14M14 2 2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div style={{ position: "absolute", left: "0", top: "690px", width: "375px", height: "2px", background: "#E9EAEB" }} />
            <span style={v.skipStyle}>Skip</span>
            <div {...hot("next")} style={v.mNextBtn}>
              <span style={v.nextInk}>{v.nextLabel}</span>
            </div>
          </div>
        </div>
      </>
    )}
    {v.isDashMobile && (
      <>
        <div style={{ position: "relative", width: "375px", height: "812px", overflow: "hidden", background: "#f2f2f3", boxShadow: "0 30px 90px rgba(10,13,18,0.22)" }}>
          <div style={v.dashStage}>
            <img src="/work/stride/proto/dashboard.jpg" alt="The Stride dashboard for Alex Bistro: the live website, visits, and quick actions" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%" }} />
          </div>
          <div style={v.dashLoader}>
            <div style={{ display: "flex", flexDirection: "row", gap: "10px", alignItems: "center", animation: "sp-markRise .5s cubic-bezier(.2,.8,.2,1) both" }}>
              <img src="/work/stride/proto/mark.svg" alt="Stride" style={{ width: "46px", height: "27px", filter: "brightness(0) invert(1)" }} />
              <span style={{ fontFamily: OUTFIT, fontWeight: "400", fontSize: "26px", letterSpacing: "-0.02em", color: "#FFFFFF" }}>Stride</span>
            </div>
            <div style={{ width: "168px", height: "3px", borderRadius: "3px", background: "rgba(255,255,255,0.16)", overflow: "hidden", marginTop: "28px" }}>
              <div style={{ width: "100%", height: "100%", borderRadius: "3px", background: "#FFFFFF", transformOrigin: "left center", animation: "sp-loadBar 1.05s cubic-bezier(.4,.1,.2,1) both" }} />
            </div>
            <span style={{ marginTop: "14px", fontFamily: OUTFIT, fontWeight: "400", fontSize: "13px", color: "rgba(255,255,255,0.7)", animation: "sp-loadPulse 1.6s ease-in-out infinite" }}>
              Preparing your dashboard
            </span>
          </div>
        </div>
      </>
    )}
    </>
  );
}
