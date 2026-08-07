import { Leaf, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import forestTrailWalk from "@/assets/forest-trail-walk.jpg";
import cleanupDrive1 from "@/assets/cleanup-drive-1.jpg";
import cleanupDrive2 from "@/assets/cleanup-drive-2.jpg";

const ProjectsPreview = () => {
  const navigate = useNavigate();

  const projects = [
    {
      title: "Walking Where Elephants Roam",
      description: "Five members of Echoes of Poba stepped into the jungle and into the stories written by wildlife itself. We witnessed elephant paths, fresh footprints... a living jungle.",
      image: forestTrailWalk,
    },
    {
      title: "Community Cleanup Day",
      description: "Volunteers come together to remove waste from forest trails.",
      image: cleanupDrive1,
    },
    {
      title: "Youth Conservation Initiative",
      description: "Local youth leading by example in forest conservation.",
      image: cleanupDrive2,
    },
  ];

  return (
    <section className="bg-background px-4 md:px-8 py-12 sm:py-14 md:py-20">
      <div className="container-wide">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-[15px] h-[15px] text-moss" />
              <span className="text-[10px] md:text-[11px] font-bold text-moss uppercase tracking-[0.16em]">
                OUR PROJECTS
              </span>
            </div>
            <h2 className="font-display text-[25px] sm:text-[32px] lg:text-[36px] font-bold leading-[1.2] sm:leading-[1.15] tracking-[-0.01em] text-foreground">
              Creating Lasting<br />Impact
            </h2>
          </div>
          <button
            onClick={() => navigate("/our-work")}
            className="group flex items-center gap-2 text-foreground font-semibold text-[13px] md:text-[14px] hover:text-forest-deep transition-colors whitespace-nowrap"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Projects Grid — image left, content right */}
        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-[1.25rem] md:rounded-[1.5rem] overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 flex cursor-pointer min-h-[160px] sm:min-h-[180px]"
              onClick={() => navigate("/our-work")}
            >
              {/* Left: Image */}
              <div className="w-[38%] sm:w-[42%] md:w-[45%] shrink-0 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Right: Content */}
              <div className="flex-1 min-w-0 p-4 sm:p-5 lg:p-6 flex flex-col">
                <h3 className="font-display text-[16px] sm:text-[17px] lg:text-[19px] font-bold text-foreground leading-[1.25] mb-2 sm:mb-2.5">
                  {project.title}
                </h3>
                <p className="text-foreground/60 text-[12.5px] lg:text-[13px] leading-[1.6] sm:leading-[1.65] mb-4 sm:mb-5 line-clamp-3 sm:line-clamp-4">
                  {project.description}
                </p>
                <div className="flex items-center gap-1.5 text-foreground font-semibold text-[12.5px] lg:text-[13px] mt-auto">
                  Learn More
                  <ArrowRight className="w-[15px] h-[15px] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsPreview;
