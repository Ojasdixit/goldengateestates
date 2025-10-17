import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

const Index = () => {
  const featuredProperties = [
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
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient-gold">Properties</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our handpicked selection of the finest luxury homes in San Francisco
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property, index) => (
            <PropertyCard key={property.id} {...property} index={index} />
          ))}
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="text-5xl font-bold text-gradient-gold mb-4">25+</div>
              <h3 className="text-xl font-semibold mb-2">Years Experience</h3>
              <p className="text-muted-foreground">Serving San Francisco&apos;s luxury market</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="text-5xl font-bold text-gradient-gold mb-4">$2B+</div>
              <h3 className="text-xl font-semibold mb-2">Properties Sold</h3>
              <p className="text-muted-foreground">In premium San Francisco locations</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="text-5xl font-bold text-gradient-gold mb-4">500+</div>
              <h3 className="text-xl font-semibold mb-2">Happy Clients</h3>
              <p className="text-muted-foreground">Trusted by discerning buyers</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient-gold">Process</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A seamless journey from listing to ownership transfer, guided by our expert team
          </p>
        </motion.div>

        <div className="space-y-12">
          {[
            {
              step: "01",
              title: "Initial Consultation",
              description: "We begin with a comprehensive consultation to understand your property goals, market expectations, and timeline. Our experts provide a detailed market analysis and pricing strategy tailored to your unique property.",
            },
            {
              step: "02",
              title: "Property Preparation & Marketing",
              description: "Our team coordinates professional photography, staging recommendations, and creates a premium marketing package. We list your property across exclusive networks and leverage our extensive buyer database for maximum exposure.",
            },
            {
              step: "03",
              title: "Negotiations & Offer Review",
              description: "When offers arrive, we provide expert guidance through the negotiation process, ensuring you receive the best possible terms. We handle all communications and paperwork with meticulous attention to detail.",
            },
            {
              step: "04",
              title: "Due Diligence & Escrow",
              description: "Once an offer is accepted, we coordinate inspections, appraisals, and work closely with escrow officers to ensure a smooth transaction. We keep you informed at every stage and address any issues promptly.",
            },
            {
              step: "05",
              title: "Closing & Ownership Transfer",
              description: "On closing day, all documents are signed, funds are transferred, and ownership is officially recorded. We ensure every detail is handled professionally, making your property transfer seamless and stress-free.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-2">
                <div className="text-6xl font-bold text-gradient-gold">{item.step}</div>
              </div>
              <div className="lg:col-span-10 space-y-4">
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                {index < 4 && (
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mt-8" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Invest in <span className="text-gradient-gold">Real Estate?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real estate remains one of the most reliable and rewarding investment vehicles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Consistent Appreciation",
              description: "San Francisco luxury properties have historically appreciated 8-12% annually, outperforming most traditional investments.",
            },
            {
              title: "Tangible Asset",
              description: "Unlike stocks or bonds, real estate is a physical asset you can see, use, and improve, providing security and stability.",
            },
            {
              title: "Tax Advantages",
              description: "Benefit from mortgage interest deductions, property tax deductions, and favorable capital gains treatment.",
            },
            {
              title: "Rental Income",
              description: "Generate passive income through short-term or long-term rentals in one of America's most sought-after markets.",
            },
            {
              title: "Inflation Hedge",
              description: "Real estate values and rental income typically rise with inflation, protecting your purchasing power over time.",
            },
            {
              title: "Legacy Building",
              description: "Create generational wealth and leave a lasting legacy for your family through strategic property investments.",
            },
          ].map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="bg-card p-8 rounded-lg border border-border hover:shadow-gold transition-elegant"
            >
              <h3 className="text-xl font-semibold mb-4 text-primary">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Client <span className="text-gradient-gold">Success Stories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real results from satisfied clients who trusted us with their property journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Robert Chen",
                title: "Tech Executive",
                quote: "Golden Gate Estates helped me find the perfect penthouse in just three weeks. Their market knowledge and negotiation skills saved me over $500,000. Absolutely exceptional service.",
                investment: "$11.5M Purchase",
              },
              {
                name: "Patricia Williams",
                title: "Investment Fund Manager",
                quote: "I have worked with many real estate agencies, but none compare to the professionalism and expertise of Golden Gate Estates. They helped me build a portfolio worth over $25 million.",
                investment: "$25M Portfolio",
              },
              {
                name: "David Martinez",
                title: "Entrepreneur",
                quote: "Selling my Pacific Heights mansion was seamless thanks to their strategic marketing. We received multiple offers within days and closed above asking price. Truly remarkable.",
                investment: "$9.2M Sale",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="bg-background p-8 rounded-lg border border-border"
              >
                <div className="text-6xl text-primary mb-4">"</div>
                <p className="text-muted-foreground mb-6 italic">{testimonial.quote}</p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-lg">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  <p className="text-sm text-primary mt-2">{testimonial.investment}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="text-gradient-gold">Neighborhoods</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover San Francisco&apos;s most prestigious and investment-worthy locations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              name: "Pacific Heights",
              avgPrice: "$8.5M",
              appreciation: "+12% YoY",
              description: "Historic mansions and stunning bay views make this one of San Francisco&apos;s most exclusive neighborhoods.",
            },
            {
              name: "Russian Hill",
              avgPrice: "$6.2M",
              appreciation: "+9% YoY",
              description: "Charming Victorian homes and proximity to downtown attract discerning buyers seeking urban sophistication.",
            },
            {
              name: "Sea Cliff",
              avgPrice: "$12M",
              appreciation: "+15% YoY",
              description: "Coastal luxury at its finest, with direct ocean access and unparalleled privacy for elite buyers.",
            },
            {
              name: "Presidio Heights",
              avgPrice: "$7.8M",
              appreciation: "+10% YoY",
              description: "Tree-lined streets and architectural gems create a serene sanctuary near the Presidio park.",
            },
          ].map((neighborhood, index) => (
            <motion.div
              key={neighborhood.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="bg-card p-8 rounded-lg border border-border hover:shadow-gold transition-elegant"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-semibold">{neighborhood.name}</h3>
                <span className="text-primary font-bold">{neighborhood.avgPrice}</span>
              </div>
              <div className="text-sm text-primary mb-4">{neighborhood.appreciation}</div>
              <p className="text-muted-foreground">{neighborhood.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Market <span className="text-gradient-gold">Insights</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Stay ahead with data-driven insights from San Francisco&apos;s luxury market
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                metric: "94%",
                label: "Above Asking Price",
                detail: "Luxury homes sold in Q4 2024",
              },
              {
                metric: "18 Days",
                label: "Average Time on Market",
                detail: "For properties over $5M",
              },
              {
                metric: "+22%",
                label: "International Buyers",
                detail: "Year-over-year increase",
              },
              {
                metric: "$850K",
                label: "Average Price Gain",
                detail: "For 5-year hold period",
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-gradient-gold mb-2">{stat.metric}</div>
                <h3 className="text-xl font-semibold mb-2">{stat.label}</h3>
                <p className="text-sm text-muted-foreground">{stat.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient-gold">Offices</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Strategically located throughout San Francisco to serve you better
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              location: "Downtown Office",
              address: "123 Market Street, Suite 2000",
              city: "San Francisco, CA 94105",
              phone: "(415) 555-0123",
              hours: "Mon-Fri: 9AM-6PM",
            },
            {
              location: "Pacific Heights",
              address: "2450 Broadway Street",
              city: "San Francisco, CA 94115",
              phone: "(415) 555-0124",
              hours: "Mon-Sat: 10AM-7PM",
            },
            {
              location: "Marina District",
              address: "3201 Fillmore Street",
              city: "San Francisco, CA 94123",
              phone: "(415) 555-0125",
              hours: "Mon-Sat: 10AM-7PM",
            },
          ].map((office, index) => (
            <motion.div
              key={office.location}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="bg-card p-8 rounded-lg border border-border hover:shadow-gold transition-elegant"
            >
              <h3 className="text-2xl font-semibold mb-4 text-primary">{office.location}</h3>
              <div className="space-y-2 text-muted-foreground">
                <p>{office.address}</p>
                <p>{office.city}</p>
                <p className="pt-2 border-t border-border">{office.phone}</p>
                <p className="text-sm">{office.hours}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose <span className="text-gradient-gold">Golden Gate Estates</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the difference of working with San Francisco&apos;s premier luxury real estate agency
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Exclusive Network",
                description: "Access off-market properties and connect with high-net-worth buyers through our extensive private network built over 25 years.",
              },
              {
                title: "White-Glove Service",
                description: "From property staging to closing coordination, our concierge-level service handles every detail with discretion and professionalism.",
              },
              {
                title: "Market Expertise",
                description: "Our agents average 15+ years of luxury real estate experience in San Francisco, providing unmatched market insights and negotiation skills.",
              },
              {
                title: "Global Reach",
                description: "International partnerships and multilingual agents help us connect with buyers worldwide, ensuring maximum exposure for your property.",
              },
              {
                title: "Proven Track Record",
                description: "With over $2 billion in luxury property sales, we consistently deliver results that exceed client expectations.",
              },
              {
                title: "Investment Advisory",
                description: "Beyond transactions, we provide strategic investment advice to help you build and optimize your real estate portfolio.",
              },
            ].map((advantage, index) => (
              <motion.div
                key={advantage.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="flex gap-6"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">{advantage.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{advantage.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Investment <span className="text-gradient-gold">Benefits</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Understanding the financial advantages of San Francisco luxury real estate
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="bg-card p-8 rounded-lg border border-border"
          >
            <h3 className="text-2xl font-semibold mb-6">Portfolio Diversification</h3>
            <p className="text-muted-foreground mb-4">
              Luxury real estate provides essential diversification away from volatile stock markets. San Francisco properties have shown remarkable resilience during economic downturns, with luxury segments recovering faster than broader markets.
            </p>
            <p className="text-muted-foreground">
              By allocating 20-30% of your investment portfolio to prime real estate, you create a hedge against market volatility while building tangible wealth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="bg-card p-8 rounded-lg border border-border"
          >
            <h3 className="text-2xl font-semibold mb-6">Leverage Opportunities</h3>
            <p className="text-muted-foreground mb-4">
              Real estate is one of the few asset classes where you can use leverage effectively. With current luxury property financing options, you can control a $10M asset with as little as $2-3M down payment.
            </p>
            <p className="text-muted-foreground">
              This amplifies your returns - if the property appreciates 10%, your return on actual capital invested could be 30-40% or higher.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="bg-card p-8 rounded-lg border border-border"
          >
            <h3 className="text-2xl font-semibold mb-6">Rental Yield Potential</h3>
            <p className="text-muted-foreground mb-4">
              San Francisco&apos;s strong rental market offers luxury property owners gross yields of 4-6% annually. Short-term luxury rentals can generate even higher returns, often 8-10% in prime locations.
            </p>
            <p className="text-muted-foreground">
              Combined with property appreciation, total returns regularly exceed 12-15% annually, outperforming most traditional investment vehicles.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="bg-card p-8 rounded-lg border border-border"
          >
            <h3 className="text-2xl font-semibold mb-6">1031 Exchange Benefits</h3>
            <p className="text-muted-foreground mb-4">
              Strategic use of 1031 exchanges allows you to defer capital gains taxes indefinitely by reinvesting proceeds into higher-value properties. This powerful tax strategy enables exponential portfolio growth.
            </p>
            <p className="text-muted-foreground">
              Our investment advisors specialize in structuring 1031 exchanges to maximize your wealth accumulation while maintaining tax efficiency.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Begin Your <span className="text-gradient-gold">Journey?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Let our experienced team guide you through every step of your luxury real estate transaction
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-elegant text-lg px-12 py-6 shadow-gold"
            >
              Schedule a Consultation
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
