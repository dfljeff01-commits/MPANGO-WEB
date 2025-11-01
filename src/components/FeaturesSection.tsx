import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, CreditCard, Truck, Smartphone, Globe, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Local Market Insights',
    description: 'Deep understanding of East African markets with real-time data and trends to help you make informed decisions.',
    image: '/images/hero_business_3.webp'
  },
  {
    icon: CreditCard,
    title: 'Seamless Payment Solutions',
    description: 'Integrated mobile money, bank transfers, and digital payment systems tailored for East African markets.',
    image: '/images/payment_1.jpeg'
  },
  {
    icon: Truck,
    title: 'Reliable Logistics Network',
    description: 'Comprehensive delivery and warehousing solutions across Kenya, Tanzania, Uganda, and Rwanda.',
    image: '/images/logistics_1.jpeg'
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Platform',
    description: 'Optimized for mobile devices with offline capabilities, perfect for on-the-go business management.',
    image: '/images/hero_business_2.png'
  },
  {
    icon: Globe,
    title: 'Multi-Language Support',
    description: 'Available in English and Swahili, with plans for additional East African languages.',
    image: '/images/team_success_1.png'
  },
  {
    icon: BarChart3,
    title: 'Supply Chain Management',
    description: 'End-to-end visibility and control over your supply chain with advanced analytics and reporting.',
    image: '/images/hero_business_4.jpeg'
  }
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose MPANGO?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built specifically for East African markets, our platform combines local expertise 
            with cutting-edge technology to drive your business forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 border-0 shadow-md">
              <CardContent className="p-6">
                <div className="relative mb-6 h-48 rounded-lg overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center shadow-lg">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};