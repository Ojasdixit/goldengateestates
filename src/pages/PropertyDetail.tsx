import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

const PropertyDetail = () => {
  const { id } = useParams();

  const properties: Record<string, any> = {
    "1": {
      image: property1,
      title: "Modern Mansion",
      location: "Hills, San Francisco",
      price: "$8,500,000",
      beds: 5,
      baths: 6,
      sqft: "6,500",
      description: "A stunning modern mansion featuring floor-to-ceiling windows, infinity pool, and panoramic views of San Francisco Bay. This architectural masterpiece combines luxury living with cutting-edge design.",
    },
    "2": {
      image: property2,
      title: "Luxury Penthouse",
      location: "Downtown, San Francisco",
      price: "$12,000,000",
      beds: 4,
      baths: 5,
      sqft: "5,200",
      description: "Experience unparalleled luxury in this downtown penthouse with breathtaking bay views. Features include a private elevator, chef's kitchen, and access to premium building amenities.",
    },
    "3": {
      image: property3,
      title: "Victorian Mansion",
      location: "Pacific Heights, San Francisco",
      price: "$9,750,000",
      beds: 6,
      baths: 5,
      sqft: "7,800",
      description: "Historic Victorian mansion in prestigious Pacific Heights, meticulously restored with modern amenities while preserving original architectural details. A rare opportunity to own a piece of San Francisco history.",
    },
    "4": {
      image: property4,
      title: "Waterfront Estate",
      location: "Bay Area, San Francisco",
      price: "$15,000,000",
      beds: 6,
      baths: 7,
      sqft: "8,200",
      description: "Exclusive waterfront estate with private dock and stunning Golden Gate Bridge views. This contemporary masterpiece offers the ultimate in luxury coastal living.",
    },
  };

  const property = properties[id || "1"];

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-[600px] object-cover rounded-lg shadow-elegant"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{property.title}</h1>
              
              <div className="flex items-center gap-2 text-muted-foreground mb-8">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-lg">{property.location}</span>
              </div>

              <div className="flex items-center gap-8 mb-8 pb-8 border-b border-border">
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5 text-primary" />
                  <span className="text-lg">{property.beds} Beds</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="w-5 h-5 text-primary" />
                  <span className="text-lg">{property.baths} Baths</span>
                </div>
                <div className="flex items-center gap-2">
                  <Square className="w-5 h-5 text-primary" />
                  <span className="text-lg">{property.sqft} sq ft</span>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <h2 className="text-2xl font-semibold mb-4">About This Property</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {property.description}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-card p-8 rounded-lg shadow-elegant sticky top-32">
                <div className="text-4xl font-bold text-gradient-gold mb-8">
                  {property.price}
                </div>

                <Button
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-elegant shadow-gold mb-4"
                >
                  Schedule Viewing
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-border hover:bg-secondary transition-smooth"
                >
                  Contact Agent
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
