"use client";

import Image from "next/image";
import { useEffect } from "react";

export default function Portfolio({ t }) {
  useEffect(() => {
    const cards = document.querySelectorAll(".project");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show-detail");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="portfolio" className="reveal">
      <div className="d-flex align-items-center gap-3 mb-4">
        <span className="fw-bold text-white text-uppercase fs-6 tracking-wider">
          {t?.badge || "ALL WORK"}
        </span>
        <div className="flex-grow-1 border-top"></div>
      </div>
      <h3 className="section-title">{t?.title}</h3>
      <p>{t?.subtitle}</p>
      <div className="portfolio-grid">
        {t?.cardportfo?.map((card, index) => (
          <a
            href={card.href || "#"}
            target="_blank"
            rel="noopener noreferrer" key={index}
          >
            <div className="project">
              <div className="project-images">
                <Image src={card.image || "/img/placeholder.jpg"} width={600} height={350} />
              </div>

              <div className="project-content">
                <h3 className="mb-3">{card.judul}</h3>
                <div className="tech">
                  {card.tech}
                </div>

                <div className="project-detail">
                  {card.desc}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}