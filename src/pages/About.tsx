import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import aboutOffice from "@/assets/about-office.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-gradient-gold">Golden Gate Estates</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Setting the standard for luxury real estate in San Francisco since 1998
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <img
              src={aboutOffice}
              alt="Golden Gate Estates luxury office"
              className="w-full h-[500px] object-cover rounded-lg shadow-elegant"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded in 1998, Golden Gate Estates has established itself as the premier luxury real estate agency in San Francisco. Our commitment to excellence and unwavering dedication to our clients has made us the trusted choice for discerning buyers and sellers.
                </p>
                <p>
                  With over 25 years of experience in the luxury property market, we have successfully facilitated transactions exceeding $2 billion, representing the finest properties in San Francisco's most prestigious neighborhoods.
                </p>
                <p>
                  Our team of seasoned professionals brings unparalleled market knowledge, discretion, and personalized service to every transaction, ensuring that your real estate journey is smooth and successful.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Values</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Excellence</h3>
                  <p className="text-muted-foreground">
                    We maintain the highest standards in every aspect of our service, from property selection to client care.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Integrity</h3>
                  <p className="text-muted-foreground">
                    Honesty and transparency guide every interaction, building lasting relationships based on trust.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Expertise</h3>
                  <p className="text-muted-foreground">
                    Our deep market knowledge and proven track record ensure optimal outcomes for our clients.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Discretion</h3>
                  <p className="text-muted-foreground">
                    We understand the importance of privacy in luxury transactions and maintain the utmost confidentiality.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
