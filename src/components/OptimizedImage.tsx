import { useState } from "react";
import { motion } from "framer-motion";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: "lazy" | "eager";
  sizes?: string;
}

export default function OptimizedImage({
  src,
  alt,
  className = "",
  containerClassName = "",
  loading = "lazy",
  sizes,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-slate-100 ${containerClassName}`}>
      {/* Shimmer/Skeleton loader */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#071A35]/5 overflow-hidden">
          {/* Wave animation */}
          <motion.div
            className="w-full h-full bg-gradient-to-r from-transparent via-[#FF7A00]/10 to-transparent"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.6,
              ease: "easeInOut",
            }}
          />
        </div>
      )}

      {/* Actual image */}
      <img
        src={src}
        alt={alt}
        loading={loading}
        sizes={sizes}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-1000 ${
          isLoaded 
            ? "scale-100 blur-0 opacity-100" 
            : "scale-105 blur-md opacity-0"
        } ${className}`}
      />
    </div>
  );
}
