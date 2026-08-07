import { Button } from "@/components/ui/button";
import { Recycle, Users, Sprout, Globe, ArrowRight, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-forest-aerial.jpg";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative -mt-20 md:-mt-24 min-h-svh flex flex-col overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Aerial view of a road cutting through the dense Poba Reserve Forest canopy at sunrise"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
      </div>

      <div className="relative z-10 flex-grow flex items-center px-4 md:px-8 pt-24 sm:pt-28 md:pt-32 pb-8 md:pb-10">
        <div className="container-wide w-full">
          {/* Left White Card */}
          <div className="bg-white rounded-[1.5rem] sm:rounded-[1.75rem] md:rounded-[2rem] p-6 sm:p-9 md:p-11 w-full max-w-[520px] lg:max-w-[560px] shadow-elevated animate-fade-up">
            <div className="flex items-center gap-2 mb-4 sm:mb-5 md:mb-6">
              <Leaf className="w-[14px] h-[14px] sm:w-[15px] sm:h-[15px] shrink-0 text-forest-deep" />
              <span className="text-[9px] sm:text-[10px] md:text-[11px] font-bold text-forest-deep uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                TOGETHER FOR A GREENER TOMORROW
              </span>
            </div>

            <h1 className="font-display text-[30px] sm:text-[42px] md:text-[46px] lg:text-[50px] font-bold leading-[1.08] sm:leading-[1.06] tracking-[-0.01em] text-foreground mb-4 sm:mb-5 md:mb-6">
              Protect Nature.<br />
              Secure <span className="text-moss">Our Future.</span>
            </h1>

            <p className="text-[13.5px] sm:text-[14px] md:text-[15px] text-foreground/65 leading-[1.7] sm:leading-[1.75] mb-6 sm:mb-8 md:mb-9 max-w-[400px]">
              We work with nature and local communities to build a sustainable,
              thriving ecosystem in Poba Reserve Forest.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Button
                onClick={() => navigate("/about")}
                className="bg-forest-deep text-cream hover:bg-forest-deep/90 font-medium px-5 rounded-full text-[13px] flex items-center gap-2 h-11"
              >
                Our Mission
                <ArrowRight className="w-[15px] h-[15px]" />
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/our-work")}
                className="bg-transparent border-border/80 text-foreground hover:bg-secondary/40 font-medium px-5 rounded-full text-[13px] flex items-center gap-2 h-11"
              >
                Watch Our Story
                <ArrowRight className="w-[15px] h-[15px]" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bottom Stats Bar */}
      <div className="relative z-20 px-4 md:px-8 pb-5 md:pb-7 animate-fade-in">
        <div className="container-wide">
          <div className="glass-card-dark bg-black/35 backdrop-blur-md border border-white/20 rounded-[1.5rem] sm:rounded-[1.75rem] md:rounded-[2rem] py-5 sm:py-6 md:py-7 px-4 sm:px-6 md:px-10 shadow-2xl grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-3 sm:gap-4 w-full lg:w-[67%] lg:ml-auto lg:mr-[7%]">
            {[
              {
                icon: Recycle,
                stat: "10+",
                label: "Cleanup Drives",
              },
              {
                icon: Users,
                stat: "30+",
                label: "Active Volunteers",
              },
              {
                icon: Sprout,
                stat: "150kg+",
                label: "Waste Collected",
              },
              {
                icon: Globe,
                stat: "10km+",
                label: "Trails Cleaned",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center text-cream"
              >
                <item.icon className="w-5 h-5 md:w-[22px] md:h-[22px] mb-2 sm:mb-3 text-cream/90" strokeWidth={1.75} />
                <span className="font-display text-[24px] sm:text-[26px] md:text-[30px] font-bold tracking-tight leading-none mb-1.5">
                  {item.stat}
                </span>
                <span className="text-[10.5px] sm:text-[11px] md:text-[12px] font-medium text-cream/75 leading-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
