
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Button from '@/components/Button.jsx';
import { pricingPackages } from '@/data/portfolioData.js';

const PricingPage = () => {
  return (
    <>
      <Helmet>
        <title>Investment & Pricing - Taylor Ann Photography</title>
        <meta name="description" content="Explore our photography packages for weddings, elopements, and portrait sessions. Transparent pricing with exceptional value and quality." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="mb-4">Investment & Pricing</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Thoughtfully designed packages to capture your most important moments with exceptional quality and care
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {pricingPackages.map((pkg, index) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative rounded-2xl p-8 flex flex-col ${
                    pkg.highlighted
                      ? 'bg-card border-2 border-wine-red shadow-xl shadow-wine-red/10 scale-105'
                      : 'bg-muted border border-olive-green'
                  }`}
                >
                  {pkg.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-wine-red text-white px-4 py-1 rounded-full text-sm font-medium">
                      Recommended
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-semibold mb-2">{pkg.name}</h3>
                    <p className="text-4xl font-bold text-wine-red mb-3">{pkg.price}</p>
                    <p className="text-sm text-muted-foreground">{pkg.description}</p>
                  </div>
                  
                  <ul className="space-y-3 mb-8 flex-grow">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="text-olive-green mr-3 mt-0.5 flex-shrink-0" size={20} />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link to="/contact" className="mt-auto">
                    <Button
                      variant={pkg.highlighted ? 'primary' : 'outline'}
                      className="w-full"
                    >
                      Book This Package
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-muted rounded-2xl p-8 md:p-12 text-center"
            >
              <h2 className="text-3xl font-semibold mb-4">Custom packages available</h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Every celebration is unique. If you need a customized package tailored to your specific needs, I'd love to create something perfect for you.
              </p>
              <Link to="/contact">
                <Button variant="secondary" size="lg">
                  Inquire About Custom Packages
                </Button>
              </Link>
            </motion.div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default PricingPage;
