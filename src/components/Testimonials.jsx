import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient",
      content: "Dr. Smith provided exceptional care during my heart procedure. Her expertise and compassionate approach made all the difference in my recovery.",
      avatar: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
    },
    {
      name: "Michael Chen",
      role: "Patient",
      content: "The entire staff made me feel comfortable throughout my treatment. Professional, caring, and thorough - exactly what you want from healthcare providers.",
      avatar: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
    },
    {
      name: "Emily Rodriguez",
      role: "Patient",
      content: "I've been seeing Dr. Smith for years, and she consistently delivers outstanding medical care. Her attention to detail and genuine concern for patients is remarkable.",
      avatar: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
    },
    {
      name: "David Wilson",
      role: "Patient",
      content: "The diagnostics team identified my condition early, which was crucial for successful treatment. I'm grateful for their accuracy and professionalism.",
      avatar: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="testimonials" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Patient Testimonials</h2>
          <p className="section-subtitle">
            Hear what our patients have to say about their experience
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-6 sm:p-8 text-center"
          >
            <div className="flex justify-center mb-6">
              <img 
                src={testimonials[currentIndex].avatar} 
                alt={testimonials[currentIndex].name} 
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-primary"
              />
            </div>
            <p className="text-gray-600 text-base sm:text-lg italic mb-6">
              "{testimonials[currentIndex].content}"
            </p>
            <h4 className="text-xl font-bold text-gray-800">{testimonials[currentIndex].name}</h4>
            <p className="text-primary">{testimonials[currentIndex].role}</p>
          </motion.div>

          <button
            onClick={prevTestimonial}
            className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-6 bg-white rounded-full shadow-md p-2 hover:bg-gray-100 transition hidden sm:block"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-6 bg-white rounded-full shadow-md p-2 hover:bg-gray-100 transition hidden sm:block"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex ? 'bg-primary' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;