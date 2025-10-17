import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-sf.jpg";
import { GradientButton } from "@/components/ui/gradient-button";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={heroImage}
          alt="San Francisco skyline at golden hour"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-overlay)" }}
        />
      </motion.div>

      <div className="relative h-full flex items-end justify-center pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Luxury Real Estate in{" "}
            <span className="text-gradient-gold">San Francisco</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="text-xl md:text-2xl text-foreground/90 mb-12 max-w-2xl mx-auto"
          >
            Discover exceptional properties in the most prestigious neighborhoods
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <Link to="/properties">
              <GradientButton>
                View Properties
              </GradientButton>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;