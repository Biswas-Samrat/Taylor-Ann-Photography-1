
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Camera, Heart, Sparkles } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const AboutPage = () => {
  const philosophyPoints = [
    {
      icon: Camera,
      title: 'Authentic storytelling',
      description: 'Every photograph should capture genuine emotion and tell a meaningful story that resonates for years to come'
    },
    {
      icon: Heart,
      title: 'Personal connection',
      description: 'Building trust and rapport with clients ensures comfortable, natural moments that translate into beautiful imagery'
    },
    {
      icon: Sparkles,
      title: 'Timeless elegance',
      description: 'Classic composition and refined editing create images that remain beautiful and relevant through changing trends'
    }
  ];
  
  return (
    <>
      <Helmet>
        <title>About - Taylor Ann Photography</title>
        <meta name="description" content="Meet Taylor Ann, a professional photographer based in Manhattan, IL, specializing in weddings, elopements, and portraits with a timeless, elegant approach." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
            >
              <h1 className="mb-4">About Taylor Ann</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Capturing life's most precious moments with elegance and authenticity
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-2 lg:order-1"
              >
                <h2 className="mb-6">Hello, I'm Taylor Ann</h2>
                <div className="space-y-4 text-foreground/90 leading-relaxed">
                  <p>
                    For over a decade, I've had the privilege of documenting love stories, celebrations, and intimate moments across the Midwest. Based in Manhattan, Illinois, my approach to photography blends timeless elegance with authentic storytelling.
                  </p>
                  <p>
                    What began as a passion for capturing candid moments has evolved into a career dedicated to creating heirloom-quality images. I believe that the best photographs happen when you feel comfortable, confident, and genuinely yourself in front of the camera.
                  </p>
                  <p>
                    Whether you're planning an intimate elopement, a grand celebration, or simply want to preserve this chapter of your life, I'm here to create images that reflect your unique story with artistry and care.
                  </p>
                  <p>
                    When I'm not behind the camera, you'll find me exploring new locations, spending time with my family, or planning my next adventure. I'm grateful every day that I get to do what I love.
                  </p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-2"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1544212408-c711b7c19b92"
                    alt="Taylor Ann, professional photographer, holding camera and smiling"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-center mb-16">My approach & philosophy</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {philosophyPoints.map((point, index) => (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-wine-red/10 text-wine-red mb-6">
                      <point.icon size={28} />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{point.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {point.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
