import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', company: '', phone: '', requirementType: '', message: '' });

  const handleChange = (field: string, value: string) => setFormData(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Inquiry submitted:', formData);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h1 className="text-4xl font-bold text-primary mb-6">Contact Our Team</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Get in touch with our technical experts for product specifications, bulk pricing, and custom formulations.
          </p>

          <Card className="mb-6">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent mt-1" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-sm text-muted-foreground">Industrial Area, Phase-II, Mumbai, Maharashtra</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-accent mt-1" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-sm text-muted-foreground">+91 XXXXX XXXXX</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-accent mt-1" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-sm text-muted-foreground">sales@polymersolutions.com</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp Us
            </Button>
            <Button className="flex-1 bg-accent text-accent-foreground hover:bg-orange-dark">
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
          </div>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Send Inquiry</CardTitle>
              <CardDescription>Fill out the form and we'll get back to you within 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input id="name" value={formData.name} onChange={e => handleChange('name', e.target.value)} placeholder="Your full name" required />
                </div>
                <div>
                  <Label htmlFor="company">Company Name *</Label>
                  <Input id="company" value={formData.company} onChange={e => handleChange('company', e.target.value)} placeholder="Your company name" required />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" value={formData.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="+91 XXXXX XXXXX" required />
                </div>
                <div>
                  <Label htmlFor="requirement">Requirement Type *</Label>
                  <Select value={formData.requirementType} onValueChange={v => handleChange('requirementType', v)}>
                    <SelectTrigger id="requirement">
                      <SelectValue placeholder="Select requirement type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bulk">Bulk Order</SelectItem>
                      <SelectItem value="sample">Sample Request</SelectItem>
                      <SelectItem value="technical">Technical Consultation</SelectItem>
                      <SelectItem value="pricing">Pricing Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" value={formData.message} onChange={e => handleChange('message', e.target.value)} placeholder="Tell us about your requirements..." rows={4} />
                </div>
                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-orange-dark">
                  Submit Inquiry
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
