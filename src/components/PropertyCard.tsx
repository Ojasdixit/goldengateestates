import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bed, Bath, Square } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface PropertyCardProps {
  id: number;
  image: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  index?: number;
}

const PropertyCard = ({
  id,
  image,
  title,
  location,
  price,
  beds,
  baths,
  sqft,
  index = 0,
}: PropertyCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
    >
      <Link to={`/property/${id}`}>
        <Card className="overflow-hidden bg-card border-border hover:shadow-gold transition-elegant group">
          <div className="relative h-64 overflow-hidden">
            <motion.img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-elegant"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute top-4 right-4">
              <span className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-semibold">
                {price}
              </span>
            </div>
          </div>

          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-smooth">
              {title}
            </h3>
            <p className="text-muted-foreground mb-4">{location}</p>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Bed className="w-4 h-4 text-primary" />
                <span>{beds} Beds</span>
              </div>
              <div className="flex items-center gap-2">
                <Bath className="w-4 h-4 text-primary" />
                <span>{baths} Baths</span>
              </div>
              <div className="flex items-center gap-2">
                <Square className="w-4 h-4 text-primary" />
                <span>{sqft} sq ft</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;
