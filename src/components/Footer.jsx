import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h4 id="contact">Contact</h4>
          <p>
            Email:{" "}
            <a href="mailto:truongtienminh0501@gmail.com">
              truongtienminh0501@gmail.com
            </a>
          </p>
        </div>
        <div>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
