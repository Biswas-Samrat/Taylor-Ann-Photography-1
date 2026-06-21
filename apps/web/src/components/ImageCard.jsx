
import React from 'react';
import { motion } from 'framer-motion';

const ImageCard = ({ image, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/5] bg-muted"
    >
      <img
        src={image.url}
        alt={image.title}
        className="w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out">
        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
          <h3 className="text-xl font-semibold text-white mb-2">{image.title}</h3>
          <p className="text-sm text-white/80">{image.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ImageCard;
