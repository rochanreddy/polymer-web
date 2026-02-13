export interface Product {
  name: string;
  description: string;
  category: string;
}

export const products: Product[] = [
  { name: 'Dry Strength Resin (DSR)', description: 'Enhanced paper strength and durability', category: 'Paper & Packaging' },
  { name: 'Surface Sizing Agents', description: 'Improved surface properties and printability', category: 'Paper & Packaging' },
  { name: 'Poly Vinyl Alcohol (PVA)', description: 'Water-soluble synthetic polymer for adhesion', category: 'Paper & Packaging' },
  { name: 'Modified Starch & Gum', description: 'High-yield blends for paper plate manufacturing', category: 'Paper & Packaging' },
  { name: 'Acrylic Binders', description: 'Superior scrub resistance and color retention', category: 'Paint & Coatings' },
  { name: 'Dispersants', description: 'Optimal pigment distribution and stability', category: 'Paint & Coatings' },
  { name: 'HEC (Thickener)', description: 'Hydroxyethyl cellulose for viscosity control', category: 'Paint & Coatings' },
  { name: 'Ammonia', description: 'pH adjustment and stabilization', category: 'Paint & Coatings' },
  { name: 'Poly Vinyl Acetate', description: 'Versatile adhesive and binder solution', category: 'Paint & Coatings' },
  { name: 'Pressure Sensitive Adhesives (PSA)', description: 'High tack and peel strength for BOPP tapes', category: 'Adhesives & Lamination' },
  { name: 'Lamination Adhesives', description: 'Strong bonding for multi-layer applications', category: 'Adhesives & Lamination' },
  { name: 'Lamination Films', description: 'Protective and decorative film solutions', category: 'Adhesives & Lamination' },
  { name: 'Tile Binders', description: 'High-strength adhesion for ceramic applications', category: 'Construction & Furniture' },
  { name: 'Wood Adhesives', description: 'Furniture-grade bonding solutions', category: 'Construction & Furniture' },
  { name: 'Waterproofing Polymers', description: 'Durable moisture barrier protection', category: 'Construction & Furniture' },
];

export const categories = ['Paper & Packaging', 'Paint & Coatings', 'Adhesives & Lamination', 'Construction & Furniture'];
