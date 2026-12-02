"use client";

import { useEffect } from "react";

// 스크롤 시 nav 테두리, 섹션 등장 애니메이션, 첫 화면 눈송이
export default function Effects() {
  useEffect(() => {
    const nav = document.getElementById("nav");
    const onScroll = () => nav?.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const flakes = [];
    const hero = document.querySelector(".hero");
    if (hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (let i = 0; i < 14; i++) {
        const f = document.createElement("span");
        f.className = "flake";
        f.textContent = "❄";
        f.style.left = Math.random() * 100 + "%";
        f.style.fontSize = 10 + Math.random() * 12 + "px";
        f.style.animationDuration = 8 + Math.random() * 8 + "s";
        f.style.animationDelay = -Math.random() * 12 + "s";
        hero.appendChild(f);
        flakes.push(f);
      }
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      flakes.forEach((f) => f.remove());
    };
  }, []);

  return null;
}
