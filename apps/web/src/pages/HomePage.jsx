
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Button from '@/components/Button.jsx';
import { portfolioImages } from '@/data/portfolioData.js';

const HomePage = () => {
  const featuredCategories = [
    {
      name: 'Weddings',
      image: 'https://images.unsplash.com/photo-1614725077723-139ccd57f7f8',
      description: 'Timeless celebration of your special day'
    },
    {
      name: 'Elopements',
      image: 'https://images.unsplash.com/photo-1635199282123-df03aacb3176',
      description: 'Intimate moments in breathtaking locations'
    },
    {
      name: 'Couples',
      image: 'https://images.unsplash.com/photo-1613640990184-a11364ec8c2e',
      description: 'Authentic connection and love stories'
    }
  ];
  
  const recentWork = portfolioImages.slice(0, 6);
  
  return (
    <>
      <Helmet>
        <title>Taylor Ann Photography - Capturing Moments, Creating Memories</title>
        <meta name="description" content="Professional wedding, elopement, and portrait photography in Manhattan, IL. Timeless images that tell your unique story." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1613640990184-a11364ec8c2e"
              alt="Elegant couple portrait showcasing romantic connection"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          >
            <h1 className="text-white mb-6">
              Capturing Moments, Creating Memories
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              Timeless photography that tells your unique story with elegance and authenticity
            </p>
            <Link to="/contact">
              <Button size="lg" className="group">
                Book a Session
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
              </Button>
            </Link>
          </motion.div>
        </section>
        
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Featured Galleries</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our signature photography collections
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCategories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link to="/portfolio" className="group block">
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-muted">
                      <img
                        src={category.image}
                        alt={`${category.name} photography collection`}
                        className="w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <h3 className="text-2xl font-semibold text-white mb-2">{category.name}</h3>
                          <p className="text-white/80">{category.description}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Recent Work</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A glimpse into our latest photography sessions
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentWork.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-card"
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-sm text-white/90">{image.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link to="/portfolio">
                <Button variant="outline" size="lg">
                  View Full Portfolio
                </Button>
              </Link>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
