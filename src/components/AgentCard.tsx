import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface AgentCardProps {
  name: string;
  role: string;
  email: string;
  phone: string;
  index?: number;
}

const AgentCard = ({ name, role, email, phone, index = 0 }: AgentCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
    >
      <Card className="bg-card border-border hover:shadow-gold transition-elegant">
        <CardContent className="p-8 text-center">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-gold flex items-center justify-center">
            <span className="text-4xl font-bold text-primary-foreground">
              {name.split(" ").map(n => n[0]).join("")}
            </span>
          </div>

          <h3 className="text-2xl font-semibold mb-2">{name}</h3>
          <p className="text-primary mb-6">{role}</p>

          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              <a href={`mailto:${email}`} className="hover:text-primary transition-smooth">
                {email}
              </a>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <a href={`tel:${phone}`} className="hover:text-primary transition-smooth">
                {phone}
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AgentCard;
