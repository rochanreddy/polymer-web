import { Link } from 'react-router-dom';
import { FlaskConical, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => (
  <footer className="bg-primary text-primary-foreground pt-12 pb-6">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <FlaskConical className="w-6 h-6 text-accent" />
            <span className="text-lg font-bold">POLYMER SOLUTIONS</span>
          </div>
          <p className="text-sm opacity-80">
            Premium polymer and adhesive solutions for Indian industries. Quality raw materials with pan-India delivery.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2 text-sm opacity-80">
            <Link to="/" className="block hover:text-accent">Home</Link>
            <Link to="/products" className="block hover:text-accent">Products</Link>
            <Link to="/industries" className="block hover:text-accent">Industries</Link>
            <Link to="/technical-sheets" className="block hover:text-accent">Technical Sheets</Link>
            <Link to="/contact" className="block hover:text-accent">Contact</Link>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Product Categories</h4>
          <div className="space-y-2 text-sm opacity-80">
            <p>Paper & Packaging</p>
            <p>Paint & Coatings</p>
            <p>Adhesives & Lamination</p>
            <p>Construction & Furniture</p>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <div className="space-y-3 text-sm opacity-80">
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 mt-0.5 text-accent" />
              <span>Industrial Area, Phase-II, Mumbai, Maharashtra</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-accent" />
              <span>+91 XXXXX XXXXX</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-accent" />
              <span>sales@polymersolutions.com</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 pt-6 text-center text-sm opacity-60">
        © {new Date().getFullYear()} Polymer Solutions. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
