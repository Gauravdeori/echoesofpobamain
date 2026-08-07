import { Play, Leaf, ArrowRight } from "lucide-react";
import aboutImage from "@/assets/about-aerial-village.jpg";
import { useNavigate } from "react-router-dom";

const AboutPreview = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-background px-4 md:px-8 py-12 sm:py-14 md:py-20">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Column: Video Thumbnail */}
          <div className="relative group rounded-[1.5rem] md:rounded-[1.75rem] overflow-hidden shadow-card">
            <img
              src={aboutImage}
              alt="Aerial view of a road and bridge crossing the river beside a village at the edge of Poba Reserve Forest"
              loading="lazy"
              decoding="async"
              className="w-full h-full aspect-[16/10] object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
              <button className="w-14 h-14 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <Play className="w-5 h-5 md:w-[22px] md:h-[22px] text-forest-deep fill-forest-deep ml-0.5" />
              </button>
            </div>
            {/* Watch Our Story Badge */}
            <div className="absolute bottom-4 left-4 md:bottom-5 md:left-5">
              <button
                onClick={() => navigate("/our-work")}
                className="bg-black/85 backdrop-blur-md text-white text-[12px] md:text-[13px] font-medium pl-4 pr-1.5 py-1.5 rounded-full flex items-center gap-2 hover:bg-black transition-colors border border-white/10"
              >
                Watch Our Story
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 text-black fill-black ml-0.5" />
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Text Content */}
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-5">
              <Leaf className="w-[15px] h-[15px] text-moss" />
              <span className="text-[10px] md:text-[11px] font-bold text-moss uppercase tracking-[0.16em]">
                ABOUT US
              </span>
            </div>

            <h2 className="font-display text-[26px] sm:text-[34px] lg:text-[42px] font-bold leading-[1.2] sm:leading-[1.18] tracking-[-0.01em] text-foreground mb-5 sm:mb-6">
              At Echoes of <span className="text-forest-deep">POBA</span>,<br />
              we believe in sustainable actions<br className="hidden sm:inline" />
              {" "}and collective<br className="hidden sm:inline" />
              {" "}responsibility.
            </h2>

            <p className="text-[13.5px] sm:text-[14px] md:text-[15px] text-foreground/65 leading-[1.75] sm:leading-[1.8] mb-7 sm:mb-8 max-w-[440px]">
              Through our initiatives in afforestation, conservation, and
              community engagement, we strive to protect our environment
              and empower future generations.
            </p>

            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-10 bg-border" />
              <Leaf className="w-4 h-4 text-moss/50" />
            </div>

            <button
              onClick={() => navigate("/about")}
              className="group flex items-center gap-2 text-foreground font-semibold text-[13px] md:text-[14px] hover:text-forest-deep transition-colors"
            >
              Learn More About Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
