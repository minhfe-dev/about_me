import React from "react";

export default function Hero({
  name = "Nguyễn Văn A",
  role = "Frontend Developer",
}) {
  return (
    <section className="hero-section container" id="home">
      <div className="hero-inner">
        <div className="hero-text">
          <h2>Xin chào, mình là</h2>
          <h1>{name}</h1>
          <p className="hero-role">
            {role} — thiết kế giao diện và trải nghiệm người dùng.
          </p>
          <div className="hero-ctas">
            <a className="btn primary" href="#projects">
              Xem dự án
            </a>
            <a className="btn" href="#contact">
              Liên hệ
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden>
          <div className="hero-card">
            {/* placeholder visual, can be replaced with image */}
            <svg
              width="160"
              height="160"
              viewBox="0 0 160 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="160" height="160" rx="16" fill="url(#g)" />
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#0ea5e9" />
                  <stop offset="1" stopColor="#60a5fa" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
