import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

const Properties = () => {
  const properties = [
    {
      id: 1,
      image: property1,
      title: "Modern Mansion",
      location: "Hills, San Francisco",
      price: "$8,500,000",
      beds: 5,
      baths: 6,
      sqft: "6,500",
    },
    {
      id: 2,
      image: property2,
      title: "Luxury Penthouse",
      location: "Downtown, San Francisco",
      price: "$12,000,000",
      beds: 4,
      baths: 5,
      sqft: "5,200",
    },
    {
      id: 3,
      image: property3,
      title: "Victorian Mansion",
      location: "Pacific Heights, San Francisco",
      price: "$9,750,000",
      beds: 6,
      baths: 5,
      sqft: "7,800",
    },
    {
      id: 4,
      image: property4,
      title: "Waterfront Estate",
      location: "Bay Area, San Francisco",
      price: "$15,000,000",
      beds: 6,
      baths: 7,
      sqft: "8,200",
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
              Luxury <span className="text-gradient-gold">Properties</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Browse our exclusive collection of premium homes in San Francisco's most prestigious neighborhoods
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property, index) => (
              <PropertyCard key={property.id} {...property} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Properties;
