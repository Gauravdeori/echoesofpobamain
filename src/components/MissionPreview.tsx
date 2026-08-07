import { TreePine, Recycle, Sprout, Users, ArrowRight, Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MissionPreview = () => {
  const navigate = useNavigate();

  const missions = [
    {
      icon: TreePine,
      title: "Afforestation & Protection",
      description: "Protecting and restoring Poba Reserve Forest canopy to safeguard biodiversity and combat climate change.",
    },
    {
      icon: Recycle,
      title: "Waste Cleansing Campaigns",
      description: "Removing plastic waste and litter from forest paths and waterways to protect wildlife and keep the jungle clean.",
    },
    {
      icon: Sprout,
      title: "Habitat Safeguarding",
      description: "Mapping elephant corridors and animal pathways to prevent human-wildlife conflict and support biodiversity.",
    },
    {
      icon: Users,
      title: "Youth & Local Rallies",
      description: "Empowering village youth, conducting workshops, and organizing awareness camps to grow local conservation action.",
    },
  ];

  return (
    <section className="bg-background px-4 md:px-8 py-4 md:py-6">
      <div className="container-wide bg-secondary/50 rounded-[1.5rem] sm:rounded-[1.75rem] md:rounded-[2.25rem] px-5 py-8 sm:px-6 sm:py-10 md:px-10 md:py-12 lg:px-14 lg:py-14">
        <div className="grid lg:grid-cols-[1fr_2.6fr] gap-8 sm:gap-10 lg:gap-12">
          {/* Left Column: Title */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-[15px] h-[15px] text-moss" />
              <span className="text-[10px] md:text-[11px] font-bold text-moss uppercase tracking-[0.16em]">
                OUR MISSION
              </span>
            </div>
            <h2 className="font-display text-[25px] sm:text-[32px] lg:text-[36px] font-bold leading-[1.2] sm:leading-[1.15] tracking-[-0.01em] text-foreground">
              Solutions rooted in <span className="text-forest-deep italic font-serif">nature</span>,<br className="hidden sm:inline" />
              driven by people.
            </h2>
          </div>

          {/* Right Column: Cards */}
          <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
            {missions.map((mission, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[1.25rem] md:rounded-[1.5rem] p-5 sm:p-6 md:p-7 shadow-soft hover:shadow-card transition-shadow flex flex-col group cursor-pointer"
                onClick={() => navigate("/about#mission")}
              >
                <div className="w-12 h-12 rounded-full bg-secondary/70 flex items-center justify-center mb-6 text-forest-deep group-hover:scale-110 transition-transform duration-500">
                  <mission.icon className="w-[22px] h-[22px]" strokeWidth={1.75} />
                </div>

                <h3 className="text-[16px] md:text-[17px] font-bold text-foreground mb-2.5 font-display">
                  {mission.title}
                </h3>

                <p className="text-foreground/60 text-[13px] md:text-[13.5px] leading-[1.7] flex-grow mb-6">
                  {mission.description}
                </p>

                <div className="mt-auto">
                  <ArrowRight className="w-[18px] h-[18px] text-foreground/40 group-hover:text-forest-deep group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionPreview;
