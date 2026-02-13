import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { products } from '@/data/products';

const TechnicalSheets = () => (
  <div className="container mx-auto px-4 py-12">
    <h1 className="text-4xl font-bold text-primary mb-8">Technical Data Sheets</h1>

    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Request Technical Documentation</CardTitle>
        <CardDescription>Select products to receive detailed technical specifications</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="tds-category">Product Category</Label>
            <Select>
              <SelectTrigger id="tds-category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="paper">Paper & Packaging</SelectItem>
                <SelectItem value="paint">Paint & Coatings</SelectItem>
                <SelectItem value="adhesives">Adhesives & Lamination</SelectItem>
                <SelectItem value="construction">Construction & Furniture</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="tds-email">Email Address</Label>
            <Input id="tds-email" type="email" placeholder="your@email.com" />
          </div>
        </div>
      </CardContent>
    </Card>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product, i) => (
        <Card key={i} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">{product.name}</CardTitle>
            <CardDescription>{product.category}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Request Technical Data Sheet
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);

export default TechnicalSheets;
