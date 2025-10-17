import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AgentCard from "@/components/AgentCard";

const Agents = () => {
  const agents = [
    {
      name: "Sarah Mitchell",
      role: "Senior Real Estate Agent",
      email: "sarah@goldengateestates.com",
      phone: "(415) 555-0101",
    },
    {
      name: "James Anderson",
      role: "Luxury Property Specialist",
      email: "james@goldengateestates.com",
      phone: "(415) 555-0102",
    },
    {
      name: "Emily Chen",
      role: "Real Estate Consultant",
      email: "emily@goldengateestates.com",
      phone: "(415) 555-0103",
    },
    {
      name: "Michael Torres",
      role: "Property Investment Advisor",
      email: "michael@goldengateestates.com",
      phone: "(415) 555-0104",
    },
  ];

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
              Our <span className="text-gradient-gold">Expert Team</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Meet our dedicated team of luxury real estate professionals committed to finding your perfect property
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {agents.map((agent, index) => (
              <AgentCard key={agent.email} {...agent} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Agents;
