import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("Vui lòng điền đầy đủ thông tin.");
      return;
    }
    // placeholder - no backend; simulate success
    setStatus("Đã gửi! Mình sẽ phản hồi sớm.");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="section contact container">
      <h2>Liên hệ</h2>
      <form onSubmit={onSubmit} className="contact-form">
        <label>
          Tên
          <input name="name" value={form.name} onChange={onChange} />
        </label>
        <label>
          Email
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            type="email"
          />
        </label>
        <label>
          Tin nhắn
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            rows={6}
          />
        </label>
        <div className="form-actions">
          <button className="btn primary" type="submit">
            Gửi
          </button>
          <span className="status">{status}</span>
        </div>
      </form>
    </section>
  );
}
