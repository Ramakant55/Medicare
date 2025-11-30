import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="pt-16 bg-gradient-to-r from-blue-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6">
              Your Health, <span className="text-primary">Our Priority</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 max-w-lg">
              Providing exceptional medical care with compassion and expertise. 
              Our team of dedicated professionals is committed to your well-being.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/appointment" className="btn-primary inline-block">
                Book Appointment
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Local Doctor Image with Curved Design - Increased Size */}
              <div className="relative overflow-hidden rounded-[50%] border-8 border-white shadow-2xl">
                <img 
                  src="/doc-img.png" 
                  alt="Professional Doctor" 
                  className="w-full h-80 sm:h-96 md:h-[500px] object-cover rounded-[50%]"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-secondary w-16 h-16 sm:w-24 sm:h-24 rounded-lg"></div>
              <div className="absolute -top-4 -left-4 bg-primary w-12 h-12 sm:w-16 sm:h-16 rounded-lg"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;