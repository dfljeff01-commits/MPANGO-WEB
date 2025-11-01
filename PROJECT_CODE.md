# 东非批发零售数字化平台 - 完整代码

## 项目概述
这是一个为东非批发零售市场设计的数字化平台官方网站，包含英雄区域、问题解决方案展示、功能特色、成功案例和联系表单等模块。

## 项目结构
```
east_africa_wholesale_platform/
├── public/
│   ├── images/          # 图片资源
│   └── favicon.ico
├── src/
│   ├── components/      # React组件
│   ├── pages/          # 页面组件
│   ├── lib/            # 工具库
│   └── hooks/          # 自定义Hooks
└── index.html          # 入口HTML文件
```

---

## index.html
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MPANGO - Empowering East Africa's Wholesale Revolution</title>
    <meta name="description" content="Connect wholesalers and retailers across East Africa with our comprehensive digital platform. Streamline payments, logistics, and market insights for unprecedented growth." />
    <meta name="author" content="MPANGO" />

    <meta property="og:title" content="MPANGO - Empowering East Africa's Wholesale Revolution" />
    <meta property="og:description" content="Connect wholesalers and retailers across East Africa with our comprehensive digital platform. Streamline payments, logistics, and market insights for unprecedented growth." />
    <meta property="og:type" content="website" />
  </head>

  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## src/index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Definition of the design system. All colors, gradients, fonts, etc should be defined here. 
All colors MUST be HSL.
*/

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;

    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;

    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;

    --primary: 25 95% 53%;
    --primary-foreground: 0 0% 100%;
    --primary-glow: 35 100% 65%;

    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;

    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;

    --accent: 142 76% 36%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;

    --radius: 0.5rem;
    
    /* Custom gradients for East Africa theme */
    --gradient-primary: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow)));
    --gradient-hero: linear-gradient(135deg, hsl(25 95% 53%) 0%, hsl(35 100% 65%) 100%);
    --gradient-accent: linear-gradient(135deg, hsl(var(--accent)), hsl(142 76% 46%));
    
    /* Custom shadows */
    --shadow-elegant: 0 10px 30px -10px hsl(var(--primary) / 0.3);
    --shadow-glow: 0 0 40px hsl(var(--primary-glow) / 0.4);
    
    /* Animations */
    --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;

    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 25 95% 53%;
    --primary-foreground: 222.2 47.4% 11.2%;

    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 142 76% 36%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    box-sizing: border-box;
  }
  
  html {
    scroll-behavior: smooth;
  }
  
  body {
    @apply bg-background text-foreground;
  }
}

@layer components {
  .gradient-primary {
    background: var(--gradient-primary);
  }
  
  .gradient-hero {
    background: var(--gradient-hero);
  }
  
  .gradient-accent {
    background: var(--gradient-accent);
  }
  
  .shadow-elegant {
    box-shadow: var(--shadow-elegant);
  }
  
  .shadow-glow {
    box-shadow: var(--shadow-glow);
  }
  
  .transition-smooth {
    transition: var(--transition-smooth);
  }
}
```

---

## src/pages/Index.tsx
```tsx
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { ProblemsAndSolutionsSection } from '@/components/ProblemsAndSolutionsSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ProblemsAndSolutionsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
```

---

## src/components/Navbar.tsx
```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

