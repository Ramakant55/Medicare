import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '5000+', label: 'Patients Treated' },
    { value: '500+', label: 'Surgeries' },
    { value: '98%', label: 'Positive Reviews' }
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">About Our Doctor</h2>
          <p className="section-subtitle">
            Meet our highly qualified and experienced medical professional
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Doctor Profile Image */}
            <img 
              src="/doc2-img.png" 
              alt="Dr. Jane Smith" 
              className="w-full h-80 sm:h-96 object-cover rounded-xl shadow-lg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Dr. Jane Smith</h3>
            <p className="text-primary font-semibold text-lg sm:text-xl mb-6">Cardiologist & Internal Medicine Specialist</p>
            <p className="text-gray-600 mb-6">
              With over 10 years of experience in cardiology and internal medicine, Dr. Smith has dedicated her career 
              to providing compassionate and comprehensive healthcare. She completed her residency at Johns Hopkins 
              Hospital and is board-certified in both internal medicine and cardiology.
            </p>
            <p className="text-gray-600 mb-8">
              Dr. Smith is committed to staying at the forefront of medical advancements and regularly attends 
              conferences to ensure her patients receive the most up-to-date and effective treatments.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-4 bg-blue-50 rounded-lg"
                >
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm sm:text-base text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;