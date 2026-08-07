import { Leaf } from "lucide-react";

const OurImpact = () => {
  const stats = [
    { value: "10+", label: "Cleanup Drives" },
    { value: "30+", label: "Volunteers" },
    { value: "150kg", label: "Waste Collected" },
    { value: "10km", label: "Trails Cleaned" },
  ];

  return (
    <section className="py-12 md:py-16 bg-secondary/40 border-y border-border/40 px-4 md:px-8">
      <div className="container-wide">
        <div className="grid lg:grid-cols-[1fr_2.2fr] gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-[15px] h-[15px] text-moss" />
              <span className="text-[10px] md:text-[11px] font-bold text-moss uppercase tracking-[0.16em]">
                OUR IMPACT
              </span>
            </div>
            <h2 className="font-display text-[26px] sm:text-[30px] lg:text-[34px] font-bold leading-[1.2] tracking-[-0.01em] text-foreground">
              Together,<br />We Make a<br />Difference
            </h2>
          </div>

          {/* Right Column: Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8">
            {stats.map((stat, idx) => {
              // Render a trailing "+" a touch smaller, as in the design
              const match = stat.value.match(/^(.*?)(\+)$/);
              const [figure, suffix] = match ? [match[1], match[2]] : [stat.value, ""];

              return (
                <div
                  key={idx}
                  className={`flex flex-col pr-3 sm:pr-4 ${
                    idx % 2 !== 0 ? "pl-4 sm:pl-5 border-l border-moss/25" : "pl-0"
                  } ${
                    idx !== 0
                      ? "md:pl-6 lg:pl-8 md:border-l md:border-moss/25"
                      : "md:pl-0 md:border-l-0"
                  }`}
                >
                  <span className="font-display text-[34px] sm:text-[40px] md:text-[46px] lg:text-[52px] font-bold text-forest-deep mb-1.5 tracking-[-0.02em] leading-none">
                    {figure}
                    {suffix && <span className="text-[0.7em] align-top">{suffix}</span>}
                  </span>
                  <span className="text-[12px] md:text-[13px] font-medium text-foreground/65">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurImpact;
