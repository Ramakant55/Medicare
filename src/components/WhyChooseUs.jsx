import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
  const benefits = [
    {
      title: "Trusted Doctor",
      description: "Board-certified physicians with years of experience and a proven track record of successful treatments.",
      icon: "👨‍⚕️"
    },
    {
      title: "Advanced Equipment",
      description: "State-of-the-art medical technology and equipment for accurate diagnosis and effective treatment.",
      icon: "⚙️"
    },
    {
      title: "Fast Diagnosis",
      description: "Quick and accurate diagnostic procedures to begin treatment without unnecessary delays.",
      icon: "⏱️"
    },
    {
      title: "Clean & Hygienic",
      description: "Sterile environment following the highest standards of cleanliness and infection control.",
      icon: "🧼"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">
            Exceptional healthcare services that set us apart from the rest
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-blue-50 rounded-xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;