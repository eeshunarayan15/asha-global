"use client";
import { useState, useEffect } from "react";

interface Client {
  name: string;
  logo: string;
}

export default function OurClients() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const clients: Client[] = [
    {
      name: "Alkuwari United Group L.L.C.",
      logo: "/images/clients/alkuwari.png",
    },
    {
      name: "Tamimi Group & Maintenance (TG)",
      logo: "/images/clients/tamimi.png",
    },
    {
      name: "Innovative Trading & Contracting, L.L.C.",
      logo: "/images/clients/innovative.png",
    },
    { name: "Magic Touch Co.", logo: "/images/clients/magic-touch.png" },
    {
      name: "White Nile General Contracting & Trading L.L.C",
      logo: "/images/clients/white-nile.png",
    },
    { name: "AL-Madar Group L.L.L.", logo: "/images/clients/almadar.png" },
  ];

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Split clients into two groups for the slider
  const firstGroup = clients.slice(0, 6);
  const secondGroup = clients.slice(6, 12);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1e5a8e] mb-4">
            Our Clients
          </h2>
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#4A9FD8] text-xl">
                ★
              </span>
            ))}
          </div>
        </div>

        {/* Clients Slider */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-1000 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {/* First Slide */}
            <div className="min-w-full">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                {firstGroup.map((client: Client, index: number) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
                  >
                    <div className="h-20 flex items-center justify-center mb-3">
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <p className="text-xs text-center text-gray-600 mt-2">
                      {client.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Second Slide (if you have more clients) */}
            {secondGroup.length > 0 && (
              <div className="min-w-full">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                  {secondGroup.map((client: Client, index: number) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
                    >
                      <div className="h-20 flex items-center justify-center mb-3">
                        <img
                          src={client.logo}
                          alt={client.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <p className="text-xs text-center text-gray-600 mt-2">
                        {client.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          <button
            onClick={() => setCurrentSlide(0)}
            className={`w-3 h-3 rounded-full transition-colors ${
              currentSlide === 0 ? "bg-gray-800" : "bg-gray-300"
            }`}
            aria-label="Slide 1"
          />
          {secondGroup.length > 0 && (
            <button
              onClick={() => setCurrentSlide(1)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentSlide === 1 ? "bg-gray-800" : "bg-gray-300"
              }`}
              aria-label="Slide 2"
            />
          )}
        </div>
      </div>
    </section>
  );
}
