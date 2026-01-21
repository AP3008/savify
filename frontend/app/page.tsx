"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Features from "@/components/Features";
import MeshHeroSection from "@/components/hero/MeshHeroSection";


// Feature Slideshow
const FeatureSlideshow = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  const slides = [
    {
      title: "Streamline your financial management with Savify's AI-driven tools.",
      text: "From automated savings to machine learning-powered insights, we simplify your finances and help you stay on track effortlessly.",
      image: "images/Button1.png",
    },
    {
      title: "Experience the future of fintech with Savify.",
      text: "Our advanced features, like expense tracking, gamified savings, and data-driven recommendations, ensure a smarter and more rewarding financial journey.",
      image: "images/Button2.png",
    },
    {
      title: "Achieve your financial goals with Savify's powerful tools.",
      text: "From round-up savings to goal-oriented planning and personalized insights, we empower you to grow your wealth strategically.",
      image: "images/Button3.png",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeOut(true);
      setTimeout(() => {
        setActiveFeature((prev) => (prev + 1) % slides.length);
        setFadeOut(false);
      }, 400);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-grayblue-1 via-brand-blue to-brand-indigo overflow-hidden">
      {/* Subtle glow effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto text-center mb-12">
        <span className="inline-block bg-brand-cyan/20 border border-brand-cyan/40 text-white text-sm font-semibold px-5 py-2 rounded-full mb-4 backdrop-blur-sm">
          Benefits
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Simplify Your Finances, Savify Your Future.
        </h2>
      </div>

      <div
        className={`relative z-10 max-w-5xl mx-auto bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 md:p-10 transition-opacity duration-300 ${
          fadeOut ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {slides[activeFeature].title}
            </h3>
            <p className="text-white/70 leading-relaxed">{slides[activeFeature].text}</p>
          </div>

          <div className="bg-gradient-to-br from-brand-cyan/10 to-brand-indigo/10 rounded-2xl p-8 flex items-center justify-center border border-white/10">
            <img
              src={slides[activeFeature].image}
              alt="Feature"
              className="w-full h-auto max-w-xs"
            />
          </div>
        </div>
      </div>

      {/* Indicator dots */}
      <div className="relative z-10 flex justify-center gap-3 mt-8">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setFadeOut(true);
              setTimeout(() => {
                setActiveFeature(idx);
                setFadeOut(false);
              }, 400);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === activeFeature ? "bg-brand-cyan w-8" : "bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};


// Marquee
const WhySavifyMarquee = () => {
  const text = "Why Savify • Why Savify • Why Savify • Why Savify • Why Savify • ";

  return (
    <div className="overflow-hidden bg-brand-indigo py-16 border-y border-brand-cyan/20">
      <div className="marquee">
        <div className="track">
          <span className="marquee-text">{text}</span>
          <span className="marquee-text">{text}</span>
        </div>
      </div>

      <style jsx>{`
        .marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        .track {
          display: flex;
          white-space: nowrap;
          animation: scroll 20s linear infinite;
        }

        .marquee-text {
          font-size: 3rem;
          font-weight: 700;
          color: rgba(74, 222, 237, 0.3);
          padding-right: 3rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};





// Savings Calculator
const SavingsCalculator = () => {
  const [initialDeposit, setInitialDeposit] = useState(100);
  const [contribution, setContribution] = useState(20);
  const [frequency, setFrequency] = useState("Weekly");
  const [years, setYears] = useState(20);
  const [interestRate, setInterestRate] = useState(4);
  const [futureBalance, setFutureBalance] = useState(0);
  const [chartData, setChartData] = useState<number[]>([]);

  useEffect(() => {
    const calculate = () => {
      const periodsPerYear = frequency === "Weekly" ? 52 : 12;
      const rate = interestRate / 100;
      let balance = initialDeposit;
      const yearlyData = [balance];

      for (let year = 1; year <= years; year++) {
        for (let period = 1; period <= periodsPerYear; period++) {
          balance += contribution;
          balance *= 1 + rate / periodsPerYear;
        }
        yearlyData.push(balance);
      }

      setChartData(yearlyData);
      setFutureBalance(Number(balance.toFixed(2)));
    };

    calculate();
  }, [initialDeposit, contribution, frequency, years, interestRate]);

  const maxValue = Math.max(...chartData, 1);

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-brand-indigo via-grayblue-2 to-grayblue-1 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
          Savings Growth Calculator
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left */}
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-xl space-y-4">
            <label className="block font-semibold text-white text-sm">Initial Deposit</label>
            <input
              type="number"
              value={initialDeposit}
              onChange={(e) => setInitialDeposit(Number(e.target.value))}
              className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            />

            <label className="block font-semibold text-white text-sm">Contributions</label>
            <input
              type="number"
              value={contribution}
              onChange={(e) => setContribution(Number(e.target.value))}
              className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            />

            <label className="block font-semibold text-white text-sm">Contribution Frequency</label>
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-3 text-white cursor-pointer">
                <input
                  type="radio"
                  value="Weekly"
                  checked={frequency === "Weekly"}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-4 h-4 accent-brand-cyan"
                />
                Weekly
              </label>
              <label className="flex items-center gap-3 text-white cursor-pointer">
                <input
                  type="radio"
                  value="Monthly"
                  checked={frequency === "Monthly"}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-4 h-4 accent-brand-cyan"
                />
                Monthly
              </label>
            </div>

            <label className="block font-semibold text-white text-sm">Years to Grow</label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            />

            <label className="block font-semibold text-white text-sm">Average Annual Return (%)</label>
            <input
              type="number"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            />
          </div>

          {/* Right */}
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-xl">
            <h3 className="text-2xl font-bold text-brand-cyan text-center mb-4">
              Potential Future Balance
            </h3>
            <p className="text-5xl font-bold text-white text-center mb-8">
              ${futureBalance.toFixed(2)}
            </p>

            <div className="h-64 relative">
              <svg className="w-full h-full" viewBox="0 0 400 200">
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={i * 50}
                    x2="400"
                    y2={i * 50}
                    stroke="rgba(255,255,255,0.1)"
                  />
                ))}

                <polyline
                  points={chartData
                    .map((val, idx) => {
                      const x = (idx / (chartData.length - 1)) * 400;
                      const y = 200 - (val / maxValue) * 180;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                  fill="none"
                  stroke="#4adeed"
                  strokeWidth="3"
                />

                <polygon
                  points={`0,200 ${chartData
                    .map((val, idx) => {
                      const x = (idx / (chartData.length - 1)) * 400;
                      const y = 200 - (val / maxValue) * 180;
                      return `${x},${y}`;
                    })
                    .join(" ")} 400,200`}
                  fill="rgba(74, 222, 237, 0.15)"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


// FAQ
const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Is my data safe with Savify?",
      answer:
        "Security is our top priority. We use bank-level encryption and follow strict privacy protocols to ensure your personal and financial information is fully protected. We never sell your data to third parties.",
    },
    {
      question: "How does the Savify Round-Up feature work?",
      answer:
        "With every transaction, Savify rounds your purchase to the nearest dollar and invests the spare change into your personalized savings or investment fund. Based on your chosen risk profile—whether conservative, balanced, or aggressive—we allocate your savings accordingly. We’re also in talks with Canadian brokerage partners to offer real investment options in the near future.",
    },
    {
      question: "When will Savify features be available?",
      answer:
        "We’re currently developing the backend and preparing for a full app release. Savify is expected to launch in early September 2025. Registered users will receive email updates as features are rolled out. Both web and mobile platforms will become available gradually.",
    },
    {
      question: "Does Savify offer educational content for financial beginners?",
      answer:
        "Absolutely. Savify features beginner-friendly videos, mini-lessons, and interactive tools focused on budgeting, saving, and investing. We also curate high-quality resources from trusted platforms to help users strengthen their financial knowledge and grow their money smartly."
    },
    {
      question: "Do I need to connect my bank to use Savify?",
      answer:
        "Not right away. You can manually upload your bank’s expense reports, and Savify will use its algorithm to analyze and categorize your spending. Direct bank integrations with major Canadian financial institutions will be introduced soon to simplify the process",
    },
  ];

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-grayblue-1 via-brand-blue to-brand-indigo overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden transition-all duration-300 hover:border-brand-cyan/50"
            >
              <button
                className="w-full px-6 py-5 text-left font-semibold text-white flex justify-between items-center gap-4 hover:bg-white/5 transition-colors"
                onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              >
                <span className="text-lg">{faq.question}</span>
                <ChevronDown
                  className={`flex-shrink-0 transition-transform text-brand-cyan ${
                    activeIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeIndex === idx && (
                <div className="px-6 py-5 bg-white/5 border-t border-white/10 text-white/80 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};



// Main Page
export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white">

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>

      <Navbar />
      <MeshHeroSection />
      <Features />
      <FeatureSlideshow />
      <WhySavifyMarquee />
      <SavingsCalculator />
      <FAQ />
      <Footer />
    </div>
  );
}