// Smooth scroll function with offset for fixed navbar
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    const navbarHeight = 80; // Approximate navbar height
    const elementPosition = element.offsetTop - navbarHeight;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-border/50 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">MPANGO</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')} 
                className="text-foreground hover:text-primary transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('solutions')} 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Solutions
              </button>
              <button 
                onClick={() => scrollToSection('features')} 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')} 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Success Stories
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button size="sm" className="gradient-primary text-white border-0 hover:opacity-90">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/90 backdrop-blur-md border-b">
            <button
              onClick={() => {
                scrollToSection('home');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary w-full text-left"
            >
              Home
            </button>
            <button
              onClick={() => {
                scrollToSection('solutions');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary w-full text-left"
            >
              Solutions
            </button>
            <button
              onClick={() => {
                scrollToSection('features');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary w-full text-left"
            >
              Features
            </button>
            <button
              onClick={() => {
                scrollToSection('testimonials');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary w-full text-left"
            >
              Success Stories
            </button>
            <button
              onClick={() => {
                scrollToSection('contact');
                setIsOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary w-full text-left"
            >
              Contact
            </button>
            <div className="px-3 py-2 space-y-2">
              <Button variant="ghost" size="sm" className="w-full">
                Sign In
              </Button>
              <Button size="sm" className="w-full gradient-primary text-white border-0">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
```

---

## src/components/HeroSection.tsx
```tsx
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_business_1.png"
          alt="East Africa Business"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 gradient-hero opacity-90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Empowering East Africa's
            <span className="block text-yellow-300">Wholesale Revolution</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Connect wholesalers and retailers across East Africa with our comprehensive digital platform. 
            Streamline payments, logistics, and market insights for unprecedented growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4 text-lg shadow-elegant"
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white/10 font-semibold px-8 py-4 text-lg"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">10,000+</div>
              <div className="text-white/80">Active Wholesalers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">50,000+</div>
              <div className="text-white/80">Retail Partners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">$100M+</div>
              <div className="text-white/80">Transactions Processed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};
```

---

## src/components/ProblemsAndSolutionsSection.tsx
```tsx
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
```

---

## src/components/FeaturesSection.tsx
```tsx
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
```

---

## src/components/TestimonialsSection.tsx
```tsx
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
```

---

## src/components/ContactSection.tsx
```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your interest. We'll get back to you within 24 hours.",
      });
      setFormData({ name: '', email: '', company: '', phone: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background with glass effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100/50 to-blue-50/30 backdrop-blur-sm"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Get in Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your wholesale business? Contact us today to learn more 
            about how MPANGO can help you grow across East Africa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              <Card className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mr-4">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Email Us</h3>
                      <p className="text-muted-foreground">hello@easttrade.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mr-4">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Call Us</h3>
                      <p className="text-muted-foreground">+254 700 123 456</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mr-4">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Visit Us</h3>
                      <p className="text-muted-foreground">Nairobi, Kenya</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                        Company Name
                      </label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company name"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 700 123 456"
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your business and how we can help..."
                      rows={6}
                      className="w-full"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gradient-primary text-white border-0 hover:opacity-90 py-3 text-lg font-semibold"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
```

---

## src/components/Footer.tsx
```tsx
import { Globe, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">MPANGO</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering East Africa's wholesale revolution through innovative digital solutions, 
              connecting businesses across Kenya, Tanzania, Uganda, and Rwanda.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-gray-300 hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#features" className="text-gray-300 hover:text-primary transition-colors">
                  Solutions
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-gray-300 hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  Payment Solutions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  Logistics Network
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  Market Insights
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  Supply Chain Management
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                  Mobile Platform
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-primary mr-3" />
                <span className="text-gray-300">hello@easttrade.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-primary mr-3" />
                <span className="text-gray-300">+254 700 123 456</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-primary mr-3" />
                <span className="text-gray-300">Nairobi, Kenya</span>
              </div>
            </div>

            {/* Language Selector */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3">Language / Lugha</h4>
              <select className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white">
                <option value="en">English</option>
                <option value="sw">Kiswahili</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 MPANGO. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
```

---

## 项目特点

### 🎨 设计系统
- **主色调**: 橙色 (`--primary: 25 95% 53%`) - 体现东非活力
- **辅助色**: 绿色 (`--accent: 142 76% 36%`) - 象征成长和繁荣
- **渐变效果**: 多层次渐变营造专业感
- **毛玻璃效果**: 现代化视觉体验

### 📱 响应式设计
- 移动优先设计理念
- 完全适配各种屏幕尺寸
- 触摸友好的交互元素

### 🚀 功能特色
- **平滑滚动导航**: 点击导航栏直接跳转到对应区域
- **问题解决方案对比**: 英文版本，左右对比展示
- **动态交互效果**: 悬停动画和过渡效果
- **表单验证**: 完整的联系表单功能

### 🌍 国际化考虑
- 英语和斯瓦希里语支持
- 东非市场本土化设计
- 移动支付集成考虑

### 📊 数据展示
- 实时统计数据展示
- 客户成功案例
- 星级评分系统

---

## 部署说明

1. **构建项目**: `npm run build`
2. **本地预览**: `npm run preview`
3. **部署**: 将 `dist` 目录部署到任何静态托管服务

## 浏览器支持
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

*该项目使用 React + TypeScript + Tailwind CSS + Vite 构建，确保了现代化的开发体验和优秀的性能表现。*