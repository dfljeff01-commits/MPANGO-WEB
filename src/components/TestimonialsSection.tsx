import { Card, CardContent } from '@/components/ui/card';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mwangi',
    role: 'Wholesale Manager',
    company: 'Nairobi Trading Co.',
    image: '/images/team_success_2.jpeg',
    content: 'MPANGO transformed our business operations. We increased our reach by 300% and reduced payment processing time from days to minutes.',
    rating: 5,
    stats: '300% growth in 6 months'
  },
  {
    name: 'James Kiprotich',
    role: 'CEO',
    company: 'East Africa Distributors',
    image: '/images/team_success_3.jpeg',
    content: 'The logistics network is incredible. We can now serve customers across 4 countries with reliable delivery times and real-time tracking.',
    rating: 5,
    stats: '4 countries, 99% delivery success'
  },
  {
    name: 'Amina Hassan',
    role: 'Operations Director',
    company: 'Dar es Salaam Wholesale Hub',
    image: '/images/logistics_2.jpeg',
    content: 'The mobile money integration made transactions seamless for our customers. Our payment collection improved by 250%.',
    rating: 5,
    stats: '250% payment efficiency'
  }
];

export const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Success Stories from East Africa
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of successful wholesalers and retailers who have transformed 
            their businesses with MPANGO.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative overflow-hidden border-0 shadow-lg hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-8">
                <div className="absolute top-4 right-4 text-primary/20">
                  <Quote className="w-8 h-8" />
                </div>
                
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <p className="text-sm font-medium text-primary">{testimonial.company}</p>
                  </div>
                </div>

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                <div className="bg-primary/5 rounded-lg p-4">
                  <p className="text-sm font-semibold text-primary text-center">
                    {testimonial.stats}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Start your journey with MPANGO today and become part of East Africa's
              digital commerce revolution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="gradient-primary text-white px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Get Started Now
              </button>
              <button className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};