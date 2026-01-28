import { Shield, Target, Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEffect, useRef, useState } from 'react';
import { useCountUp } from '@/hooks/useCountUp';

// Component for individual stat counter
const StatCounter = ({ value, label, shouldAnimate }: { value: string; label: string; shouldAnimate: boolean }) => {
  // Extract number from value string (e.g., "500+" => 500)
  const numericValue = parseInt(value.replace(/\D/g, ''), 10) || 0;
  const suffix = value.replace(/[0-9]/g, ''); // Get non-numeric characters (e.g., "+")

  // Adjusted speed - smaller numbers run slower for better visibility
  const duration = numericValue < 10
    ? numericValue * 250  // Very slow for single digits (e.g., 4 -> 1000ms)
    : numericValue < 100
      ? numericValue * 25  // Slower for tens (e.g., 50 -> 1250ms)
      : numericValue * 10; // Normal speed for hundreds (e.g., 250 -> 2500ms)
  const count = useCountUp(numericValue, duration, shouldAnimate);

  return (
    <div className="text-center">
      <div className="font-display text-2xl md:text-3xl font-black text-primary">
        {count}{suffix}
      </div>
      <div className="font-body text-xs md:text-sm text-muted-foreground mt-1">
        {label}
      </div>
    </div>
  );
};

export const AboutSection = () => {
  const { t } = useLanguage();
  const [hasAnimated, setHasAnimated] = useState(false);
  const [activeVideo, setActiveVideo] = useState<1 | 2>(1);
  const statsRef = useRef<HTMLDivElement>(null);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  // Set playback speed and handle video switching
  useEffect(() => {
    const video1 = video1Ref.current;
    const video2 = video2Ref.current;

    if (video1) {
      video1.playbackRate = 0.5;
      video1.onended = () => {
        setActiveVideo(2);
        video2?.play();
      };
    }
    if (video2) {
      video2.playbackRate = 0.8;
      video2.onended = () => {
        setActiveVideo(1);
        video1?.play();
      };
    }
  }, []);

  const features = [
    { icon: Shield, title: t.about.feature1.title, description: t.about.feature1.description },
    { icon: Target, title: t.about.feature2.title, description: t.about.feature2.description },
    { icon: Award, title: t.about.feature3.title, description: t.about.feature3.description }
  ];

  const stats = [
    { value: t.about.stat1.value, label: t.about.stat1.label },
    { value: t.about.stat2.value, label: t.about.stat2.label },
    { value: t.about.stat3.value, label: t.about.stat3.label }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Video */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <video
                ref={video1Ref}
                src="/videos/montage.webm"
                autoPlay
                muted
                playsInline
                className="w-full aspect-[4/4.5] object-cover"
                style={{ opacity: activeVideo === 1 ? 1 : 0, transition: 'opacity 0.3s' }}
              />
              <video
                ref={video2Ref}
                src="/videos/ukazka_prace.webm"
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: activeVideo === 2 ? 1 : 0, transition: 'opacity 0.3s' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>

            {/* Stats overlay */}
            <div
              ref={statsRef}
              className="absolute -bottom-6 left-4 right-4 md:left-6 md:right-6 bg-card border border-border rounded-xl p-4 md:p-6 shadow-xl"
            >
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <StatCounter
                    key={index}
                    value={stat.value}
                    label={stat.label}
                    shouldAnimate={hasAnimated}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="lg:pl-8">
            <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
              {t.about.subtitle}
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-foreground mt-2 mb-6">
              {t.about.title}
            </h2>
            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-8">
              {t.about.description}
            </p>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <div className="shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
