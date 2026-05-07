"use client";

import { useEffect } from "react";

export default function ScrollAnimation() {

  useEffect(() => {

    const elements = document.querySelectorAll(
      ".fade-up, .slide-left, .slide-right, .zoom-in"
    );

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }

        });

      },
      {
        threshold: 0.15,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };

  }, []);

  return null;
}