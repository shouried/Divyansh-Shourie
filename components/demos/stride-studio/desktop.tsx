/* eslint-disable @next/next/no-img-element -- the design file's own fixed-size assets, drawn at its pixel sizes */
import { useEffect, useState } from "react";
import { motion } from "@/lib/motion";
import { HOURS, OUTFIT, SYMBOLS, type Hot, type State } from "./model";
import { QUOTES, desktopView } from "./desktop-model";

/** How long each sign-up quote holds before the next. */
const QUOTE_HOLD = 6000;

/**
 * The desktop frame of the Stride prototype at 1440 × 1024, markup ported
 * from `Stride Prototype v2.dc.html`. `desktopView` holds every style that
 * moves; the static ones stay inline here as the design file wrote them.
 */
export function Desktop({ st, hot }: { st: State; hot: Hot }) {
  const onSignup = st.target === "signup";
  const [quote, setQuote] = useState(0);
  useEffect(() => {
    if (!onSignup || motion.reduce) return;
    const id = window.setInterval(
      () => setQuote((q) => (q + 1) % QUOTES.length),
      QUOTE_HOLD,
    );
    return () => window.clearInterval(id);
  }, [onSignup]);
  const v = desktopView(st, quote);
  return (
    <>
      {v.isDesktop && (
        <>
          <div
            style={{
              position: "relative",
              width: "1440px",
              height: "1024px",
              overflow: "hidden",
              background: "#F8F8F8",
              boxShadow: "0 30px 90px rgba(10,13,18,0.18)",
            }}
          >
            <div style={v.dPanel}>
              <div
                style={{
                  position: "absolute",
                  left: "0",
                  top: "0",
                  width: "720px",
                  height: "1024px",
                  background:
                    "url(/work/stride/proto/desk-photo.jpg) 45.775% 9.574% / 176.910% 158.427% no-repeat",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "0",
                  top: "0",
                  width: "720px",
                  height: "1024px",
                  opacity: "0.8",
                  background: "#0A0A0C",
                }}
              />
              <div style={v.dPanelAlt} />
              <div style={v.dTiles}>
                <img
                  src="/work/stride/proto/overlay16.png"
                  alt=""
                  style={{
                    width: "592px",
                    height: "205px",
                    objectFit: "cover",
                  }}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  left: "64px",
                  top: "64px",
                  display: "flex",
                  flexDirection: "row",
                  gap: "14px",
                  alignItems: "center",
                }}
              >
                <img
                  src="/work/stride/proto/mark.svg"
                  alt="Stride"
                  style={{
                    width: "83px",
                    height: "48px",
                    filter: "brightness(0) invert(1)",
                  }}
                />
                <span
                  style={{
                    fontFamily: OUTFIT,
                    fontWeight: "400",
                    fontSize: "45px",
                    lineHeight: "36px",
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                  }}
                >
                  Stride
                </span>
              </div>
              <div style={v.dQuote}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "24px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: OUTFIT,
                      fontWeight: "500",
                      fontSize: "64px",
                      lineHeight: "72px",
                      letterSpacing: "-0.02em",
                      color: "#FFFFFF",
                    }}
                  >
                    {v.quoteText}
                  </span>
                  <span
                    style={{
                      fontFamily: OUTFIT,
                      fontWeight: "400",
                      fontSize: "18px",
                      lineHeight: "26px",
                      color: "#FFFFFF",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {v.quoteWho}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "16px",
                    alignItems: "center",
                    marginTop: "48px",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "152px",
                      height: "40px",
                      flexShrink: "0",
                    }}
                  >
                    <img
                      src="/work/stride/proto/av1.jpg"
                      alt=""
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "0",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        boxShadow: "0 0 0 1.5px rgba(255,255,255,0.9)",
                      }}
                    />
                    <img
                      src="/work/stride/proto/av2.jpg"
                      alt=""
                      style={{
                        position: "absolute",
                        left: "28px",
                        top: "0",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        boxShadow: "0 0 0 1.5px rgba(255,255,255,0.9)",
                      }}
                    />
                    <img
                      src="/work/stride/proto/av3.jpg"
                      alt=""
                      style={{
                        position: "absolute",
                        left: "56px",
                        top: "0",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        boxShadow: "0 0 0 1.5px rgba(255,255,255,0.9)",
                      }}
                    />
                    <img
                      src="/work/stride/proto/av4.jpg"
                      alt=""
                      style={{
                        position: "absolute",
                        left: "84px",
                        top: "0",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        boxShadow: "0 0 0 1.5px rgba(255,255,255,0.9)",
                      }}
                    />
                    <img
                      src="/work/stride/proto/av5.jpg"
                      alt=""
                      style={{
                        position: "absolute",
                        left: "112px",
                        top: "0",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        boxShadow: "0 0 0 1.5px rgba(255,255,255,0.9)",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "8px",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "4px",
                          alignItems: "center",
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          style={{
                            color: "#FDB022",
                          }}
                        >
                          <path
                            d="M 9.538 1.11 C 9.709 0.699 10.291 0.699 10.462 1.11 L 12.528 6.077 C 12.6 6.251 12.763 6.369 12.949 6.384 L 18.312 6.814 C 18.756 6.849 18.935 7.403 18.598 7.692 L 14.512 11.192 C 14.369 11.314 14.307 11.505 14.351 11.688 L 15.599 16.921 C 15.702 17.353 15.231 17.695 14.852 17.464 L 10.261 14.659 C 10.101 14.561 9.899 14.561 9.739 14.659 L 5.148 17.464 C 4.769 17.695 4.298 17.353 4.401 16.921 L 5.649 11.688 C 5.693 11.505 5.631 11.314 5.488 11.192 L 1.402 7.692 C 1.065 7.403 1.244 6.849 1.688 6.814 L 7.051 6.384 C 7.237 6.369 7.4 6.251 7.472 6.077 L 9.538 1.11 Z"
                            fill="currentColor"
                            fillRule="nonzero"
                          />
                        </svg>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          style={{
                            color: "#FDB022",
                          }}
                        >
                          <path
                            d="M 9.538 1.11 C 9.709 0.699 10.291 0.699 10.462 1.11 L 12.528 6.077 C 12.6 6.251 12.763 6.369 12.949 6.384 L 18.312 6.814 C 18.756 6.849 18.935 7.403 18.598 7.692 L 14.512 11.192 C 14.369 11.314 14.307 11.505 14.351 11.688 L 15.599 16.921 C 15.702 17.353 15.231 17.695 14.852 17.464 L 10.261 14.659 C 10.101 14.561 9.899 14.561 9.739 14.659 L 5.148 17.464 C 4.769 17.695 4.298 17.353 4.401 16.921 L 5.649 11.688 C 5.693 11.505 5.631 11.314 5.488 11.192 L 1.402 7.692 C 1.065 7.403 1.244 6.849 1.688 6.814 L 7.051 6.384 C 7.237 6.369 7.4 6.251 7.472 6.077 L 9.538 1.11 Z"
                            fill="currentColor"
                            fillRule="nonzero"
                          />
                        </svg>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          style={{
                            color: "#FDB022",
                          }}
                        >
                          <path
                            d="M 9.538 1.11 C 9.709 0.699 10.291 0.699 10.462 1.11 L 12.528 6.077 C 12.6 6.251 12.763 6.369 12.949 6.384 L 18.312 6.814 C 18.756 6.849 18.935 7.403 18.598 7.692 L 14.512 11.192 C 14.369 11.314 14.307 11.505 14.351 11.688 L 15.599 16.921 C 15.702 17.353 15.231 17.695 14.852 17.464 L 10.261 14.659 C 10.101 14.561 9.899 14.561 9.739 14.659 L 5.148 17.464 C 4.769 17.695 4.298 17.353 4.401 16.921 L 5.649 11.688 C 5.693 11.505 5.631 11.314 5.488 11.192 L 1.402 7.692 C 1.065 7.403 1.244 6.849 1.688 6.814 L 7.051 6.384 C 7.237 6.369 7.4 6.251 7.472 6.077 L 9.538 1.11 Z"
                            fill="currentColor"
                            fillRule="nonzero"
                          />
                        </svg>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          style={{
                            color: "#FDB022",
                          }}
                        >
                          <path
                            d="M 9.538 1.11 C 9.709 0.699 10.291 0.699 10.462 1.11 L 12.528 6.077 C 12.6 6.251 12.763 6.369 12.949 6.384 L 18.312 6.814 C 18.756 6.849 18.935 7.403 18.598 7.692 L 14.512 11.192 C 14.369 11.314 14.307 11.505 14.351 11.688 L 15.599 16.921 C 15.702 17.353 15.231 17.695 14.852 17.464 L 10.261 14.659 C 10.101 14.561 9.899 14.561 9.739 14.659 L 5.148 17.464 C 4.769 17.695 4.298 17.353 4.401 16.921 L 5.649 11.688 C 5.693 11.505 5.631 11.314 5.488 11.192 L 1.402 7.692 C 1.065 7.403 1.244 6.849 1.688 6.814 L 7.051 6.384 C 7.237 6.369 7.4 6.251 7.472 6.077 L 9.538 1.11 Z"
                            fill="currentColor"
                            fillRule="nonzero"
                          />
                        </svg>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          style={{
                            color: "#FDB022",
                          }}
                        >
                          <path
                            d="M 9.538 1.11 C 9.709 0.699 10.291 0.699 10.462 1.11 L 12.528 6.077 C 12.6 6.251 12.763 6.369 12.949 6.384 L 18.312 6.814 C 18.756 6.849 18.935 7.403 18.598 7.692 L 14.512 11.192 C 14.369 11.314 14.307 11.505 14.351 11.688 L 15.599 16.921 C 15.702 17.353 15.231 17.695 14.852 17.464 L 10.261 14.659 C 10.101 14.561 9.899 14.561 9.739 14.659 L 5.148 17.464 C 4.769 17.695 4.298 17.353 4.401 16.921 L 5.649 11.688 C 5.693 11.505 5.631 11.314 5.488 11.192 L 1.402 7.692 C 1.065 7.403 1.244 6.849 1.688 6.814 L 7.051 6.384 C 7.237 6.369 7.4 6.251 7.472 6.077 L 9.538 1.11 Z"
                            fill="currentColor"
                            fillRule="nonzero"
                          />
                        </svg>
                      </div>
                      <span
                        style={{
                          fontFamily: OUTFIT,
                          fontWeight: "500",
                          fontSize: "16px",
                          lineHeight: "24px",
                          color: "#FFFFFF",
                        }}
                      >
                        4.8
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: OUTFIT,
                        fontWeight: "400",
                        fontSize: "16px",
                        lineHeight: "24px",
                        color: "#FFFFFF",
                      }}
                    >
                      from 12k+ reviews
                    </span>
                  </div>
                </div>
              </div>
              <div style={v.dDots}>
                <div style={v.dot0} />
                <div style={v.dot1} />
                <div style={v.dot2} />
              </div>
            </div>
            <div style={v.dTopBar}>
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                style={{
                  position: "absolute",
                  left: "0",
                  top: "0",
                }}
              >
                <path
                  d="M9.57 5.93 3.5 12l6.07 6.07M20.5 12H3.67"
                  stroke="#292D32"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: "366px",
                  top: "12px",
                  width: "512px",
                  display: "flex",
                  flexDirection: "row",
                  gap: "14px",
                }}
              >
                <div style={v.step1} />
                <div style={v.step2} />
                <div style={v.step3} />
                <div style={v.step4} />
                <div style={v.step5} />
              </div>
              <div
                style={{
                  position: "absolute",
                  left: "1214px",
                  top: "0",
                  width: "30px",
                  height: "30px",
                  color: "#000000",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  style={{
                    position: "absolute",
                    left: "7px",
                    top: "7px",
                  }}
                >
                  <path
                    d="M2 2 14 14M14 2 2 14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
            <div style={v.dCol}>
              <div style={v.leave}>
                {v.isDSignup && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "117px",
                        width: "520px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "32px",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "16px",
                          alignSelf: "stretch",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "500",
                            fontSize: "32px",
                            lineHeight: "100%",
                            textAlign: "center",
                            color: "#0A0A0C",
                          }}
                        >
                          Sign up with free trial
                        </span>
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "400",
                            fontSize: "16px",
                            lineHeight: "100%",
                            textAlign: "center",
                            color: "#414143",
                          }}
                        >
                          Empower your experience, sign up for a free account today
                        </span>
                      </div>
                      <div
                        {...hot("google")}
                        style={{
                          alignSelf: "stretch",
                          height: "48px",
                          borderRadius: "70px",
                          background: "#FFFFFF",
                          boxShadow: "inset 0 0 0 0.5px #CCCCCC",
                          display: "flex",
                          gap: "10px",
                          padding: "12px 24px",
                          justifyContent: "center",
                          alignItems: "center",
                          boxSizing: "border-box",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                          animationDelay: ".05s",
                          transition: "transform .18s, box-shadow .18s",
                        }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 48 48"
                          style={{
                            flexShrink: "0",
                          }}
                        >
                          <path
                            fill="#EA4335"
                            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                          />
                          <path
                            fill="#4285F4"
                            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                          />
                          <path
                            fill="#34A853"
                            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                          />
                        </svg>
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "400",
                            fontSize: "16px",
                            lineHeight: "100%",
                            letterSpacing: "0.01em",
                            color: "#000000",
                          }}
                        >
                          Create an account with Google
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "16px",
                          alignItems: "center",
                          alignSelf: "stretch",
                          animation: "sp-fadeIn .5s both",
                          animationDelay: ".1s",
                        }}
                      >
                        <div
                          style={{
                            flexGrow: "1",
                            height: "1px",
                            background: "#CCCCCC",
                          }}
                        />
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "500",
                            fontSize: "14px",
                            lineHeight: "100%",
                            color: "#94969A",
                          }}
                        >
                          or sign up with
                        </span>
                        <div
                          style={{
                            flexGrow: "1",
                            height: "1px",
                            background: "#CCCCCC",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "24px",
                          alignSelf: "stretch",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            gap: "20px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".15s",
                          }}
                        >
                          <div
                            style={{
                              flexGrow: "1",
                              display: "flex",
                              flexDirection: "column",
                              gap: "8px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "500",
                                fontSize: "16px",
                                lineHeight: "22px",
                                color: "#414143",
                              }}
                            >
                              First name
                            </span>
                            <input
                              readOnly={true}
                              tabIndex={-1}
                              value="Neilson"
                              style={{
                                height: "48px",
                                borderRadius: "8px",
                                background: "#FFFFFF",
                                border: "none",
                                outline: "none",
                                padding: "0 14px",
                                boxSizing: "border-box",
                                fontSize: "16px",
                                fontWeight: "400",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                                transition: "box-shadow .2s",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              flexGrow: "1",
                              display: "flex",
                              flexDirection: "column",
                              gap: "8px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "500",
                                fontSize: "16px",
                                lineHeight: "22px",
                                color: "#414143",
                              }}
                            >
                              Last name
                            </span>
                            <input
                              readOnly={true}
                              tabIndex={-1}
                              value="wang"
                              style={{
                                height: "48px",
                                borderRadius: "8px",
                                background: "#FFFFFF",
                                border: "none",
                                outline: "none",
                                padding: "0 14px",
                                boxSizing: "border-box",
                                fontSize: "16px",
                                fontWeight: "400",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                                transition: "box-shadow .2s",
                              }}
                            />
                          </div>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "8px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".2s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              lineHeight: "22px",
                              color: "#414143",
                            }}
                          >
                            Email
                          </span>
                          <input
                            readOnly={true}
                            tabIndex={-1}
                            type="email"
                            placeholder="ex. email@domain.com"
                            style={{
                              height: "48px",
                              borderRadius: "8px",
                              background: "#FFFFFF",
                              border: "none",
                              outline: "none",
                              padding: "0 14px",
                              boxSizing: "border-box",
                              fontSize: "14px",
                              fontWeight: "300",
                              letterSpacing: "0.01em",
                              color: "#0A0A0C",
                              transition: "box-shadow .2s",
                            }}
                          />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "8px",
                            position: "relative",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".25s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              lineHeight: "22px",
                              color: "#414143",
                            }}
                          >
                            Password
                          </span>
                          <input
                            readOnly={true}
                            tabIndex={-1}
                            type={v.pwType}
                            value={v.pw}
                            placeholder="Enter password"
                            style={{
                              height: "48px",
                              borderRadius: "8px",
                              background: "#FFFFFF",
                              border: "none",
                              outline: "none",
                              padding: "0 44px 0 14px",
                              boxSizing: "border-box",
                              fontSize: "14px",
                              fontWeight: "300",
                              letterSpacing: "0.01em",
                              color: "#0A0A0C",
                              transition: "box-shadow .2s",
                            }}
                          />
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            style={{
                              position: "absolute",
                              right: "14px",
                              bottom: "14px",
                            }}
                          >
                            <path
                              d="M10 4.17c-3.6 0-6.68 2.24-7.93 5.4a1.2 1.2 0 0 0 0 .86c1.25 3.16 4.33 5.4 7.93 5.4s6.68-2.24 7.93-5.4a1.2 1.2 0 0 0 0-.86c-1.25-3.16-4.33-5.4-7.93-5.4Z"
                              stroke="#0A0A0C"
                              strokeWidth="1.25"
                            />
                            <circle
                              cx="10"
                              cy="10"
                              r="2.7"
                              stroke="#0A0A0C"
                              strokeWidth="1.25"
                            />
                            <path
                              d={v.pwSlash}
                              stroke="#0A0A0C"
                              strokeWidth="1.25"
                              strokeLinecap="round"
                            />
                          </svg>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "row",
                              gap: "8px",
                              marginTop: "4px",
                            }}
                          >
                            {v.bars.map((e, i) => (
                              <div key={i} style={e.style} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          alignSelf: "stretch",
                          height: "48px",
                          borderRadius: "24px",
                          background: "#0A0A0C",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          marginTop: "16px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                          animationDelay: ".3s",
                          transition: "transform .18s, box-shadow .18s",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "500",
                            fontSize: "16px",
                            lineHeight: "16px",
                            letterSpacing: "0.01em",
                            color: "#FFFFFF",
                          }}
                        >
                          Get started free
                        </span>
                      </div>
                      <span
                        style={{
                          alignSelf: "stretch",
                          fontFamily: OUTFIT,
                          fontWeight: "400",
                          fontSize: "16px",
                          lineHeight: "100%",
                          textAlign: "center",
                          color: "#0A0A0C",
                          animation: "sp-fadeIn .5s both",
                          animationDelay: ".34s",
                        }}
                      >
                        Already have an account? Login
                      </span>
                      <span
                        style={{
                          alignSelf: "stretch",
                          fontFamily: OUTFIT,
                          fontWeight: "300",
                          fontSize: "14px",
                          lineHeight: "20px",
                          textAlign: "center",
                          letterSpacing: "0.01em",
                          color: "#414143",
                          animation: "sp-fadeIn .5s both",
                          animationDelay: ".38s",
                        }}
                      >
                        By registering for an account, you are consenting to our Terms
                        of Service and confirming that you have reviewed and accepted
                        the Global Privacy Statement.
                      </span>
                    </div>
                  </>
                )}
                {v.isDType && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "292px",
                        width: "520px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "32px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "500",
                            fontSize: "32px",
                            lineHeight: "100%",
                            letterSpacing: "0.01em",
                            color: "#0A0A0C",
                          }}
                        >
                          Choose an account type
                        </span>
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "400",
                            fontSize: "16px",
                            lineHeight: "100%",
                            color: "#414143",
                          }}
                        >
                          That will help us better account setup for you
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "24px",
                        }}
                      >
                        <div style={v.dCardA}>
                          <div
                            style={{
                              width: "64px",
                              height: "64px",
                              borderRadius: "50%",
                              background: "#F9F9FA",
                              flexShrink: "0",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src="/work/stride/proto/ic-tools.svg"
                              alt=""
                              style={{
                                width: "32px",
                                height: "32px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "4px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "500",
                                fontSize: "20px",
                                lineHeight: "24px",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                              }}
                            >
                              Build from scratch
                            </span>
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "400",
                                fontSize: "16px",
                                lineHeight: "18px",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                              }}
                            >
                              Answer a couple of questions to build it
                            </span>
                          </div>
                        </div>
                        <div style={v.dCardB}>
                          <div
                            style={{
                              width: "64px",
                              height: "64px",
                              borderRadius: "50%",
                              background: "#F9F9FA",
                              flexShrink: "0",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src="/work/stride/proto/ic-import.svg"
                              alt=""
                              style={{
                                width: "26.7px",
                                height: "26.7px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "4px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "500",
                                fontSize: "20px",
                                lineHeight: "24px",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                              }}
                            >
                              Import profile from Google
                            </span>
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "400",
                                fontSize: "16px",
                                lineHeight: "18px",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                              }}
                            >
                              Fetch details from your business profile
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        {...hot("create")}
                        style={{
                          width: "200px",
                          height: "48px",
                          borderRadius: "24px",
                          background: "#0A0A0C",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          marginTop: "60px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                          animationDelay: ".14s",
                          transition: "transform .18s, box-shadow .18s",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "500",
                            fontSize: "16px",
                            lineHeight: "16px",
                            letterSpacing: "0.01em",
                            color: "#FFFFFF",
                          }}
                        >
                          Create account
                        </span>
                      </div>
                    </div>
                  </>
                )}
                {v.isDOb1 && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "204px",
                        width: "520px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "32px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "14px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "500",
                            fontSize: "32px",
                            lineHeight: "100%",
                            letterSpacing: "0.01em",
                            color: "#0A0A0C",
                          }}
                        >
                          Tell us a bit about you
                        </span>
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "400",
                            fontSize: "20px",
                            lineHeight: "100%",
                            color: "#414143",
                          }}
                        >
                          That will help us better account setup for you
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "24px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "8px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".06s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              lineHeight: "22px",
                              color: "#414143",
                            }}
                          >
                            Business name
                          </span>
                          <input
                            readOnly={true}
                            tabIndex={-1}
                            value="Alex Bistro"
                            style={{
                              height: "48px",
                              borderRadius: "8px",
                              background: "#FFFFFF",
                              border: "none",
                              outline: "none",
                              padding: "0 14px",
                              boxSizing: "border-box",
                              fontSize: "16px",
                              fontWeight: "400",
                              letterSpacing: "0.01em",
                              color: "#0A0A0C",
                              transition: "box-shadow .2s",
                            }}
                          />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "8px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".12s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              lineHeight: "22px",
                              color: "#414143",
                            }}
                          >
                            Business Address
                          </span>
                          <input
                            readOnly={true}
                            tabIndex={-1}
                            value="Brussels"
                            style={{
                              height: "48px",
                              borderRadius: "8px",
                              background: "#FFFFFF",
                              border: "none",
                              outline: "none",
                              padding: "0 14px",
                              boxSizing: "border-box",
                              fontSize: "16px",
                              fontWeight: "400",
                              letterSpacing: "0.01em",
                              color: "#0A0A0C",
                              transition: "box-shadow .2s",
                            }}
                          />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "8px",
                            position: "relative",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".18s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              lineHeight: "22px",
                              color: "#414143",
                            }}
                          >
                            Main Language
                          </span>
                          <div
                            style={{
                              height: "48px",
                              borderRadius: "8px",
                              background: "#FFFFFF",
                              display: "flex",
                              gap: "10px",
                              padding: "0 14px",
                              alignItems: "center",
                              boxSizing: "border-box",
                            }}
                          >
                            <span
                              style={{
                                flexGrow: "1",
                                fontFamily: OUTFIT,
                                fontWeight: "400",
                                fontSize: "16px",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                              }}
                            >
                              {v.lang}
                            </span>
                            <img
                              src="/work/stride/proto/chevron-down.svg"
                              alt=""
                              style={v.chev}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                {v.isDOb2 && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "204px",
                        width: "520px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "32px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "500",
                            fontSize: "32px",
                            lineHeight: "100%",
                            letterSpacing: "0.01em",
                            color: "#0A0A0C",
                          }}
                        >
                          What is the primary purpose of your website?
                        </span>
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "400",
                            fontSize: "20px",
                            lineHeight: "100%",
                            color: "#414143",
                          }}
                        >
                          This will help us find you some starting ideas and examples
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "24px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                          animationDelay: ".07s",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "baseline",
                            gap: "12px",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "20px",
                              lineHeight: "100%",
                              color: "#414143",
                            }}
                          >
                            Recommended
                          </span>
                          <span style={v.purposeHint2}>{v.purposeHint}</span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            flexWrap: "wrap",
                            gap: "20px",
                          }}
                        >
                          {v.chipsD.map((e, i) => (
                            <div
                              key={i}
                              {...(i === 6 ? hot("chip") : {})}
                              style={e.style}
                            >
                              <span style={e.iconStyle} />
                              <span
                                style={{
                                  fontFamily: OUTFIT,
                                  fontWeight: "400",
                                  fontSize: "16px",
                                  lineHeight: "100%",
                                  letterSpacing: "0.01em",
                                  color: "#0A0A0C",
                                }}
                              >
                                {e.label}
                              </span>
                              <span style={e.tick}>check</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                          animationDelay: ".14s",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "500",
                            fontSize: "16px",
                            lineHeight: "22px",
                            color: "#414143",
                          }}
                        >
                          Don’t see what you’re looking for?
                        </span>
                        <input
                          readOnly={true}
                          tabIndex={-1}
                          placeholder="Describe your site.."
                          value={v.siteDesc}
                          style={{
                            height: "48px",
                            borderRadius: "8px",
                            background: "#FFFFFF",
                            border: "none",
                            outline: "none",
                            padding: "0 14px",
                            boxSizing: "border-box",
                            fontSize: "14px",
                            fontWeight: "300",
                            letterSpacing: "0.01em",
                            color: "#0A0A0C",
                            transition: "box-shadow .2s",
                          }}
                        />
                      </div>
                    </div>
                  </>
                )}
                {v.isDOb3 && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "204px",
                        width: "520px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "32px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "500",
                            fontSize: "32px",
                            lineHeight: "100%",
                            letterSpacing: "0.01em",
                            color: "#0A0A0C",
                          }}
                        >
                          How do you want to create your website?
                        </span>
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "400",
                            fontSize: "20px",
                            lineHeight: "100%",
                            color: "#414143",
                          }}
                        >
                          We’ll get you started with personalized recommendations based
                          on your focus
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "24px",
                        }}
                      >
                        <div style={v.dCard3A}>
                          <div
                            style={{
                              width: "64px",
                              height: "64px",
                              borderRadius: "50%",
                              background: "#F9F9FA",
                              flexShrink: "0",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src="/work/stride/proto/ic-tools.svg"
                              alt=""
                              style={{
                                width: "32px",
                                height: "32px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "4px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "500",
                                fontSize: "20px",
                                lineHeight: "24px",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                              }}
                            >
                              Do it yourself
                            </span>
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "400",
                                fontSize: "16px",
                                lineHeight: "18px",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                              }}
                            >
                              Answer a couple of questions to build it
                            </span>
                          </div>
                        </div>
                        <div style={v.dCard3B}>
                          <div
                            style={{
                              width: "64px",
                              height: "64px",
                              borderRadius: "50%",
                              background: "#F9F9FA",
                              flexShrink: "0",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src="/work/stride/proto/ic-ai.svg"
                              alt=""
                              style={{
                                width: "33.2px",
                                height: "33.2px",
                              }}
                            />
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "4px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "500",
                                fontSize: "20px",
                                lineHeight: "24px",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                              }}
                            >
                              Do it for me
                            </span>
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "400",
                                fontSize: "16px",
                                lineHeight: "18px",
                                letterSpacing: "0.01em",
                                color: "#0A0A0C",
                              }}
                            >
                              Book a slot to connect with our expert
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                {v.isDFeat && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "150px",
                        width: "548px",
                        height: "716px",
                        overflow: "hidden",
                        paddingRight: "28px",
                        boxSizing: "border-box",
                      }}
                    >
                      <div
                        style={{
                          width: "520px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "28px",
                          paddingBottom: "8px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "12px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "32px",
                              lineHeight: "100%",
                              letterSpacing: "0.01em",
                              color: "#0A0A0C",
                            }}
                          >
                            Add features to your site
                          </span>
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "400",
                              fontSize: "18px",
                              lineHeight: "26px",
                              color: "#414143",
                            }}
                          >
                            Pick the tools you want live on day one. Everything stays
                            editable later.
                          </span>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "row",
                              gap: "8px",
                              alignItems: "center",
                              marginTop: "2px",
                            }}
                          >
                            <img
                              src="/work/stride/proto/ic-ai.svg"
                              alt=""
                              style={{
                                width: "16px",
                                height: "16px",
                              }}
                            />
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "400",
                                fontSize: "15px",
                                color: "#717680",
                              }}
                            >
                              Recommended for “
                              <span
                                style={{
                                  fontWeight: "500",
                                  color: "#0A0A0C",
                                }}
                              >
                                {v.pickedChip}
                              </span>
                              ”
                            </span>
                          </div>
                        </div>
                        <div
                          style={{
                            background: "#FFFFFF",
                            borderRadius: "8px",
                            padding: "0 20px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".07s",
                          }}
                        >
                          {v.featureRows.map((e, i) => (
                            <div key={i} style={e.row}>
                              <div style={e.tile}>
                                <span style={e.glyph}>{e.icon}</span>
                              </div>
                              <div
                                style={{
                                  flex: "1",
                                  minWidth: "0",
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "2px",
                                }}
                              >
                                <span style={e.title}>{e.name}</span>
                                <span
                                  style={{
                                    fontFamily: OUTFIT,
                                    fontWeight: "400",
                                    fontSize: "13px",
                                    lineHeight: "18px",
                                    color: "#717680",
                                  }}
                                >
                                  {e.sub}
                                </span>
                              </div>
                              <div style={e.check}>
                                <span style={e.checkInk}>check</span>
                              </div>
                            </div>
                          ))}
                          <div
                            style={{
                              borderTop: "1px solid #F1F1F4",
                              height: "54px",
                              display: "flex",
                              flexDirection: "row",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "400",
                                fontSize: "14px",
                                color: "#717680",
                              }}
                            >
                              {v.featureCount}
                            </span>
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "500",
                                fontSize: "14px",
                                color: "#0A0A0C",
                              }}
                            >
                              {v.featureAllLabel}
                            </span>
                          </div>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "14px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".12s",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "row",
                              gap: "6px",
                              alignItems: "center",
                              alignSelf: "flex-start",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "500",
                                fontSize: "16px",
                                color: "#0A0A0C",
                              }}
                            >
                              Explore more features
                            </span>
                            <span style={v.exploreChev}>expand_more</span>
                          </div>
                          <div style={v.exploreWrap}>
                            {v.extraChips.map((e, i) => (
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
                {v.isDAction && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "150px",
                        width: "548px",
                        height: "716px",
                        overflow: "hidden",
                        paddingRight: "28px",
                        boxSizing: "border-box",
                      }}
                    >
                      <div
                        style={{
                          width: "520px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "28px",
                          paddingBottom: "8px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "12px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "32px",
                              lineHeight: "38px",
                              letterSpacing: "0.01em",
                              color: "#0A0A0C",
                            }}
                          >
                            What should visitors do first?
                          </span>
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "400",
                              fontSize: "18px",
                              lineHeight: "26px",
                              color: "#414143",
                            }}
                          >
                            Pick one. It becomes the main button everywhere on your
                            site.
                          </span>
                        </div>
                        <div
                          style={{
                            background: "#FFFFFF",
                            borderRadius: "12px",
                            padding: "20px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".06s",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "row",
                              alignItems: "center",
                              gap: "10px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "500",
                                fontSize: "11px",
                                letterSpacing: "0.14em",
                                color: "#95979B",
                              }}
                            >
                              LIVE PREVIEW
                            </span>
                            <div
                              style={{
                                flex: "1",
                              }}
                            />
                            <span
                              style={{
                                fontFamily: OUTFIT,
                                fontWeight: "400",
                                fontSize: "13px",
                                color: "#B4B4BA",
                              }}
                            >
                              yourbusiness.site
                            </span>
                          </div>
                          <div
                            style={{
                              borderRadius: "10px",
                              overflow: "hidden",
                              boxShadow: "inset 0 0 0 1px #ECECEF",
                            }}
                          >
                            <div
                              style={{
                                height: "30px",
                                background: "#F4F4F5",
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: "6px",
                                padding: "0 14px",
                              }}
                            >
                              <div
                                style={{
                                  width: "7px",
                                  height: "7px",
                                  borderRadius: "4px",
                                  background: "#DCDCE1",
                                }}
                              />
                              <div
                                style={{
                                  width: "7px",
                                  height: "7px",
                                  borderRadius: "4px",
                                  background: "#DCDCE1",
                                }}
                              />
                              <div
                                style={{
                                  width: "7px",
                                  height: "7px",
                                  borderRadius: "4px",
                                  background: "#DCDCE1",
                                }}
                              />
                              <div
                                style={{
                                  flex: "1",
                                }}
                              />
                              <div
                                style={{
                                  height: "14px",
                                  width: "180px",
                                  borderRadius: "7px",
                                  background: "#EAEAEE",
                                }}
                              />
                              <div
                                style={{
                                  flex: "1",
                                }}
                              />
                            </div>
                            <div
                              style={{
                                background: "#FFFFFF",
                                padding: "13px 16px",
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: "14px",
                                borderBottom: "1px solid #F1F1F4",
                              }}
                            >
                              <img
                                src="/work/stride/proto/mark.svg"
                                alt=""
                                style={{
                                  width: "36px",
                                  height: "21px",
                                  flexShrink: "0",
                                }}
                              />
                              <div
                                style={{
                                  flex: "1",
                                  display: "flex",
                                  flexDirection: "row",
                                  gap: "10px",
                                  alignItems: "center",
                                }}
                              >
                                <div
                                  style={{
                                    width: "34px",
                                    height: "6px",
                                    borderRadius: "3px",
                                    background: "#E9E9ED",
                                  }}
                                />
                                <div
                                  style={{
                                    width: "26px",
                                    height: "6px",
                                    borderRadius: "3px",
                                    background: "#EFEFF2",
                                  }}
                                />
                                <div
                                  style={{
                                    width: "30px",
                                    height: "6px",
                                    borderRadius: "3px",
                                    background: "#EFEFF2",
                                  }}
                                />
                              </div>
                              <div style={v.previewBtn}>
                                <span
                                  style={{
                                    fontFamily: OUTFIT,
                                    fontWeight: "500",
                                    fontSize: "15px",
                                    color: "#FFFFFF",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  {v.previewLabel}
                                </span>
                              </div>
                            </div>
                            <div
                              style={{
                                background: "#FBFBFC",
                                padding: "22px 16px 24px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "10px",
                              }}
                            >
                              <div
                                style={{
                                  height: "11px",
                                  width: "66%",
                                  borderRadius: "6px",
                                  background: "#E4E4E8",
                                }}
                              />
                              <div
                                style={{
                                  height: "11px",
                                  width: "44%",
                                  borderRadius: "6px",
                                  background: "#EFEFF2",
                                }}
                              />
                              <div style={v.previewGhost}>
                                <span style={v.previewGhostInk}>{v.previewLabel}</span>
                              </div>
                            </div>
                          </div>
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "400",
                              fontSize: "13px",
                              lineHeight: "19px",
                              color: "#717680",
                            }}
                          >
                            Shown in your header and repeated in the hero on every page.
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "14px",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".12s",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "row",
                              flexWrap: "wrap",
                              gap: "12px",
                            }}
                          >
                            {v.actionChips.map((e, i) => (
                              <div key={i} style={e.style}>
                                <span style={e.glyph}>{e.icon}</span>
                                <span style={e.ink}>{e.label}</span>
                              </div>
                            ))}
                          </div>
                          <span style={v.actionNote}>{v.actionNoteText}</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                {v.isDDone && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "268px",
                        width: "520px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                      }}
                    >
                      <div
                        style={{
                          position: "relative",
                          width: "148px",
                          height: "148px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="148"
                          height="148"
                          viewBox="0 0 100 100"
                          style={{
                            position: "absolute",
                            left: "0",
                            top: "0",
                            transform: "rotate(-90deg)",
                          }}
                        >
                          <circle
                            cx="50"
                            cy="50"
                            r="44"
                            fill="none"
                            stroke="#DCDCE1"
                            strokeWidth="0.8"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="44"
                            fill="none"
                            stroke="#0A0A0C"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeDasharray="276"
                            style={{
                              animation:
                                "sp-drawRing 1.15s cubic-bezier(.4,0,.2,1) both",
                              animationDelay: ".1s",
                            }}
                          />
                        </svg>
                        <div
                          style={{
                            position: "absolute",
                            width: "118px",
                            height: "118px",
                            borderRadius: "50%",
                            boxShadow: "inset 0 0 0 1px #E4E4E8",
                            animation:
                              "sp-ringPulse 3s cubic-bezier(.2,.8,.2,1) 1.2s infinite",
                          }}
                        />
                        <div
                          style={{
                            position: "relative",
                            width: "96px",
                            height: "96px",
                            borderRadius: "50%",
                            background: "#0A0A0C",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 14px 30px rgba(10,13,18,0.20)",
                            animation: "sp-popIn .6s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".42s",
                          }}
                        >
                          <img
                            src="/work/stride/proto/mark.svg"
                            alt=""
                            style={{
                              width: "50px",
                              height: "29px",
                              filter: "brightness(0) invert(1)",
                            }}
                          />
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px",
                          marginTop: "32px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "400",
                            fontSize: "40px",
                            lineHeight: "46px",
                            letterSpacing: "-0.01em",
                            color: "#0A0A0C",
                            animation: "sp-enterUp .55s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".34s",
                          }}
                        >
                          Your workspace is ready
                        </span>
                        <span
                          style={{
                            width: "440px",
                            fontFamily: OUTFIT,
                            fontWeight: "400",
                            fontSize: "18px",
                            lineHeight: "26px",
                            color: "#717680",
                            animation: "sp-enterUp .55s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".4s",
                          }}
                        >
                          We’ve set up your account. You can change any of this later in
                          settings.
                        </span>
                      </div>
                      <div
                        style={{
                          width: "520px",
                          display: "flex",
                          flexDirection: "column",
                          marginTop: "44px",
                          borderTop: "1px solid #E9EAEB",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "16px 0",
                            borderBottom: "1px solid #E9EAEB",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".48s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "400",
                              fontSize: "16px",
                              color: "#717680",
                            }}
                          >
                            Business
                          </span>
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              color: "#0A0A0C",
                            }}
                          >
                            Alex Bistro
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "16px 0",
                            borderBottom: "1px solid #E9EAEB",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".54s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "400",
                              fontSize: "16px",
                              color: "#717680",
                            }}
                          >
                            Category
                          </span>
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              color: "#0A0A0C",
                            }}
                          >
                            {v.pickedChip}
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "16px 0",
                            borderBottom: "1px solid #E9EAEB",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".6s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "400",
                              fontSize: "16px",
                              color: "#717680",
                            }}
                          >
                            Language
                          </span>
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              color: "#0A0A0C",
                            }}
                          >
                            {v.lang}
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "16px 0",
                            borderBottom: "1px solid #E9EAEB",
                            animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".66s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "400",
                              fontSize: "16px",
                              color: "#717680",
                            }}
                          >
                            Build method
                          </span>
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              color: "#0A0A0C",
                            }}
                          >
                            {v.pickedBuild}
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "20px",
                          alignItems: "center",
                          marginTop: "44px",
                        }}
                      >
                        <div
                          {...hot("dash")}
                          style={{
                            height: "48px",
                            padding: "0 32px",
                            borderRadius: "24px",
                            background: "#0A0A0C",
                            display: "flex",
                            alignItems: "center",
                            animation: "sp-enterUp .55s cubic-bezier(.2,.8,.2,1) both",
                            animationDelay: ".74s",
                            transition: "transform .18s, box-shadow .18s",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "16px",
                              color: "#FFFFFF",
                            }}
                          >
                            Go to dashboard
                          </span>
                        </div>
                        <span
                          style={{
                            fontFamily: OUTFIT,
                            fontWeight: "400",
                            fontSize: "16px",
                            color: "#717680",
                            animation: "sp-fadeIn .5s both",
                            animationDelay: ".8s",
                          }}
                        >
                          Restart the flow
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
            {v.isDCheck && (
              <>
                <div style={v.fullLayer}>
                  <div
                    style={{
                      minHeight: "1024px",
                    }}
                  >
                    <div
                      style={{
                        height: "72px",
                        background: "#FFFFFF",
                        borderBottom: "1px solid #ECECEF",
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0 48px",
                        position: "sticky",
                        top: "0",
                        zIndex: "2",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "8px",
                          alignItems: "center",
                          fontFamily: OUTFIT,
                          fontWeight: "400",
                          fontSize: "15px",
                          color: "#0A0A0C",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: SYMBOLS,
                            fontVariationSettings: "'wght' 300",
                            fontSize: "19px",
                          }}
                        >
                          arrow_back
                        </span>
                        <span>Back</span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "10px",
                        }}
                      >
                        <div style={v.cpStep1} />
                        <div style={v.cpStep2} />
                        <div style={v.cpStep3} />
                        <div style={v.cpStep4} />
                      </div>
                      <span
                        style={{
                          fontFamily: OUTFIT,
                          fontWeight: "400",
                          fontSize: "15px",
                          color: "#717680",
                        }}
                      >
                        Skip
                      </span>
                    </div>
                    <div
                      style={{
                        width: "520px",
                        margin: "0 auto",
                        padding: "72px 0 80px",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: OUTFIT,
                          fontWeight: "500",
                          fontSize: "36px",
                          lineHeight: "42px",
                          letterSpacing: "-0.01em",
                          color: "#0A0A0C",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                        }}
                      >
                        {v.cpTitle}
                      </span>
                      <span
                        style={{
                          fontFamily: OUTFIT,
                          fontWeight: "400",
                          fontSize: "17px",
                          lineHeight: "25px",
                          color: "#717680",
                          marginTop: "8px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                          animationDelay: ".05s",
                        }}
                      >
                        {v.cpSub}
                      </span>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "9px",
                          marginTop: "32px",
                          animation: "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                          animationDelay: ".1s",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "baseline",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "400",
                              fontSize: "13px",
                              color: "#717680",
                            }}
                          >
                            {v.cpProgressLabel}
                          </span>
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "500",
                              fontSize: "13px",
                              color: "#0A0A0C",
                            }}
                          >
                            {v.cpPct}
                          </span>
                        </div>
                        <div
                          style={{
                            height: "6px",
                            borderRadius: "3px",
                            background: "#E9EAEB",
                            overflow: "hidden",
                          }}
                        >
                          <div style={v.cpBar} />
                        </div>
                      </div>
                      <div style={v.cpSavedToggleWrap}>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            gap: "6px",
                            alignItems: "center",
                            alignSelf: "flex-start",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: OUTFIT,
                              fontWeight: "400",
                              fontSize: "14px",
                              color: "#717680",
                            }}
                          >
                            {v.cpSavedLabel}
                          </span>
                          <span style={v.cpSavedChev}>expand_more</span>
                        </div>
                        <div style={v.cpSavedList}>
                          {v.cpSaved.map((e, i) => (
                            <div key={i} style={e.row}>
                              <span style={e.glyph}>check</span>
                              <span style={e.ink}>{e.label}</span>
                              <div
                                style={{
                                  flex: "1",
                                }}
                              />
                              <span style={e.editInk}>Edit</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div style={v.cpStage}>
                        {v.cpHasTask && (
                          <>
                            <div style={v.cpCard}>
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "row",
                                  alignItems: "center",
                                  gap: "10px",
                                }}
                              >
                                <span
                                  style={{
                                    fontFamily: OUTFIT,
                                    fontWeight: "500",
                                    fontSize: "11px",
                                    letterSpacing: "0.14em",
                                    color: "#95979B",
                                  }}
                                >
                                  {v.cpStepLabel}
                                </span>
                                <div
                                  style={{
                                    flex: "1",
                                  }}
                                />
                                <span
                                  style={{
                                    fontFamily: OUTFIT,
                                    fontWeight: "400",
                                    fontSize: "12px",
                                    color: "#95979B",
                                  }}
                                >
                                  {v.cpTaskTime}
                                </span>
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "5px",
                                }}
                              >
                                <span
                                  style={{
                                    fontFamily: OUTFIT,
                                    fontWeight: "500",
                                    fontSize: "20px",
                                    lineHeight: "26px",
                                    color: "#0A0A0C",
                                  }}
                                >
                                  {v.cpTaskTitle}
                                </span>
                                <span
                                  style={{
                                    fontFamily: OUTFIT,
                                    fontWeight: "400",
                                    fontSize: "15px",
                                    lineHeight: "21px",
                                    color: "#717680",
                                  }}
                                >
                                  {v.cpTaskHint}
                                </span>
                              </div>
                              {v.cpIsArea && (
                                <>
                                  <textarea
                                    readOnly={true}
                                    tabIndex={-1}
                                    placeholder={v.cpTaskPh}
                                    value={v.cpDraft}
                                    style={{
                                      width: "100%",
                                      height: "106px",
                                      border: "none",
                                      outline: "none",
                                      boxShadow: "inset 0 0 0 1px #E4E4E8",
                                      borderRadius: "8px",
                                      background: "#FFFFFF",
                                      padding: "14px",
                                      boxSizing: "border-box",
                                      fontFamily: OUTFIT,
                                      fontSize: "15px",
                                      fontWeight: "400",
                                      lineHeight: "22px",
                                      color: "#0A0A0C",
                                      resize: "none",
                                      transition: "box-shadow .2s",
                                    }}
                                  />
                                </>
                              )}
                              {v.cpIsText && (
                                <>
                                  <input
                                    readOnly={true}
                                    tabIndex={-1}
                                    placeholder={v.cpTaskPh}
                                    value={v.cpDraft}
                                    style={{
                                      width: "100%",
                                      height: "52px",
                                      border: "none",
                                      outline: "none",
                                      boxShadow: "inset 0 0 0 1px #E4E4E8",
                                      borderRadius: "8px",
                                      background: "#FFFFFF",
                                      padding: "0 14px",
                                      boxSizing: "border-box",
                                      fontFamily: OUTFIT,
                                      fontSize: "15px",
                                      fontWeight: "400",
                                      color: "#0A0A0C",
                                      transition: "box-shadow .2s",
                                    }}
                                  />
                                </>
                              )}
                              {v.cpIsChoice && (
                                <>
                                  <div
                                    style={{
                                      display: "flex",
                                      flexDirection: "row",
                                      flexWrap: "wrap",
                                      gap: "8px",
                                    }}
                                  >
                                    {v.cpChoices.map((e, i) => (
                                      <div
                                        key={i}
                                        {...(e.label === HOURS ? hot("hours") : {})}
                                        style={e.style}
                                      >
                                        <span style={e.ink}>{e.label}</span>
                                      </div>
                                    ))}
                                  </div>
                                </>
                              )}
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "row",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  gap: "12px",
                                  marginTop: "2px",
                                }}
                              >
                                <span style={v.cpCounter}>{v.cpCounterText}</span>
                                <div {...hot("save")} style={v.cpSaveBtn}>
                                  <span style={v.cpSaveInk}>Save</span>
                                  <span style={v.cpSaveGlyph}>arrow_forward</span>
                                </div>
                              </div>
                            </div>
                            <div style={v.cpSkipWrap}>
                              <span
                                style={{
                                  fontFamily: OUTFIT,
                                  fontWeight: "400",
                                  fontSize: "13px",
                                  color: "#95979B",
                                }}
                              >
                                Do this one later
                              </span>
                            </div>
                          </>
                        )}
                        {v.cpAllDone && (
                          <>
                            <div
                              style={{
                                background: "#FFFFFF",
                                borderRadius: "12px",
                                padding: "20px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "16px",
                                animation:
                                  "sp-enterUp .5s cubic-bezier(.2,.8,.2,1) both",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "row",
                                  alignItems: "center",
                                  gap: "8px",
                                }}
                              >
                                <span
                                  style={{
                                    fontFamily: OUTFIT,
                                    fontWeight: "500",
                                    fontSize: "11px",
                                    letterSpacing: "0.14em",
                                    color: "#95979B",
                                  }}
                                >
                                  READY TO PUBLISH
                                </span>
                                <div
                                  style={{
                                    flex: "1",
                                  }}
                                />
                                <span
                                  style={{
                                    fontFamily: OUTFIT,
                                    fontWeight: "400",
                                    fontSize: "13px",
                                    color: "#B4B4BA",
                                  }}
                                >
                                  yourbusiness.site
                                </span>
                              </div>
                              <div
                                style={{
                                  borderRadius: "10px",
                                  overflow: "hidden",
                                  boxShadow: "inset 0 0 0 1px #ECECEF",
                                }}
                              >
                                <div
                                  style={{
                                    height: "30px",
                                    background: "#F4F4F5",
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: "6px",
                                    padding: "0 14px",
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "7px",
                                      height: "7px",
                                      borderRadius: "4px",
                                      background: "#DCDCE1",
                                    }}
                                  />
                                  <div
                                    style={{
                                      width: "7px",
                                      height: "7px",
                                      borderRadius: "4px",
                                      background: "#DCDCE1",
                                    }}
                                  />
                                  <div
                                    style={{
                                      width: "7px",
                                      height: "7px",
                                      borderRadius: "4px",
                                      background: "#DCDCE1",
                                    }}
                                  />
                                </div>
                                <div
                                  style={{
                                    background: "#FFFFFF",
                                    padding: "13px 16px",
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: "14px",
                                    borderBottom: "1px solid #F1F1F4",
                                  }}
                                >
                                  <img
                                    src="/work/stride/proto/mark.svg"
                                    alt=""
                                    style={{
                                      width: "36px",
                                      height: "21px",
                                      flexShrink: "0",
                                    }}
                                  />
                                  <div
                                    style={{
                                      flex: "1",
                                      display: "flex",
                                      flexDirection: "row",
                                      gap: "8px",
                                      alignItems: "center",
                                    }}
                                  >
                                    <div
                                      style={{
                                        width: "34px",
                                        height: "6px",
                                        borderRadius: "3px",
                                        background: "#E9E9ED",
                                      }}
                                    />
                                    <div
                                      style={{
                                        width: "26px",
                                        height: "6px",
                                        borderRadius: "3px",
                                        background: "#EFEFF2",
                                      }}
                                    />
                                  </div>
                                  <div style={v.previewBtn}>
                                    <span
                                      style={{
                                        fontFamily: OUTFIT,
                                        fontWeight: "500",
                                        fontSize: "15px",
                                        color: "#FFFFFF",
                                        whiteSpace: "nowrap",
                                      }}
                                    >
                                      {v.previewLabel}
                                    </span>
                                  </div>
                                </div>
                                <div
                                  style={{
                                    background: "#FBFBFC",
                                    padding: "22px 18px 24px",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "8px",
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: OUTFIT,
                                      fontWeight: "500",
                                      fontSize: "24px",
                                      lineHeight: "30px",
                                      letterSpacing: "-0.01em",
                                      color: "#0A0A0C",
                                    }}
                                  >
                                    Alex Bistro
                                  </span>
                                  <span
                                    style={{
                                      fontFamily: OUTFIT,
                                      fontWeight: "400",
                                      fontSize: "14px",
                                      lineHeight: "20px",
                                      color: "#717680",
                                    }}
                                  >
                                    {v.cpPubDesc}
                                  </span>
                                  <div
                                    style={{
                                      display: "flex",
                                      flexDirection: "row",
                                      flexWrap: "wrap",
                                      gap: "10px",
                                      marginTop: "6px",
                                    }}
                                  >
                                    <div style={v.cpPubMetaRow}>
                                      <span style={v.cpPubGlyph}>schedule</span>
                                      <span style={v.cpPubMetaInk}>{v.cpPubHours}</span>
                                    </div>
                                    <div style={v.cpPubMetaRow}>
                                      <span style={v.cpPubGlyph}>mail</span>
                                      <span style={v.cpPubMetaInk}>{v.cpPubEmail}</span>
                                    </div>
                                    <div style={v.cpPubMetaRow}>
                                      <span style={v.cpPubGlyph}>link</span>
                                      <span style={v.cpPubMetaInk}>
                                        {v.cpPubSocial}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <span
                                style={{
                                  fontFamily: OUTFIT,
                                  fontWeight: "400",
                                  fontSize: "13px",
                                  lineHeight: "19px",
                                  color: "#717680",
                                }}
                              >
                                Everything you added is live on this page. Tap any
                                completed detail above to change it.
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                      <div {...hot("publish")} style={v.publishBtn}>
                        <span style={v.publishGlyph}>lock</span>
                        <span style={v.publishInk}>{v.publishLabel}</span>
                      </div>
                      <span
                        style={{
                          fontFamily: OUTFIT,
                          fontWeight: "400",
                          fontSize: "13px",
                          textAlign: "center",
                          color: "#95979B",
                          marginTop: "12px",
                        }}
                      >
                        {v.cpFooter}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}
            <div style={v.dObBar}>
              <div
                style={{
                  position: "absolute",
                  left: "0",
                  top: "894px",
                  width: "1440px",
                  height: "2px",
                  background: "#E9EAEB",
                }}
              />
              <span style={v.dSkipStyle}>Skip</span>
              <div {...hot("next")} style={v.dNextBtn}>
                <span style={v.nextInk}>{v.nextLabel}</span>
              </div>
            </div>
          </div>
          {"      "}
        </>
      )}
      {v.isDashDesktop && (
        <>
          <div
            style={{
              position: "relative",
              width: "1440px",
              height: "1024px",
              overflow: "hidden",
              background: "#f2f2f3",
            }}
          >
            <div style={v.dashStage}>
              <img
                src="/work/stride/proto/dashboard-desktop.jpg"
                alt="The Stride dashboard for Alex Bistro: the live website, visits this week, quick actions, reservations and the inbox"
                style={{
                  position: "absolute",
                  left: "0",
                  top: "0",
                  width: "100%",
                  height: "100%",
                }}
              />
            </div>
            <div style={v.dashLoader}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "14px",
                  alignItems: "center",
                  animation: "sp-markRise .5s cubic-bezier(.2,.8,.2,1) both",
                }}
              >
                <img
                  src="/work/stride/proto/mark.svg"
                  alt="Stride"
                  style={{
                    width: "62px",
                    height: "36px",
                    filter: "brightness(0) invert(1)",
                  }}
                />
                <span
                  style={{
                    fontFamily: OUTFIT,
                    fontWeight: "400",
                    fontSize: "34px",
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                  }}
                >
                  Stride
                </span>
              </div>
              <div
                style={{
                  width: "240px",
                  height: "3px",
                  borderRadius: "3px",
                  background: "rgba(255,255,255,0.16)",
                  overflow: "hidden",
                  marginTop: "34px",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "3px",
                    background: "#FFFFFF",
                    transformOrigin: "left center",
                    animation: "sp-loadBar 1.05s cubic-bezier(.4,.1,.2,1) both",
                  }}
                />
              </div>
              <span
                style={{
                  marginTop: "14px",
                  fontFamily: OUTFIT,
                  fontWeight: "400",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.7)",
                  animation: "sp-loadPulse 1.6s ease-in-out infinite",
                }}
              >
                Preparing your dashboard
              </span>
            </div>
          </div>
        </>
      )}
    </>
  );
}
