import React from "react";

export default function About({
  bio = "Xin chào! Mình là ... (thêm giới thiệu ngắn).",
}) {
  return (
    <section id="about" className="section about container">
      <h2>Giới thiệu</h2>
      <p>{bio}</p>
    </section>
  );
}
