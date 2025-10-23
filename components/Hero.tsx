"use client";
import { useState, useEffect } from "react";

interface Slide {
  image: string;
  title: string;
  subtitle: string;
}

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const slides: Slide[] = [
    {
      image: "/images/hero1.jpg",
      title: "Since 2001 in Global Market!",
      subtitle: "Feel the difference to work with us.",
    },
    {
      image: "/images/hero2.jpg",
      title: "Your Trusted Partner",
      subtitle: "Excellence in recruitment services",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-[600px] overflow-hidden">
      {slides.map((slide: Slide, index: number) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center relative"
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundColor: "#888",
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="relative z-10 container mx-auto h-full flex flex-col justify-center items-start px-8 text-white">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[#4A9FD8]">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl">{slide.subtitle}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-8 right-8 flex flex-col gap-4 z-20">
        {slides.map((_: Slide, index: number) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-12 h-12 rounded border-2 border-white flex items-center justify-center text-white font-bold transition ${
              index === currentSlide ? "bg-[#4A9FD8]" : "bg-transparent"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </button>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_: Slide, index: number) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
