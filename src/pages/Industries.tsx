import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const industryData = [
  {
    title: 'Paper Plate Manufacturing',
    subtitle: 'Raw Materials & Solutions',
    description: 'High-yield Modified Starch and Gum blends specifically formulated for Paper Plate manufacturing. Our solutions ensure consistent viscosity for faster machine runs and superior product quality.',
    features: ['Modified Starch', 'Gum Blends', 'High Viscosity', 'Fast Machine Runs'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
  },
  {
    title: 'Paint Industry',
    subtitle: 'Premium Binders & Dispersants',
    description: 'High-performance Acrylic Binders and Dispersants formulated for superior scrub resistance and exceptional color retention. Ideal for both interior and exterior paint applications.',
    features: ['Acrylic Binders', 'Dispersants', 'HEC Thickener', 'Color Retention'],
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80',
  },
  {
    title: 'Packaging Industry',
    subtitle: 'Advanced Adhesive Solutions',
    description: 'Pressure Sensitive Adhesives (PSA) with exceptional tack and peel strength, perfect for BOPP Tape coating and various packaging applications requiring reliable bonding.',
    features: ['PSA Technology', 'BOPP Tape', 'Lamination', 'High Tack Strength'],
    image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80',
  },
  {
    title: 'Furniture Manufacturing',
    subtitle: 'Industrial-Grade Wood Adhesives',
    description: 'Furniture-grade Wood Adhesives engineered for superior bonding strength and long-lasting durability in demanding industrial applications and high-quality furniture production.',
    features: ['Wood Adhesives', 'Furniture Grade', 'Industrial Strength', 'Durable Bonding'],
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  },
];

const Industries = () => (
  <div className="min-h-screen">
    {/* Hero Section */}
    <section className="bg-gradient-to-br from-primary to-navy-light text-primary-foreground py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Industries We Serve</h1>
        <p className="text-xl opacity-90 max-w-3xl mx-auto">
          Providing specialized polymer and adhesive solutions across diverse manufacturing sectors
        </p>
      </div>
    </section>

    {/* Industries Sections */}
    {industryData.map((industry, index) => (
      <section
        key={index}
        className={`py-16 ${index % 2 === 0 ? 'bg-white' : 'bg-surface'}`}
      >
        <div className="container mx-auto px-4">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            {/* Image Side */}
            <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="relative group overflow-hidden rounded-lg shadow-xl">
                <img
                  src={industry.image}
                  alt={industry.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <Badge className="bg-accent text-accent-foreground mb-2">
                    {industry.subtitle}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                {industry.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {industry.description}
              </p>

              {/* Features List */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {industry.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-accent text-accent-foreground hover:bg-orange-dark">
                  Request Technical Details
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/products">View Products</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    ))}

    {/* CTA Section */}
    <section className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Need a Custom Solution?
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          Our technical team can develop specialized formulations tailored to your specific industry requirements
        </p>
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-orange-dark" asChild>
          <Link to="/contact">
            Contact Our Experts
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </Button>
      </div>
    </section>
  </div>
);

export default Industries;
