import { Link } from 'react-router-dom';
import { Microscope, Factory, Headset, Truck, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

const trustSignals = [
  { icon: <Microscope className="w-8 h-8 text-accent" />, title: 'Lab Tested Quality', description: 'Every batch tested for consistency and performance' },
  { icon: <Factory className="w-8 h-8 text-accent" />, title: 'Bulk Supply Capable', description: 'Large volume orders with reliable delivery schedules' },
  { icon: <Headset className="w-8 h-8 text-accent" />, title: 'Technical Support', description: 'Expert guidance for formulation and application' },
  { icon: <Truck className="w-8 h-8 text-accent" />, title: 'Pan-India Delivery', description: 'Nationwide distribution network for timely supply' },
];


const Index = () => (
  <div className="space-y-16">
    {/* Hero */}
    <section className="relative bg-gradient-to-br from-primary to-navy-light text-primary-foreground min-h-screen flex items-center px-4 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1513828583688-c52646db42da?w=1920&q=80"
          alt="Industrial machinery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-navy-light/85" />
      </div>



      <div className="container mx-auto text-center relative z-10 py-24">
        <div className="mb-6 inline-block">
          <span className="text-accent font-semibold text-xs md:text-sm tracking-widest uppercase mb-4 block">
            Industry-Leading Solutions
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight text-white">
          <span className="block">
            Advanced Polymer &
          </span>
          <span className="block mt-2">
            Adhesive Solutions
          </span>
          <span className="block text-2xl md:text-3xl lg:text-4xl mt-4 font-semibold text-white/90">
            for Indian Industry
          </span>
        </h1>
        <p className="text-base md:text-lg lg:text-xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed font-light">
          Premium Raw Materials for <span className="font-semibold text-accent">Paper</span>, <span className="font-semibold text-accent">Paint</span>, <span className="font-semibold text-accent">Packaging</span>, and <span className="font-semibold text-accent">Construction</span>
          <span className="block mt-2 text-sm md:text-base opacity-80">
            Bulk supply with consistent viscosity and quality
          </span>
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-orange-dark text-lg px-10 py-6 shadow-2xl hover:shadow-accent/50 transition-all duration-300">
            <Link to="/products">
              View Product Catalog
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-lg px-10 py-6 border-2 border-primary-foreground/40 text-black bg-white/90 hover:bg-white hover:text-black backdrop-blur-sm shadow-xl transition-all duration-300">
            <Link to="/contact">Contact Sales</Link>
          </Button>
        </div>
      </div>
    </section>

    {/* Trust Signals */}
    <section className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {trustSignals.map((s, i) => (
          <Card key={i} className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex justify-center mb-4">{s.icon}</div>
              <h3 className="text-lg font-bold text-primary mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>

    {/* Target Industries */}
    <section className="bg-surface py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Target Industries</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide high-quality raw materials for various manufacturing sectors across India
          </p>
          <Link to="/industries" className="inline-flex items-center text-accent hover:text-orange-dark font-semibold mt-4">
            Explore All Industries
            <ChevronRight className="ml-1 w-5 h-5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Paper Mills',
              description: 'High-performance solutions for paper manufacturing',
              image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80'
            },
            {
              title: 'Paint Manufacturing',
              description: 'Premium binders and dispersants for superior finishes',
              image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80'
            },
            {
              title: 'Packaging Units',
              description: 'Adhesive solutions for flexible and rigid packaging',
              image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80'
            },
            {
              title: 'Furniture Factories',
              description: 'Industrial-grade wood adhesives and bonding agents',
              image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80'
            },
          ].map((industry, i) => (
            <Card key={i} className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300">
              <div className="relative h-64">
                <img
                  src={industry.image}
                  alt={industry.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{industry.title}</h3>
                  <p className="text-sm text-white/90">{industry.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* Product Catalog Preview */}
    <section className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">Product Catalog Preview</h2>
      <Tabs defaultValue="paper" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
          <TabsTrigger value="paper">Paper & Packaging</TabsTrigger>
          <TabsTrigger value="paint">Paint & Coatings</TabsTrigger>
          <TabsTrigger value="adhesives">Adhesives</TabsTrigger>
          <TabsTrigger value="construction">Construction</TabsTrigger>
        </TabsList>
        {[
          { value: 'paper', category: 'Paper & Packaging' },
          { value: 'paint', category: 'Paint & Coatings' },
          { value: 'adhesives', category: 'Adhesives & Lamination' },
          { value: 'construction', category: 'Construction & Furniture' },
        ].map(({ value, category }) => (
          <TabsContent key={value} value={value}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.filter(p => p.category === category).map((product, i) => (
                <ProductCard key={i} product={product} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  </div>
);

export default Index;
