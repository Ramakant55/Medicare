import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';

const BlogDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // In a real app, this would come from an API or CMS
  const { id } = useParams();
  
  const blogPosts = [
    {
      id: 1,
      title: "5 Essential Health Screenings for Adults Over 40",
      excerpt: "Regular health screenings can help detect potential issues early. Learn which tests are most important for your age group.",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      date: "May 15, 2023",
      author: "Dr. Jane Smith",
      category: "Preventive Care",
      content: `
        <p>As we age, our bodies undergo various changes that can increase the risk of certain health conditions. Regular health screenings become increasingly important after the age of 40 to detect potential issues early when they're most treatable.</p>
        
        <h2 class="text-2xl font-bold mt-6 mb-4">1. Blood Pressure Screening</h2>
        <p>High blood pressure often has no symptoms, earning it the nickname "silent killer." Regular monitoring can help prevent heart disease, stroke, and kidney problems. Adults should have their blood pressure checked at least once every two years, or more frequently if they have risk factors.</p>
        
        <h2 class="text-2xl font-bold mt-6 mb-4">2. Cholesterol Test</h2>
        <p>High cholesterol levels can lead to heart disease and stroke. A simple blood test can measure your cholesterol levels. Men aged 35 and older and women aged 45 and older should be tested regularly, or earlier if there's a family history of heart disease.</p>
        
        <h2 class="text-2xl font-bold mt-6 mb-4">3. Diabetes Screening</h2>
        <p>Type 2 diabetes becomes more common with age. A blood glucose test can detect prediabetes or diabetes early. Adults over 45 should be tested every three years, or more frequently if they have risk factors like obesity or a family history of diabetes.</p>
        
        <h2 class="text-2xl font-bold mt-6 mb-4">4. Cancer Screenings</h2>
        <p>Early detection significantly improves cancer survival rates. Essential screenings include:</p>
        <ul class="list-disc pl-6 mt-2 space-y-2">
          <li>Colonoscopy every 10 years starting at age 45</li>
          <li>Mammograms every 1-2 years for women starting at age 40-50</li>
          <li>Skin examinations for unusual moles or changes</li>
          <li>Prostate cancer screening for men (discuss with your doctor)</li>
        </ul>
        
        <h2 class="text-2xl font-bold mt-6 mb-4">5. Bone Density Test</h2>
        <p>Osteoporosis risk increases with age, especially for women after menopause. A bone density test can detect bone loss before fractures occur. Women over 65 and men over 70 should be tested, or earlier if there are risk factors.</p>
        
        <h2 class="text-2xl font-bold mt-6 mb-4">Conclusion</h2>
        <p>Regular health screenings are an investment in your future. While these tests may seem routine, they play a crucial role in maintaining your health and catching problems early. Talk to your healthcare provider about which screenings are right for you based on your age, gender, family history, and lifestyle factors.</p>
      `
    },
    {
      id: 2,
      title: "Understanding Heart Health: Risk Factors and Prevention",
      excerpt: "Heart disease is the leading cause of death worldwide. Discover how to protect your cardiovascular health.",
      image: "https://plus.unsplash.com/premium_photo-1702598804322-0451f7b1e99c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fFVuZGVyc3RhbmRpbmclMjBIZWFydCUyMEhlYWx0aCUzQSUyMFJpc2slMjBGYWN0b3JzJTIwYW5kJTIwUHJldmVudGlvbnxlbnwwfHwwfHx8MA%3D%3D",
      date: "April 28, 2023",
      author: "Dr. Michael Chen",
      category: "Cardiology",
      content: `
        <p>Heart disease remains the leading cause of death globally, claiming millions of lives each year. However, many risk factors are modifiable through lifestyle changes and medical intervention. Understanding these factors is the first step toward better heart health.</p>
        
        <h2 class="text-2xl font-bold mt-6 mb-4">Major Risk Factors</h2>
        <p>Some risk factors for heart disease include:</p>
        <ul class="list-disc pl-6 mt-2 space-y-2">
          <li>High blood pressure</li>
          <li>High cholesterol levels</li>
          <li>Smoking</li>
          <li>Diabetes</li>
          <li>Obesity</li>
          <li>Physical inactivity</li>
          <li>Unhealthy diet</li>
          <li>Excessive alcohol consumption</li>
          <li>Family history of heart disease</li>
          <li>Age (risk increases with age)</li>
        </ul>
        
        <h2 class="text-2xl font-bold mt-6 mb-4">Prevention Strategies</h2>
        <p>Here are evidence-based approaches to protect your heart:</p>
        
        <h3 class="text-xl font-bold mt-4 mb-2">1. Maintain a Heart-Healthy Diet</h3>
        <p>Focus on fruits, vegetables, whole grains, lean proteins, and healthy fats. Limit processed foods, added sugars, and excessive sodium.</p>
        
        <h3 class="text-xl font-bold mt-4 mb-2">2. Exercise Regularly</h3>
        <p>Aim for at least 150 minutes of moderate-intensity aerobic activity per week, plus muscle-strengthening activities twice a week.</p>
        
        <h3 class="text-xl font-bold mt-4 mb-2">3. Manage Stress</h3>
        <p>Chronic stress can damage your heart. Practice relaxation techniques like meditation, deep breathing, or yoga.</p>
        
        <h3 class="text-xl font-bold mt-4 mb-2">4. Get Quality Sleep</h3>
        <p>Poor sleep is linked to higher heart disease risk. Aim for 7-9 hours of quality sleep per night.</p>
        
        <h3 class="text-xl font-bold mt-4 mb-2">5. Regular Checkups</h3>
        <p>Regular medical checkups can help detect and manage risk factors early.</p>
        
        <h2 class="text-2xl font-bold mt-6 mb-4">Know the Warning Signs</h2>
        <p>Recognizing heart attack symptoms can save lives. Common signs include:</p>
        <ul class="list-disc pl-6 mt-2 space-y-2">
          <li>Chest pain or discomfort</li>
          <li>Shortness of breath</li>
          <li>Nausea or vomiting</li>
          <li>Lightheadedness or dizziness</li>
          <li>Pain in the jaw, neck, back, arm, or shoulder</li>
        </ul>
        
        <p>If you experience these symptoms, seek immediate medical attention.</p>
      `
    }
    // Additional posts would be added here in a real application
  ];

  const blogPost = blogPosts.find(post => post.id === parseInt(id)) || blogPosts[0];

  // Related posts (excluding the current post)
  const relatedPosts = blogPosts.filter(post => post.id !== blogPost.id).slice(0, 3);

  return (
    <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link 
            to="/blog" 
            className="inline-flex items-center text-primary hover:text-blue-700 mb-6 transition-colors text-sm sm:text-base"
          >
            ← Back to Blog
          </Link>
          
          <div className="mb-6">
            <span className="text-xs sm:text-sm font-semibold px-3 py-1 bg-blue-100 text-primary rounded-full">
              {blogPost.category}
            </span>
          </div>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">{blogPost.title}</h1>
          
          <div className="flex flex-col sm:flex-row sm:items-center text-gray-600 mb-8 text-sm sm:text-base">
            <span>By {blogPost.author}</span>
            <span className="hidden sm:block mx-2">•</span>
            <span className="sm:ml-2">{blogPost.date}</span>
          </div>
          
          <div className="h-64 sm:h-96 rounded-xl overflow-hidden mb-8">
            <img 
              src={blogPost.image} 
              alt={blogPost.title} 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div 
            className="prose max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: blogPost.content }}
          />
        </motion.div>
        
        {/* Related Posts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">Related Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-32 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 text-sm sm:text-base">{post.title}</h3>
                  <Link 
                    to={`/blog/${post.id}`} 
                    className="text-primary text-sm font-semibold hover:text-blue-700 transition-colors"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogDetail;