
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CategoryFilter from '@/components/CategoryFilter.jsx';
import ImageCard from '@/components/ImageCard.jsx';
import LightboxModal from '@/components/LightboxModal.jsx';
import { portfolioImages, categories } from '@/data/portfolioData.js';

const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  
  const filteredImages = activeCategory === 'All'
    ? portfolioImages
    : portfolioImages.filter(img => img.category === activeCategory);
  
  const handleImageClick = (index) => {
    setSelectedImageIndex(index);
  };
  
  const handleClose = () => {
    setSelectedImageIndex(null);
  };
  
  const handlePrevious = () => {
    setSelectedImageIndex((prev) => 
      prev > 0 ? prev - 1 : filteredImages.length - 1
    );
  };
  
  const handleNext = () => {
    setSelectedImageIndex((prev) => 
      prev < filteredImages.length - 1 ? prev + 1 : 0
    );
  };
  
  return (
    <>
      <Helmet>
        <title>Portfolio - Taylor Ann Photography</title>
        <meta name="description" content="Browse our collection of wedding, elopement, portrait, and lifestyle photography. Timeless images capturing authentic moments." />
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
              <h1 className="mb-4">Portfolio</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our collection of timeless photography across weddings, elopements, portraits, and lifestyle sessions
              </p>
            </motion.div>
            
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
            
            {filteredImages.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredImages.map((image, index) => (
                  <ImageCard
                    key={image.id}
                    image={image}
                    onClick={() => handleImageClick(index)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-lg text-muted-foreground">
                  No images found in this category
                </p>
              </div>
            )}
          </div>
        </main>
        
        {selectedImageIndex !== null && (
          <LightboxModal
            image={filteredImages[selectedImageIndex]}
            onClose={handleClose}
            onPrevious={handlePrevious}
            onNext={handleNext}
            hasPrevious={selectedImageIndex > 0}
            hasNext={selectedImageIndex < filteredImages.length - 1}
          />
        )}
        
        <Footer />
      </div>
    </>
  );
};

export default PortfolioPage;
