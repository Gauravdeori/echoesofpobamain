import { useState } from "react";
import { X } from "lucide-react";
import { useGallery } from "@/hooks/useFirestoreGallery";
import heroForest from "@/assets/hero-forest.jpg";
import cleanupDrive1 from "@/assets/cleanup-drive-1.jpg";
import cleanupDrive2 from "@/assets/cleanup-drive-2.jpg";
import volunteersPair from "@/assets/volunteers-pair.jpg";
import forestCleanup from "@/assets/forest-cleanup.jpg";
import aerialRiver from "@/assets/aerial-river.jpg";
import forestTrailWalk from "@/assets/forest-trail-walk.jpg";
import stargazingEvent from "@/assets/stargazing-event.jpg";
import cleanupTeamBaskets from "@/assets/cleanup-team-baskets.jpg";
import cleanupCollage from "@/assets/cleanup-collage.jpg";
import certificateAppreciation from "@/assets/certificate-appreciation.jpg";
import heroForestAerial from "@/assets/hero-forest-aerial.jpg";
import aboutAerialVillage from "@/assets/about-aerial-village.jpg";
import pobaRiverSunset from "@/assets/poba-river-sunset.jpg";
import pobaRiverbankSunset from "@/assets/poba-riverbank-sunset.jpg";
import pobaSunsetSandbars from "@/assets/poba-sunset-sandbars.jpg";
import pobaGoldenSunrise from "@/assets/poba-golden-sunrise.jpg";

const galleryImages = [
  { src: heroForestAerial, alt: "Aerial view of the road cutting through the dense Poba forest canopy at sunrise", category: "Nature" },
  { src: pobaGoldenSunrise, alt: "Golden sunrise over the river with the Poba treeline silhouetted against the sky", category: "Nature" },
  { src: pobaSunsetSandbars, alt: "Sunset over the river sandbars beside the Poba treeline", category: "Nature" },
  { src: pobaRiverbankSunset, alt: "Aerial view of the Poba riverbank and treeline at sunset", category: "Nature" },
  { src: pobaRiverSunset, alt: "Braided river channels and sandbars beside Poba Reserve Forest at sunset", category: "Nature" },
  { src: aboutAerialVillage, alt: "Aerial view of the road and bridge crossing the river beside a village at the edge of Poba Reserve Forest", category: "Nature" },
  { src: heroForest, alt: "Aerial view of Poba Reserve Forest", category: "Nature" },
  { src: cleanupDrive1, alt: "Volunteers during cleanup drive", category: "Our Work" },
  { src: forestTrailWalk, alt: "Volunteers walking through the forest trail", category: "Our Work" },
  { src: cleanupTeamBaskets, alt: "Cleanup team with bamboo baskets at Poba", category: "Our Work" },
  { src: aerialRiver, alt: "Aerial view of river and forest", category: "Nature" },
  { src: stargazingEvent, alt: "Hon'ble MLA Jonai visiting the Echoes of Poba awareness camp on 2nd February, taking a pledge in support of Poba", category: "Events" },
  { src: "/env-day/env-day-1.jpg", alt: "Community leaders and volunteers planting a sapling together during the World Environment Day 2026 drive.", category: "Events" },
  { src: "/env-day/env-day-2.jpg", alt: "Volunteers sweeping and cleaning streets, collecting plastic waste.", category: "Events" },
  { src: "/env-day/env-day-3.jpg", alt: "Students working together to plant a native tree sapling on World Environment Day.", category: "Events" },
  { src: "/env-day/env-day-5.jpg", alt: "A proud moment: Our large group of volunteers posing with their cleaning gear behind the event banner on World Environment Day.", category: "Events" },
  { src: cleanupCollage, alt: "Cleanup drive results and forest views", category: "Our Work" },
  { src: certificateAppreciation, alt: "Certificate of Appreciation from Poba Rainforest Nature Festival 2026", category: "Recognition" },
  { src: cleanupDrive2, alt: "Echoes of Poba team group photo", category: "Our Work" },
  { src: forestCleanup, alt: "Volunteers cleaning forest grounds", category: "Our Work" },
  { src: volunteersPair, alt: "Volunteers with collected waste bags", category: "Our Work" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { data: dbImages } = useGallery();

  const allImages = [
    ...(dbImages || []).map((img) => ({ src: img.src, alt: img.alt, category: img.category })),
    ...galleryImages,
  ];

  return (
    <section className="section-padding bg-cream">
      <div className="container-wide">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <span className="inline-block text-[13px] sm:text-sm font-medium text-accent uppercase tracking-wider mb-3 sm:mb-4">
            Photo Gallery
          </span>
          <h2 className="font-display text-[26px] sm:text-3xl md:text-4xl lg:text-5xl font-bold text-brown-deep mb-4 sm:mb-6">
            Glimpses of Poba
          </h2>
          <p className="text-[14px] sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            Explore the natural beauty of Poba Reserve Forest and our conservation efforts.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {allImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl cursor-pointer aspect-square"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-brown-deep/15 md:bg-brown-deep/0 md:group-hover:bg-brown-deep/40 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-4 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block bg-cream/90 text-brown-deep text-[10px] sm:text-xs font-medium px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-sm">
                  {image.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-brown-deep/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-cream hover:text-gold-soft transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery image"
            className="max-w-full max-h-[90vh] rounded-lg shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
