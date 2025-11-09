import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { PrimaryButton, SecondaryButton, LightOutlineButton } from "@/components/StandardButtons";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Heart, Users, Briefcase, Check, ArrowDown } from "lucide-react";

// Dynamic Timeline Component - Scroll-triggered survivor journey visualization
function DynamicTimeline() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;
      
      const rect = timelineRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const timelineHeight = rect.height || 1;

      // Calculate how much of the timeline has been scrolled through with a faster response
      const scrolled = windowHeight - rect.top;
      const progress = Math.min(100, Math.max(0, (scrolled / timelineHeight) * 100));

      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const milestones = [
    { id: 1, title: "Week One", subtitle: "Arrival & Safety", quote: "From the moment I arrived, their welcome made me feel safe enough to sleep.", icon: Heart, completed: scrollProgress > 5, image: "/embrace.jpg", stat: { number: 450, suffix: "+", label: "Survivors Served", sublabel: "Since 2008" } },
    { id: 2, title: "Healing", subtitle: "Month 3", quote: "Therapy helped me understand it wasn't my fault.", icon: Users, completed: scrollProgress > 35, image: "/therapy-session.jpg", stat: { number: 85, suffix: "%", label: "Employed After 1 Year", sublabel: "Career independence" } },
    { id: 3, title: "Skills", subtitle: "Month 6", quote: "Learning new skills gave me hope for my future.", icon: Briefcase, completed: scrollProgress > 60, image: "/vocational-training.jpg", stat: { number: 5400, suffix: "+", label: "Therapy Hours", sublabel: "Professional trauma care" } },
    { id: 4, title: "Independence", subtitle: "Month 12", quote: "Today, I have my own apartment and a job I love.", icon: Check, completed: scrollProgress > 85, image: "/woman-ocean-hope.jpg", stat: { number: 100, suffix: "%", label: "Dedicated Support", sublabel: "Every step of the way" } },
  ];

  return (
    <div ref={timelineRef} className="relative py-20">
      {/* Vertical connecting line */}
      <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-200">
        <div 
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#2B8EBF] to-[#D4A574] transition-all duration-300"
          style={{ height: `${scrollProgress}%` }}
        />
      </div>

      {/* Timeline milestones */}
      <div className="space-y-32">
        {milestones.map((milestone) => {
          const Icon = milestone.icon;

          return (
            <div key={milestone.id} className="relative overflow-hidden rounded-3xl min-h-[400px] md:min-h-[350px]">
              {/* Background image with gradient */}
              <div className="absolute inset-0 z-0">
                <img
                  src={milestone.image}
                  alt={milestone.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/50 to-white/20" />
              </div>

              {/* Milestone dot */}
              <div className={`absolute left-8 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 transition-all duration-500 ${
                milestone.completed ? 'scale-100 opacity-100' : 'scale-75 opacity-50'
              }`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${
                  milestone.completed 
                    ? 'bg-gradient-to-br from-[#2B8EBF] to-[#D4A574]' 
                    : 'bg-white border-4 border-gray-300'
                }`}>
                  <Icon className={`w-8 h-8 ${milestone.completed ? 'text-white' : 'text-gray-400'}`} />
                </div>
              </div>

              {/* Content card */}
              <div className="relative z-10 pl-16 pr-6 md:pl-28 md:pr-0 w-full md:max-w-2xl lg:max-w-3xl py-12 md:py-16">
                <Card className={`p-6 md:p-8 shadow-2xl rounded-2xl bg-white/98 backdrop-blur-md transition-all duration-500 ${
                  milestone.completed 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-60 translate-y-4'
                }`}>
                  <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                    {/* Timeline content */}
                    <div className="flex-1">
                      <div className="text-xs md:text-sm font-semibold text-[#D4A574] mb-2 uppercase tracking-wide">{milestone.subtitle}</div>
                      <h3 className="font-serif font-bold text-2xl md:text-3xl text-[#2B8EBF] mb-3 md:mb-4">{milestone.title}</h3>
                      <p className="text-base md:text-lg text-gray-700 italic leading-relaxed">"{milestone.quote}"</p>
                    </div>
                    
                    {/* Impact stat */}
                    <div 
                      className="w-full md:w-auto flex flex-col items-center justify-center text-center bg-gradient-to-br from-[#2B8EBF]/10 to-[#D4A574]/10 rounded-xl p-5 md:p-6 md:min-w-[180px] transition-all duration-500"
                      style={{
                        opacity: milestone.completed ? 1 : 0.55,
                        transform: milestone.completed ? 'translateY(0)' : 'translateY(8px)'
                      }}
                    >
                      <AnimatedCounter 
                        end={milestone.stat.number} 
                        suffix={milestone.stat.suffix} 
                        className="font-serif font-bold text-4xl md:text-5xl text-[#2B8EBF] mb-2"
                      />
                      <div className="border-t border-[#2B8EBF]/30 w-10 md:w-12 my-1 md:my-2"></div>
                      <p className="text-sm md:text-base font-semibold text-gray-800 mb-1">{milestone.stat.label}</p>
                      <p className="text-xs md:text-sm text-gray-600">{milestone.stat.sublabel}</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scroll indicator at bottom */}
      {scrollProgress < 95 && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-sm text-gray-500 mb-2">Continue scrolling</span>
          <ArrowDown className="w-6 h-6 text-[#2B8EBF]" />
        </div>
      )}
    </div>
  );
}

// Parallax image component
function ParallaxImage({ src, alt, className = "", speed = 0.3 }: { src: string; alt: string; className?: string; speed?: number }) {
  const [offsetY, setOffsetY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      
      if (scrollPercent >= 0 && scrollPercent <= 1) {
        setOffsetY(scrollPercent * 100 * speed);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl">
      <img
        src={src}
        alt={alt}
        className={className}
        style={{
          transform: `translateY(${offsetY}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      />
    </div>
  );
}

// Fade-in animation component
function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className="transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(40px)",
      }}
    >
      {children}
    </div>
  );
}

// Animated counter component
function AnimatedCounter({ end, suffix = "", className = "font-serif font-bold text-6xl md:text-8xl text-white" }: { end: number; suffix?: string; className?: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = end / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end, hasAnimated]);

  return (
    <div ref={ref} className={className}>
      {count}{suffix}
    </div>
  );
}

// Enhanced Donor Spotlight Carousel with partner logos
function DonorSpotlightCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const donors = [
    {
      name: "Robert & Susan Thompson",
      role: "Hope Partners since 2019",
      company: "Thompson Family Foundation",
      logo: "/partner-logo-1.png",
      quote: "Seeing survivors transform their lives reminds us why we give. Every woman deserves a second chance.",
      photo: "/donor-robert.jpg"
    },
    {
      name: "Dr. Michael Chen",
      role: "Monthly Partner",
      company: "Phoenix Medical Group",
      logo: "/partner-logo-2.png",
      quote: "As a physician, I understand the importance of holistic healing. Where Hope Lives provides exactly that.",
      photo: "/donor-michael.jpg"
    },
    {
      name: "Sarah Martinez",
      role: "Legacy Circle Member",
      company: "Martinez & Associates Law Firm",
      logo: "/partner-logo-3.jpg",
      quote: "These women are survivors, not victims. Supporting their journey to independence is an honor.",
      photo: "/donor-sarah.jpg"
    },
    {
      name: "David & Jennifer Park",
      role: "Hope Partners since 2020",
      company: "Park Family Trust",
      logo: "/partner-logo-4.jpg",
      quote: "We give because we believe in restoration. Where Hope Lives makes that possible every single day.",
      photo: "/donor-jennifer.jpg"
    },
  ];

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % donors.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [donors.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + donors.length) % donors.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % donors.length);
  };

  return (
    <div className="relative">
      {/* Carousel content */}
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {donors.map((donor, index) => (
            <div key={index} className="min-w-full">
              <Card className="p-12 shadow-2xl rounded-2xl bg-white">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Partner logo */}
                  <div className="flex-shrink-0">
                    <img 
                      src={donor.logo} 
                      alt={donor.company}
                      className="w-32 h-32 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>

                  {/* Testimonial content */}
                  <div className="flex-1 text-center md:text-left">
                    <p className="text-2xl md:text-3xl text-gray-700 italic leading-relaxed mb-6">
                      "{donor.quote}"
                    </p>
                    <div>
                      <div className="font-bold text-xl text-[#2B8EBF]">{donor.name}</div>
                      <div className="text-base text-gray-600">{donor.role}</div>
                      <div className="text-sm text-[#D4A574] font-semibold mt-1">{donor.company}</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <Button
          variant="outline"
          size="icon"
          onClick={goToPrevious}
          className="rounded-full w-12 h-12 border-2 border-[#2B8EBF] text-[#2B8EBF] hover:bg-[#2B8EBF] hover:text-white transition-all shadow-lg"
        >
          <ChevronLeft size={24} />
        </Button>

        {/* Indicator dots */}
        <div className="flex gap-2">
          {donors.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-[#2B8EBF] w-8' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={goToNext}
          className="rounded-full w-12 h-12 border-2 border-[#2B8EBF] text-[#2B8EBF] hover:bg-[#2B8EBF] hover:text-white transition-all shadow-lg"
        >
          <ChevronRight size={24} />
        </Button>
      </div>
    </div>
  );
}

export default function DonorImpact() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Video Background */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Video background placeholder */}
        <div className="absolute inset-0">
          <img
            src="/hero-woman-strong.jpg"
            alt="Hope and transformation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2B8EBF]/95 to-[#2B8EBF]/70"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <FadeIn>
            <h1 className="font-serif font-bold text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight">
              Your Impact.<br />Their Freedom.
            </h1>
          </FadeIn>
          
          <FadeIn delay={200}>
            <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto mb-12 text-white/95">
              Every gift you give creates a ripple of hope. Follow the journey from survival to thriving.
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PrimaryButton>
                Join 1,200+ Hope Partners
              </PrimaryButton>
              <LightOutlineButton>
                See Impact Stories
              </LightOutlineButton>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Dynamic Timeline Section */}
      <section id="timeline" className="py-20 bg-gradient-to-b from-white via-[#F5E6C8]/30 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="font-serif font-bold text-4xl md:text-6xl text-[#2B8EBF] mb-6">
                The Journey to Freedom
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Scroll to follow a survivor's transformation from their first day to independence. 
                Your partnership makes every step possible.
              </p>
            </FadeIn>
          </div>

          <DynamicTimeline />
        </div>
      </section>

      {/* Donor Spotlight Section */}
      <section className="py-24 bg-[#F5E6C8]/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="font-serif font-bold text-4xl md:text-6xl text-[#2B8EBF] mb-6">
                Donor Spotlight
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Meet the partners who make restoration possible. Their commitment creates lasting change.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={200}>
            <DonorSpotlightCarousel />
          </FadeIn>

          <div className="text-center mt-16">
            <FadeIn delay={400}>
              <p className="text-lg text-gray-600 mb-8">
                Join these partners in creating hope and healing
              </p>
              <SecondaryButton>
                Become a Hope Partner
              </SecondaryButton>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#2B8EBF] to-[#1a6b8f] text-white">
        <div className="container mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-serif font-bold text-5xl md:text-7xl mb-8">
              Your Gift Today.<br />Their Freedom Tomorrow.
            </h2>
          </FadeIn>
          
          <FadeIn delay={200}>
            <p className="text-2xl font-light max-w-3xl mx-auto mb-12 text-white/95">
              Every survivor you see here is thriving because donors like you believed in her potential.
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            <PrimaryButton className="text-xl px-16 py-8 font-bold">
              Partner in Recovery
            </PrimaryButton>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
