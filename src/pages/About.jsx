import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import AboutComponent from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Team members data
  const teamMembers = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      description: "Board-certified cardiologist with over 15 years of experience in preventive cardiology.",
      image: "https://plus.unsplash.com/premium_photo-1661722591980-3c546c7de11a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjUwfHxhJTIwYnVhdGlmdWxsJTIwd29tZW4lMjBkb2N0b3J8ZW58MHx8MHx8fDA%3D"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Internal Medicine",
      description: "Internist specializing in chronic disease management and preventive healthcare.",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatrician",
      description: "Pediatrician dedicated to providing compassionate care for children of all ages.",
      image: "https://images.unsplash.com/photo-1683348858658-7c6b0eff2a16?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE3fHxhJTIwYnVhdGlmdWxsJTIwd29tZW4lMjBkb2N0b3J8ZW58MHx8MHx8fDA%3D"
    },
    {
      id: 4,
      name: "Dr. David Wilson",
      specialty: "Orthopedic Surgeon",
      description: "Orthopedic surgeon specializing in joint replacement and sports injuries.",
      image: "https://plus.unsplash.com/premium_photo-1682130171029-49261a5ba80a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YSUyMGJ1YXRpZnVsbCUyMGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D"
    }
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-blue-50 to-teal-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6">About Our Medical Practice</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Providing exceptional healthcare services with compassion and expertise for over a decade
            </p>
          </motion.div>
        </div>
      </div>
      
      {/* Additional Intro Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Your Health is Our Highest Standard</h2>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                At MediCare, we understand that healthcare is more than just treating illnesses—it's about fostering wellness, 
                preventing disease, and supporting you through every stage of life. Our patient-centered approach ensures that 
                every interaction is personalized to meet your unique health needs.
              </p>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                With state-of-the-art diagnostic equipment and a team of board-certified specialists, we provide comprehensive 
                care across multiple disciplines. Our commitment to continuous learning and adoption of the latest medical 
                technologies means you receive the most advanced treatments available.
              </p>
              <div className="mt-8">
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">Advanced Medical Technology</h3>
                    <p className="text-gray-600 text-sm sm:text-base">We utilize cutting-edge equipment for accurate diagnosis and treatment</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">Compassionate Care</h3>
                    <p className="text-gray-600 text-sm sm:text-base">Our team treats every patient with empathy and respect</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-xl overflow-hidden shadow-lg"
            >
              <img 
                src="https://images.unsplash.com/photo-1758206523660-3ef5a51f1113?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fG1lZGljYWwlMjBjYXJlJTIwdGVhbXxlbnwwfHwwfHx8MA%3D%3D" 
                alt="Medical Care Team" 
                className="w-full h-80 sm:h-96 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
      
      <AboutComponent />
      <WhyChooseUs />
      
      {/* Additional Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Our Comprehensive Approach to Healthcare</h2>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                At MediCare, we believe in treating the whole person, not just the symptoms. Our holistic approach 
                combines cutting-edge medical technology with compassionate care to ensure the best possible outcomes 
                for every patient.
              </p>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                Our multidisciplinary team works together to create personalized treatment plans that address not 
                only your immediate health concerns but also focus on long-term wellness and prevention. We understand 
                that each patient is unique, which is why our care is tailored to meet your individual needs.
              </p>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                From routine check-ups to complex medical procedures, we're committed to providing the highest 
                standard of care in a comfortable, welcoming environment. Our state-of-the-art facilities are 
                designed with your comfort and safety in mind.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-2">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Personalized Treatment Plans</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-2">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Evidence-Based Medicine</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-2">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Continuity of Care</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center mr-2">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Patient Education</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-xl overflow-hidden shadow-lg"
            >
              <img 
                src="https://plus.unsplash.com/premium_photo-1661310003900-44d2d2cc488a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Our Comprehensive Approach to Healthcare" 
                className="w-full h-80 sm:h-96 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Our Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Meet Our Medical Team</h2>
            <p className="section-subtitle">
              Highly qualified professionals dedicated to your health and well-being
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {teamMembers.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (member.id - 1) * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden text-center"
              >
                <img src={member.image} alt={member.name} className="w-full h-64 object-cover" />
                <div className="p-4 sm:p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-primary mb-3">{member.specialty}</p>
                  <p className="text-gray-600 text-sm">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* History Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="order-2 lg:order-1 rounded-xl overflow-hidden shadow-lg"
            >
              <img 
                src="https://plus.unsplash.com/premium_photo-1661634732661-20ebba77ae20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fE91ciUyMEpvdXJuZXklMjBUaHJvdWdoJTIwSGVhbHRoY2FyZSUyMEV4Y2VsbGVuY2V8ZW58MHx8MHx8fDA%3D" 
                alt="Our Journey Through Healthcare Excellence" 
                className="w-full h-80 sm:h-96 object-cover"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Our Journey Through Healthcare Excellence</h2>
              <p className="text-gray-600 mb-6 text-sm sm:text-base">
                Founded in 2010, MediCare began as a small clinic with a big vision: to provide exceptional 
                healthcare that treats patients as individuals, not just cases. Over the years, we've grown 
                into a comprehensive medical practice while staying true to our founding principles.
              </p>
              <div className="space-y-4">
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-white font-bold">2010</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Foundation Year</h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      Opened our doors with just 3 physicians and a commitment to patient-centered care.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <span className="text-white font-bold">2015</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Expansion</h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      Expanded to a larger facility and added specialized departments for pediatrics and dermatology.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                      <span className="text-white font-bold">2020</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Digital Transformation</h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      Implemented electronic health records and telemedicine services to improve patient access.
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center">
                      <span className="text-white font-bold">2023</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Today</h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      Serving over 10,000 patients annually with a team of 25+ healthcare professionals.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Mission & Values</h2>
            <p className="section-subtitle">
              The principles that guide our healthcare practice
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-6 sm:p-8 rounded-xl shadow-md text-center"
            >
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Patient-Centered Care</h3>
              <p className="text-gray-600 text-sm sm:text-base">
                We put our patients first in everything we do, ensuring personalized treatment plans that address your unique needs.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white p-6 sm:p-8 rounded-xl shadow-md text-center"
            >
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Excellence in Medicine</h3>
              <p className="text-gray-600 text-sm sm:text-base">
                We strive for the highest standards in medical care, using evidence-based practices and staying current with medical advances.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white p-6 sm:p-8 rounded-xl shadow-md text-center"
            >
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Community Commitment</h3>
              <p className="text-gray-600 text-sm sm:text-base">
                We're dedicated to improving the health of our community through education, prevention, and accessible care.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;