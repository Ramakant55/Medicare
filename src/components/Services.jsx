import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: "General Checkup",
      description: "Comprehensive health assessments to monitor your overall well-being and detect potential issues early.",
      icon: "🩺"
    },
    {
      title: "Diagnostics",
      description: "Advanced diagnostic procedures and tests to accurately identify health conditions and diseases.",
      icon: "🔬"
    },
    {
      title: "Heart Checkup",
      description: "Specialized cardiac evaluations to assess heart health and prevent cardiovascular diseases.",
      icon: "❤️"
    },
    {
      title: "Child Care",
      description: "Pediatric services tailored to meet the unique health needs of infants, children, and adolescents.",
      icon: "👶"
    },
    {
      title: "Dental Care",
      description: "Preventive and restorative dental treatments to maintain optimal oral health.",
      icon: "🦷"
    },
    {
      title: "Emergency",
      description: "Immediate medical care for urgent health issues and emergency situations.",
      icon: "🚨"
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Medical Services</h2>
          <p className="section-subtitle">
            Comprehensive healthcare solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;