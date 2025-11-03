import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingDown, Zap, Shield, BarChart3, Bell, Users, Check, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  const features = [
    {
      icon: TrendingDown,
      title: 'Smart Price Tracking',
      description: 'Track prices across any digital product or service with intelligent monitoring',
    },
    {
      icon: Zap,
      title: 'AI-Powered Predictions',
      description: 'Get accurate price predictions and buy/wait recommendations using machine learning',
    },
    {
      icon: Shield,
      title: 'Fake Deal Detection',
      description: 'Identify genuine discounts from permanent fake sales with our authenticity scoring',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Visualize price trends, seasonality patterns, and historical data',
    },
    {
      icon: Bell,
      title: 'Real-time Alerts',
      description: 'Get instant notifications when prices drop below your threshold',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Share tracked items and insights with your team for business accounts',
    },
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        '10 tracked items',
        'Daily price checks',
        'Basic alerts',
        'Price history (30 days)',
        'Email notifications',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$6',
      period: 'per month',
      features: [
        'Unlimited tracked items',
        'Hourly price checks',
        'AI price predictions',
        'Price history (unlimited)',
        'Priority notifications',
        'Advanced analytics',
        'API access',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Business',
      price: '$25',
      period: 'per month',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Shared dashboards',
        'Custom integrations',
        'Priority support',
        'SSO authentication',
        'Advanced reporting',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <TrendingDown className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Project Titan
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/register">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-4" variant="secondary">
          Universal Price Intelligence Platform
        </Badge>
        <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Never Overpay for
          <br />
          Digital Products Again
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Track prices across SaaS, courses, domains, and software. Get AI-powered predictions and
          real-time alerts to save money on every purchase.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/register">
            <Button size="lg" className="gap-2">
              Start Tracking Free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Button size="lg" variant="outline">
            Watch Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
          <div>
            <p className="text-4xl font-bold text-blue-600">10K+</p>
            <p className="text-sm text-muted-foreground">Items Tracked</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-indigo-600">$2M+</p>
            <p className="text-sm text-muted-foreground">Total Savings</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-purple-600">5K+</p>
            <p className="text-sm text-muted-foreground">Happy Users</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Powerful Features</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to track prices intelligently and save money on digital products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your needs. All plans include core features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`border-none shadow-lg hover:shadow-xl transition-all ${
                plan.popular ? 'ring-2 ring-blue-600 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-blue-600 text-white text-center py-2 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">/ {plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/register">
                  <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                    {plan.cta}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="border-none shadow-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
          <CardContent className="py-16 text-center">
            <h3 className="text-4xl font-bold mb-4">Ready to Start Saving?</h3>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of users who are already saving money with Project Titan
            </p>
            <Link to="/register">
              <Button size="lg" variant="secondary" className="gap-2">
                Get Started for Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              © 2025 Project Titan. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Terms
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
