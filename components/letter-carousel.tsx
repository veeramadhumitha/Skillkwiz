"use client";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  description: string;
  backgroundImage: string;
}

const SLIDES: CarouselSlide[] = [
  {
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, currentSlide]);

  return (
    <div
      className="w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden bg-white">
        <div className="relative h-[300px] sm:h-[380px] md:h-[460px] lg:h-[540px] w-full">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.title}
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
                  isActive
                    ? "opacity-100 translate-x-0 z-10"
                    : index < currentSlide
                    ? "opacity-0 -translate-x-full pointer-events-none z-0"
                    : "opacity-0 translate-x-full pointer-events-none z-0"
                }`}
                aria-hidden={!isActive}
              >
                {/* Full Banner Image */}
                <div className="absolute inset-0 bg-white">
                  <Image
                    src={slide.backgroundImage}
                    alt={`${slide.title} background`}
                    fill
                    sizes="100vw"
                    className="object-contain object-center"
                    priority={index === 0}
                  />
                </div>

                {/* Readable Title & Description Overlay */}
                <div className="relative z-10 flex flex-col justify-between h-full max-w-7xl mx-auto px-12 md:px-16 py-6 md:py-10 pointer-events-none">
                  <div className="inline-block max-w-md bg-white/85 backdrop-blur-sm rounded-xl px-4 py-2.5 md:px-6 md:py-3.5 shadow-sm border border-[#00418d]/10 self-start">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#00418d] to-yellow-500 bg-clip-text text-transparent">
                      {slide.title}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-gray-700 mt-1">
                      {slide.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md border border-gray-200 z-20 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-[#00418d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md border border-gray-200 z-20 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-3 md:bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.title}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 border border-[#00418d]/30 ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-8 border-[#f73e5d]"
                  : "bg-[#00418d]/30 w-2.5 hover:bg-[#00418d]/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
