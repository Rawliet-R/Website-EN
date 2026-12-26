"use client";

import { useState } from "react";
import Link from "next/link";
import { FAQS } from "@/config/faq";
import Icon from "./Icon";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="border-b border-paper-line bg-paper-soft scroll-mt-16">
      <div className="container-edge section-pad">
        <div className="grid lg:grid-cols-[1fr_0.85fr] gap-10 items-start">
          <div className="rounded-xl2 bg-primary p-3 sm:p-4 space-y-2">
            {FAQS.map((item, i) => {
              const isOpen = i === openIndex;
              return (
                <div key={item.question} className="rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className={`w-full flex items-center justify-between gap-3 text-left px-5 py-4 text-sm font-semibold transition-colors ${
                      isOpen ? "bg-white text-ink" : "bg-white/10 text-white hover:bg-white/15"
                    }`}
                    aria-expanded={isOpen}
                  >
                    {item.question}
                    <Icon
                      name={isOpen ? "minus" : "plus"}
                      className={`w-4 h-4 shrink-0 ${isOpen ? "text-primary" : "text-white"}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="bg-white px-5 pb-5">
                      <p className="text-sm text-ink-soft leading-relaxed">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:pt-4">
            <p className="eyebrow mb-3">About</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
              What makes Rawliet.EN different?
            </h2>
            <p className="mt-3 text-ink-soft leading-relaxed">
              Rawliet.EN is built by a single indie developer who also studies Japanese. Every feature comes from what learners actually need, not just a list of lessons. The apps are free to start and keep getting updated.
            </p>
            <Link href="/#apps" className="btn-secondary mt-6 inline-flex">
              See All Apps
              <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
