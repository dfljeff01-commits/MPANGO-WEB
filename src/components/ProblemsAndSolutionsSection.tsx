import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';

const problems = [
  {
    question: "Are sales orders not reaching you in time? Sales staff intercepting orders?",
    description: "Sales representatives receive orders but don't report them, stealing company orders through warehouse management loopholes, causing loss of many customers when they leave",
    icon: AlertTriangle,
    solution: {
      title: "Customer Relationship Management (CRM)",
      description: "Systematically manage customer information with all orders directly entering the system, preventing customer loss due to sales staff turnover",
      benefits: ["Transparent order management", "Secure customer data protection", "Prevent order interception"]
    }
  },
  {
    question: "Is your purchasing process inefficient? Orders prone to errors?",
    description: "Retailers place orders via phone, SMS, or WhatsApp - error-prone, hard to track, time-consuming. Wholesaler order processing relies entirely on manual work",
    icon: AlertTriangle,
    solution: {
      title: "Convenient Ordering & Order Management",
      description: "24/7 ordering availability with real-time order status visibility, reducing communication costs and errors",
      benefits: ["Online ordering system", "Real-time order tracking", "Automatic order aggregation"]
    }
  },
  {
    question: "High cash transaction risks? Difficult fund management?",
    description: "Cash-based transactions pose high security risks and management difficulties, carrying cash is inconvenient and unsafe",
    icon: AlertTriangle,
    solution: {
      title: "Simplified Payment Solutions",
      description: "Integrated M-Pesa and other mobile payments, supporting online prepayment, cash on delivery (COD), and credit sales",
      benefits: ["Mobile payment integration", "Multiple payment methods", "Reduced cash risks"]
    }
  },
  {
    question: "High customer trust costs? Difficult to expand new customers?",
    description: "Cash-and-carry transactions based on primitive trust relationships make it difficult to quickly establish new customer relationships",
    icon: AlertTriangle,
    solution: {
      title: "Digital Sales Channels",
      description: "Reduce dependence on large offline sales teams, reach and manage more dispersed small retailers at lower costs",
      benefits: ["Online customer acquisition", "Digital trust system", "Lower customer acquisition costs"]
    }
  },
  {
    question: "Low operational efficiency? High labor costs?",
    description: "Manual order taking, aggregation, and dispatching are inefficient, error-prone, and require significant labor costs",
    icon: AlertTriangle,
    solution: {
      title: "Enhanced Operational Efficiency",
      description: "Automatically aggregate orders, reduce manual order-taking errors and communication time, let teams focus on customer relationships and market expansion",
      benefits: ["Automated processing", "Reduced manual errors", "Improved team efficiency"]
    }
  },
  {
    question: "Lack of market data? Decision-making based on experience?",
    description: "Unable to obtain accurate market data, don't know which products sell well, difficult inventory management, decisions lack data support",
    icon: AlertTriangle,
    solution: {
      title: "Data-Driven Decision Making",
      description: "Gain valuable frontline market data: product sales performance, regional trends, inventory turnover, customer purchasing behavior",
      benefits: ["Real-time sales data", "Market trend analysis", "Smart inventory management"]
    }
  }
];

export const ProblemsAndSolutionsSection = () => {
  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Are You Facing These Challenges?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We deeply understand East African wholesalers' pain points and provide targeted digital solutions for each challenge
          </p>
        </div>

        <div className="space-y-16">
          {problems.map((problem, index) => (
            <div key={index} className="relative">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Problem Side */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Card className="border-l-4 border-l-red-500 shadow-lg hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-start mb-4">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                          <problem.icon className="w-6 h-6 text-red-600" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-red-700 mb-2">
                            {problem.question}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {problem.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Solution Side */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Card className="border-l-4 border-l-green-500 shadow-lg hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-start mb-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-green-700 mb-2">
                            {problem.solution.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 leading-relaxed">
                            {problem.solution.description}
                          </p>
                          <ul className="space-y-2">
                            {problem.solution.benefits.map((benefit, benefitIndex) => (
                              <li key={benefitIndex} className="flex items-center text-sm text-green-700">
                                <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Arrow Connector */}
              <div className="flex justify-center my-4 lg:absolute lg:top-1/2 lg:left-1/2 lg:transform lg:-translate-x-1/2 lg:-translate-y-1/2 lg:z-10">
                <div className={`w-12 h-12 gradient-primary rounded-full flex items-center justify-center shadow-lg ${index % 2 === 1 ? 'lg:rotate-180' : ''}`}>
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to Solve These Problems?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let MPANGO help you digitally transform, improve operational efficiency, reduce costs, and expand market coverage
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="gradient-primary text-white px-8 py-4 text-lg font-semibold hover:opacity-90">
                Try System for Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" className="border-2 border-primary text-primary px-8 py-4 text-lg font-semibold hover:bg-primary hover:text-white">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};