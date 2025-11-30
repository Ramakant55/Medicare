import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Blog = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const blogPosts = [
    {
      id: 1,
      title: "5 Essential Health Screenings for Adults Over 40",
      excerpt: "Regular health screenings can help detect potential issues early. Learn which tests are most important for your age group.",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "May 15, 2023",
      author: "Dr. Jane Smith",
      category: "Preventive Care"
    },
    {
      id: 2,
      title: "Understanding Heart Health: Risk Factors and Prevention",
      excerpt: "Heart disease is the leading cause of death worldwide. Discover how to protect your cardiovascular health.",
      image: "https://plus.unsplash.com/premium_photo-1702598804322-0451f7b1e99c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fFVuZGVyc3RhbmRpbmclMjBIZWFydCUyMEhlYWx0aCUzQSUyMFJpc2slMjBGYWN0b3JzJTIwYW5kJTIwUHJldmVudGlvbnxlbnwwfHwwfHx8MA%3D%3D",
      date: "April 28, 2023",
      author: "Dr. Michael Chen",
      category: "Cardiology"
    },
    {
      id: 3,
      title: "The Importance of Mental Health in Overall Wellness",
      excerpt: "Mental and physical health are deeply connected. Explore the relationship between mind and body wellness.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "April 12, 2023",
      author: "Dr. Emily Rodriguez",
      category: "Mental Health"
    },
    {
      id: 4,
      title: "Nutrition Tips for a Stronger Immune System",
      excerpt: "Proper nutrition is key to maintaining a robust immune system. Learn which foods can help keep you healthy.",
      image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "March 30, 2023",
      author: "Dr. David Wilson",
      category: "Nutrition"
    },
    {
      id: 5,
      title: "Pediatric Care: What to Expect During Regular Checkups",
      excerpt: "Regular pediatric visits are crucial for child development. Understand what happens during these appointments.",
      image: "https://plus.unsplash.com/premium_photo-1658506951041-c407101156b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fFBlZGlhdHJpYyUyMENhcmUlM0ElMjBXaGF0JTIwdG8lMjBFeHBlY3QlMjBEdXJpbmclMjBSZWd1bGFyJTIwQ2hlY2t1cHN8ZW58MHx8MHx8fDA%3D",
      date: "March 18, 2023",
      author: "Dr. Sarah Johnson",
      category: "Pediatrics"
    },
    {
      id: 6,
      title: "Managing Chronic Conditions: Tips for Daily Life",
      excerpt: "Living with a chronic condition requires special attention. Discover strategies for better management.",
      image: "https://plus.unsplash.com/premium_photo-1681997032051-65de32a5b798?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fE1hbmFnaW5nJTIwQ2hyb25pYyUyMENvbmRpdGlvbnMlM0ElMjBUaXBzJTIwZm9yJTIwRGFpbHklMjBMaWZlfGVufDB8fDB8fHww",
      date: "March 5, 2023",
      author: "Dr. Jane Smith",
      category: "Chronic Care"
    },
    {
      id: 7,
      title: "Telemedicine: The Future of Healthcare Access",
      excerpt: "Telemedicine is changing how we receive healthcare. Learn about its benefits and limitations.",
      image: "https://plus.unsplash.com/premium_photo-1661764878654-3d0fc2eefcca?w=800&auto=format&fit=crop",
      date: "February 22, 2023",
      author: "Dr. Michael Chen",
      category: "Technology"
    }
  ];

  return (
    <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="section-title">Health & Wellness Blog</h1>
          <p className="section-subtitle">
            Stay informed with the latest health tips, medical advances, and wellness advice from our experts
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-4 sm:p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-primary rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500">{post.date}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4 text-sm sm:text-base">{post.excerpt}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-gray-700">By {post.author}</span>
                  <Link 
                    to={`/blog/${post.id}`} 
                    className="text-primary font-semibold hover:text-blue-700 transition-colors text-sm sm:text-base"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;