import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Updated gallery with diverse working medical images
  const images = [
    { 
      id: 1, 
      src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      alt: "Modern clinic interior with clean design" 
    },
    { 
      id: 2, 
      src: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      alt: "Medical examination room with equipment" 
    },
    { 
      id: 3, 
      src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      alt: "Advanced diagnostic equipment in use" 
    },
    { 
      id: 4, 
      src: "https://images.unsplash.com/photo-1581982231900-6a1a46b744c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Q29tZm9ydGFibGUlMjBwYXRpZW50JTIwd2FpdGluZyUyMGFyZWF8ZW58MHx8MHx8fDA%3D",
      alt: "Comfortable patient waiting area" 
    },
    { 
      id: 5, 
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Surgical preparation room with modern facilities" 
    },
    { 
      id: 6, 
      src: "https://plus.unsplash.com/premium_photo-1747608208544-22aa21388272?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFBlZGlhdHJpYyUyMGNhcmUlMjBzZWN0aW9uJTIwd2l0aCUyMGNoaWxkLWZyaWVuZGx5JTIwZGVzaWdufGVufDB8fDB8fHww",
      alt: "Pediatric care section with child-friendly design" 
    }
  ];

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <section id="gallery" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Clinic Gallery</h2>
          <p className="section-subtitle">
            Take a tour of our state-of-the-art medical facility
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="cursor-pointer"
              onClick={() => openLightbox(image)}
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className="w-full h-48 sm:h-64 object-cover rounded-xl shadow-md"
              />
              <p className="mt-2 text-center text-gray-600 text-sm sm:text-base">{image.alt}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
          onClick={closeLightbox}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-white text-2xl sm:text-3xl bg-black bg-opacity-50 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center"
              onClick={closeLightbox}
            >
              &times;
            </button>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.alt} 
              className="w-full h-64 sm:h-96 object-contain rounded-xl"
            />
            <p className="mt-2 text-center text-white text-sm sm:text-base">{selectedImage.alt}</p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Gallery;