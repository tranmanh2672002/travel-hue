"use client";

import { useEffect, useRef, useState } from "react";
import { setupMotion } from "./motion";
import Image from "next/image";
import { scenes, days, partners, policies } from "./tour";
import credits from "./credits.json";

const number = (n: number) => String(n + 1).padStart(2, "0");
export default function Tour() {
  const [index, setIndex] = useState(0);
  const [panel, setPanel] = useState("menu");
  const [message, setMessage] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLElement>(null);
  const day = [0, 0, 1, 1, 2, 2, 3][index] || 0;
  function open(name: string) {
    setPanel(name);
    modal.current?.showModal();
    if (modal.current) modal.current.scrollTop = 0;
  }
  const motion = useRef<ReturnType<typeof setupMotion> | null>(null);
  function go(n: number) {
    modal.current?.close();
    motion.current?.go(n);
  }
  async function share() {
    try {
      const url = location.origin;
      if (navigator.share)
        await navigator.share({ title: "Nét đẹp Cố đô Huế", url });
      else {
        await navigator.clipboard.writeText(url);
        setMessage("Đã sao chép liên kết");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") setMessage(location.origin);
    }
  }
  useEffect(() => {
    const controller = setupMotion(scroll.current!, setIndex);
    motion.current = controller;
    return () => controller.destroy();
  }, []);
  return (
    <>
      <header>
        <button
          className="logo"
          onClick={() => go(0)}
          aria-label="Về trang bìa"
        >
          <svg
            viewBox="0 0 72 50"
            width="50"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M1 44h70v4H1zM5 33h62v10H42v-4a6 6 0 0 0-12 0v4H5zm4-12h4v9H9zm13 0h4v9h-4zm24 0h4v9h-4zm13 0h4v9h-4zM1 15q9 4 16-6 7 10 16 6l-5 6H6zm38 0q9 4 16-6 7 10 16 6l-5 6H44zM17 6q11 4 19-6 8 10 19 6l-6 7H23zm11 8h16v10H28zM0 26q18 6 36-7 18 13 36 7l-6 6H6z" />
          </svg>
          Huế
        </button>
        <button className="menu" onClick={() => open("menu")}>
          Mục lục <i />
        </button>
      </header>
      <nav aria-label="Chọn slide">
        {scenes.map((s, i) => (
          <button
            key={i}
            aria-label={s[1]}
            aria-current={index === i ? "step" : undefined}
            onClick={() => go(i)}
          />
        ))}
      </nav>
      <main
        ref={scroll}
        tabIndex={0}
        aria-label="Hành trình Huế"
        onKeyDown={(e) => {
          if (
            ["ArrowDown", "ArrowUp", "PageDown", "PageUp"].includes(e.key) &&
            e.currentTarget.scrollHeight &&
            e.currentTarget.children[index].clientHeight <=
              e.currentTarget.clientHeight + 2
          ) {
            e.preventDefault();
            go(index + (/Down/.test(e.key) ? 1 : -1));
          }
        }}
      >
        <section id="slide-1" className="hero arrive">
          <div className="sky" />
          <div className="flock" aria-hidden="true">
            {[0, 1, 2].map((n) => (
              <div className="bird" key={n}>
                <svg viewBox="0 0 42 23">
                  <path d="M21 12Q13 2 0 3Q12 6 21 16Q29 6 42 4Q29 2 21 12" />
                  <ellipse cx="21" cy="14" rx="2.8" ry="1.45" />
                </svg>
              </div>
            ))}
          </div>
          <div className="title">
            <div className="script">Nét đẹp</div>
            <h1>Cố đô Huế</h1>
            <div className="route">
              Hà Nội <em>◆</em> Huế <em>◆</em> 3 ngày 2 đêm
            </div>
          </div>
          <Image
            className="gate"
            src="/assets/gate.webp"
            width={1600}
            height={741}
            alt="Ngọ Môn"
            unoptimized
            loading="eager"
            fetchPriority="high"
          />
          <div aria-hidden="true" className="clouds" />
          <div aria-hidden="true" className="clouds east" />
        </section>
        {scenes.slice(1).map(([label, title, copy, pic], k) => {
          const i = k + 1;
          return (
            <section
              id={"slide-" + (i + 1)}
              key={title}
              className={"story " + (i === index ? "active" : "")}
            >
              <div className="photo">
                <picture>
                  <source
                    media="(max-width: 800px)"
                    srcSet={`/photos/${pic}-1080.webp`}
                  />
                  <Image
                    src={`/photos/${pic}-1550.webp`}
                    alt={credits[k][0].split(" · ")[0]}
                    fill
                    unoptimized
                    loading={i === 1 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </picture>
              </div>
              {i === 4 && (
                <svg
                  className="fan"
                  aria-hidden="true"
                  viewBox="-100 -105 200 120"
                >
                  {Array.from({ length: 45 }, (_, n) => (
                    <g key={n} transform={`rotate(${(n - 22) * 3.3})`}>
                      <path
                        stroke={
                          ["#bf3220", "#e8ae42", "#9e241a"][Math.floor(n / 15)]
                        }
                        strokeWidth="4"
                        d="M0 0V-99"
                      />
                      <path stroke="#ebc67f" strokeWidth="1.4" d="M0 0V-46" />
                    </g>
                  ))}
                </svg>
              )}
              <article>
                <small>{label}</small>
                <h2>{title}</h2>
                {i === 1 && <strong>16 – 18 tháng 3, 2027</strong>}
                {i === 10 && (
                  <strong className="price">
                    4.688.205 <span>VNĐ/người</span>
                  </strong>
                )}
                {copy && <p>{copy}</p>}
                {i === 1 && (
                  <div className="flight">
                    Hà Nội
                    <svg viewBox="0 0 150 30" aria-hidden="true">
                      <path
                        d="M2 26Q75 -18 148 26"
                        stroke="currentColor"
                        fill="none"
                        strokeWidth="2"
                      />
                    </svg>
                    Huế
                  </div>
                )}
                {i >= 2 && i <= 6 && (
                  <button className="action" onClick={() => open("time")}>
                    Lịch trình ngày {i < 4 ? 1 : i < 6 ? 2 : 3} <span>↗</span>
                  </button>
                )}
                {i === 1 && (
                  <button className="action" onClick={() => go(2)}>
                    Bắt đầu hành trình ↓
                  </button>
                )}
                {i === 7 && (
                  <button className="action" onClick={() => open("food")}>
                    Bữa ăn theo ngày ↗
                  </button>
                )}
                {i === 8 &&
                  partners.map(([role, name]) => (
                    <div className="row" key={role}>
                      <b>{role}</b>
                      {name}
                    </div>
                  ))}
                {i === 9 &&
                  policies.map(([name], n) => (
                    <button
                      className="policy"
                      key={name}
                      onClick={() => open(String(n))}
                    >
                      {name}
                      <span>＋</span>
                    </button>
                  ))}
                {i === 10 && (
                  <>
                    <button className="action" onClick={share}>
                      Chia sẻ ↗
                    </button>{" "}
                    <button className="again" onClick={() => go(0)}>
                      Xem lại ↺
                    </button>
                    <div role="status">{message}</div>
                  </>
                )}
              </article>
            </section>
          );
        })}
      </main>
      <footer className={index ? "ink" : ""}>
        <span>
          {number(index)} <i /> 11
        </span>
        <button onClick={() => go(index === 10 ? 0 : index + 1)}>
          {index === 0 ? (
            <>
              <span className="desktop">Cuộn để khám phá</span>
              <span className="mobile">Vuốt để khám phá</span>
            </>
          ) : index === 10 ? (
            "Về đầu"
          ) : (
            "Tiếp theo"
          )}
          <b>{index === 10 ? "↑" : "↓"}</b>
        </button>
        <div>
          <button
            disabled={!index}
            aria-label="Slide trước"
            onClick={() => go(index - 1)}
          >
            ↑
          </button>
          <button
            disabled={index === 10}
            aria-label="Slide sau"
            onClick={() => go(index + 1)}
          >
            ↓
          </button>
        </div>
      </footer>
      <dialog
        ref={modal}
        aria-labelledby="heading"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <aside>
          <button
            className="close"
            aria-label="Đóng"
            onClick={() => modal.current?.close()}
          >
            ×
          </button>
          <h3 id="heading">
            {panel === "menu"
              ? "Mục lục"
              : panel === "time"
                ? "Ngày " + day
                : panel === "food"
                  ? "Bữa ăn"
                  : panel === "credits"
                    ? "Nguồn ảnh"
                    : policies[+panel]?.[0]}
          </h3>
          {panel === "menu" ? (
            <>
              {scenes.map(([label, title], i) => (
                <button className="policy" key={label} onClick={() => go(i)}>
                  {number(i)} · {i > 1 && i < 7 ? label + " — " : ""}
                  {title}
                </button>
              ))}
              <button className="again" onClick={() => open("credits")}>
                Nguồn ảnh ↗
              </button>
            </>
          ) : panel === "time" ? (
            days[day - 1]?.map(([time, line]) => (
              <div className="row" key={time}>
                <b>{time}</b>
                {line}
              </div>
            ))
          ) : panel === "food" ? (
            [
              "Cơm Huế O Én · Cây Sung Quán",
              "Golden Land Coffee & Food · Cơm Niêu Khải Hoàn · Không Gian Xưa",
              "Bún bò Huế O Xuân · Cơm Hến O Én",
            ].map((s, i) => (
              <p key={s}>
                Ngày {i + 1} · {s}
              </p>
            ))
          ) : panel === "credits" ? (
            <>
              <p>
                Ảnh bìa từ thiết kế Canva của nhóm. Ảnh Wikimedia Commons đã
                được thu nhỏ và cắt theo màn hình.
              </p>
              {credits.map(([name, url, license]) => (
                <p key={name}>
                  <a href={url}>{name}</a> ·{" "}
                  {license ? (
                    <a
                      href={
                        "https://creativecommons.org/licenses/" + license + "/"
                      }
                    >
                      CC {license.toUpperCase()}
                    </a>
                  ) : (
                    "Phạm vi công cộng"
                  )}
                </p>
              ))}
              <a href="https://www.khamtran.com">www.khamtran.com</a>
            </>
          ) : (
            <p>{policies[+panel]?.[1]}</p>
          )}
        </aside>
      </dialog>
    </>
  );
}
