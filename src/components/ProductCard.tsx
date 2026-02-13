import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Product } from '@/data/products';

const ProductCard = ({ product }: { product: Product }) => (
  <Card className="hover:shadow-lg transition-shadow">
    <CardHeader>
      <CardTitle className="text-lg text-primary">{product.name}</CardTitle>
      <CardDescription>{product.description}</CardDescription>
    </CardHeader>
    <CardContent className="space-y-2">
      <Button variant="outline" className="w-full" size="sm">
        <Download className="w-4 h-4 mr-2" />
        Request TDS
      </Button>
      <Button className="w-full bg-accent text-accent-foreground hover:bg-orange-dark" size="sm">
        Get Quote
      </Button>
    </CardContent>
  </Card>
);

export default ProductCard;
