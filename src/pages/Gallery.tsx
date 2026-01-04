import { motion } from "framer-motion";

// All gallery images from the annadanam photos directory with size configurations
const GALLERY_IMAGES = [
  {
    src: "/photos/WhatsApp Image 2026-01-03 at 11.19.57 PM.jpeg",
    alt: "Annadanaam service moment",
    size: "large" // spans 2 columns
  },
  {
    src: "/photos/WhatsApp Image 2026-01-03 at 11.20.00 PM (1).jpeg",
    alt: "Community meal service",
    size: "medium" // standard size
  },
  {
    src: "/photos/WhatsApp Image 2026-01-03 at 11.20.00 PM.jpeg",
    alt: "Food distribution",
    size: "medium" // standard size
  },
  {
    src: "/photos/WhatsApp Image 2026-01-03 at 11.20.01 PM (1).jpeg",
    alt: "Community gathering",
    size: "tall" // spans 2 rows
  },
  {
    src: "/photos/WhatsApp Image 2026-01-03 at 11.20.01 PM.jpeg",
    alt: "Sharing meals with love",
    size: "wide" // spans 2 columns
  },
  {
    src: "/photos/WhatsApp Image 2026-01-03 at 11.20.02 PM (1).jpeg",
    alt: "Volunteer service",
    size: "medium" // standard size
  },
  {
    src: "/photos/WhatsApp Image 2026-01-03 at 11.20.02 PM.jpeg",
    alt: "Community celebration",
    size: "large" // spans 2 columns
  }
];

const Gallery = () => {
  const getSizeClasses = (size: string) => {
    switch (size) {
      case "large":
        return "sm:col-span-2 lg:col-span-2";
      case "wide":
        return "sm:col-span-2 lg:col-span-2";
      case "tall":
        return "sm:col-span-1 lg:col-span-1 lg:row-span-2";
      case "medium":
      default:
        return "sm:col-span-1 lg:col-span-1";
    }
  };

  const getHeightClass = (size: string) => {
    switch (size) {
      case "large":
        return "h-[350px] sm:h-[400px] lg:h-[450px]";
      case "wide":
        return "h-[300px] sm:h-[350px] lg:h-[380px]";
      case "tall":
        return "h-[400px] sm:h-[500px] lg:h-[650px]";
      case "medium":
      default:
        return "h-[280px] sm:h-[320px] lg:h-[300px]";
    }
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-gradient-primary py-16 text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/90 mt-3"
          >
            Moments of service, community, and joy.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-muted-foreground">
              Showing {GALLERY_IMAGES.length} images
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {GALLERY_IMAGES.map((image, index) => (
              <motion.div
                key={`gallery-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`relative group overflow-hidden rounded-2xl shadow-soft hover:shadow-deep transition-all duration-300 bg-muted/10 ${getSizeClasses(image.size)}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full ${getHeightClass(image.size)} object-cover hover:scale-110 transition-transform duration-500 cursor-pointer`}
                  loading="lazy"
                  style={{ display: 'block', width: '100%' }}
                  onError={(e) => {
                    console.error(`Failed to load image ${index + 1}: ${image.src}`);
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `
                        <div class="w-full h-full flex items-center justify-center text-muted-foreground text-sm bg-muted/20 rounded-2xl">
                          <div class="text-center">
                            <p>Image ${index + 1} not available</p>
                            <p class="text-xs mt-1 opacity-75">${image.src}</p>
                          </div>
                        </div>
                      `;
                    }
                  }}
                  onLoad={() => {
                    console.log(`✓ Successfully loaded image ${index + 1}: ${image.src}`);
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-medium text-sm drop-shadow-lg">{image.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
