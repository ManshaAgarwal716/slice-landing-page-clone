import { useState } from "react";
import { useEffect } from "react";

const cards = [
  {
    title: "Industry best practices for fraud prevention",
    color: "bg-blue-700",
  },
  {
    title: "Banking security built for modern users",
    color: "bg-purple-700",
  },
  {
    title: "24x7 smart monitoring system",
    color: "bg-pink-600",
  },
];
const FeatureCard = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeCard = cards[activeIndex];
    return (
  <section className="bg-gray-100 py-16 px-4">

    <div
      className={`max-w-6xl mx-auto rounded-[40px] min-h-[450px] ${activeCard.color} flex items-center`}
    >
      <div className="p-10 md:p-16">
        <h2 className="text-white text-4xl md:text-6xl font-extrabold uppercase leading-tight">
          {activeCard.title}
        </h2>
      </div>
    </div>
    <div className="flex justify-center gap-3 mt-6">
      {useEffect(() => {
        const interval = setInterval(() => {
          setActiveIndex((prev) => (prev + 1) % cards.length);
        }, 3000);

  return () => clearInterval(interval);
}, [])}

  {cards.map((_, index) => (
    <button
      key={index}
      onClick={() => setActiveIndex(index)}
      className={`w-3 h-3 rounded-full transition ${
        activeIndex === index
          ? "bg-gray-600 scale-125"
          : "bg-gray-300"
      }`}
    ></button>
  ))}
</div>
    </section>)};

export default FeatureCard;
