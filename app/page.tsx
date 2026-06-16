"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Dumbbell, Apple, Trophy } from "lucide-react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    (async function () {
      const cal = await getCalApi();
      cal("on", {
        action: "bookingSuccessful",
        callback: () => {
          router.push("/pay");
        },
      });
    })();
  }, [router]);
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-orange-600 selection:text-white">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Fit personal trainer in a modern gym"
            fill
            className="object-cover object-center opacity-40 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/60 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32 flex flex-col items-start justify-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-8 bg-neutral-900/60 backdrop-blur-md border border-neutral-800 px-5 py-3 rounded-full w-fit shadow-xl">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-orange-500 shadow-md">
                <Image
                  src="/profile-pic.jpg"
                  alt="Jorde Davis"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col pr-2">
                <span className="text-lg font-bold text-white leading-tight">Jorde Davis</span>
                <span className="text-xs font-medium text-orange-500 tracking-wide uppercase mt-0.5">Elite Coach & Trainer</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Transform Your <span className="text-orange-500">Body</span>.<br />
              Elevate Your <span className="text-orange-500">Life</span>.
            </h1>
            <p className="text-lg md:text-xl text-neutral-300 mb-10 leading-relaxed font-light">
              Hi, I'm Jorde Davis. With over 10 years of experience, I help driven individuals push past their limits and build the physique they've always wanted. No gimmicks, just proven science and hard work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="#book"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-orange-600 hover:bg-orange-500 rounded-full transition-all duration-300 shadow-lg shadow-orange-600/30 hover:shadow-orange-600/50 hover:-translate-y-1"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-neutral-950 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Elite Coaching Services</h2>
            <p className="text-neutral-400 text-lg">Tailored programs designed to break through plateaus and deliver extraordinary results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-3xl p-8 hover:bg-neutral-800/50 transition-colors duration-300 group">
              <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500/20 transition-colors">
                <Dumbbell className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">1-on-1 Training</h3>
              <p className="text-neutral-400 leading-relaxed">
                Personalized workout sessions focused on your specific goals, biomechanics, and fitness level. Perfect for maximizing every minute in the gym.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-3xl p-8 hover:bg-neutral-800/50 transition-colors duration-300 group">
              <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500/20 transition-colors">
                <Apple className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Nutrition Coaching</h3>
              <p className="text-neutral-400 leading-relaxed">
                Comprehensive macro planning, meal strategies, and habit building to ensure your diet fuels your performance and accelerates fat loss or muscle gain.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-3xl p-8 hover:bg-neutral-800/50 transition-colors duration-300 group">
              <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500/20 transition-colors">
                <Trophy className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Competition Prep</h3>
              <p className="text-neutral-400 leading-relaxed">
                Elite-level programming for bodybuilders and physique athletes. Peaking strategies, posing practice, and rigorous accountability to bring your best package to the stage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="book" className="py-24 bg-neutral-900 relative scroll-mt-8">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Book a Consultation</h2>
            <p className="text-neutral-400 text-lg">Choose a time that works for you. Let's discuss your goals and how we can achieve them.</p>
          </div>
          
          <div className="bg-neutral-950 rounded-3xl shadow-2xl overflow-hidden border border-neutral-800 w-full min-h-[600px] flex items-center justify-center">
            <Cal 
              calLink={process.env.NEXT_PUBLIC_CALCOM_LINK || "rick/get-rick-rolled"} 
              style={{width:"100%", height:"100%", overflow:"hidden"}}
              config={{
                layout: 'month_view', 
                theme: 'dark',
                styles: { branding: { brandColor: "#ea580c" } },
                hideEventTypeDetails: false
              } as any}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-neutral-950 border-t border-neutral-900 text-center text-neutral-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Elite Edge Personal Training. All rights reserved.</p>
      </footer>
    </main>
  );
}
