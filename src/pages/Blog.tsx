import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Building Scalable React Applications: Best Practices and Patterns',
      excerpt: 'Learn how to structure large React applications for maintainability and performance. This comprehensive guide covers component architecture, state management, and optimization techniques.',
      content: 'In this post, we explore advanced patterns for building scalable React applications...',
      author: 'Alex Johnson',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'React',
      tags: ['React', 'JavaScript', 'Architecture', 'Best Practices'],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true,
    },
    {
      id: 2,
      title: 'The Future of Web Development: Trends to Watch in 2024',
      excerpt: 'Explore the emerging trends and technologies that are shaping the future of web development, from AI integration to new frameworks and tools.',
      content: 'The web development landscape is constantly evolving...',
      author: 'Alex Johnson',
      date: '2024-01-10',
      readTime: '6 min read',
      category: 'Web Development',
      tags: ['Trends', 'Future', 'Technology', 'Web Development'],
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true,
    },
    {
      id: 3,
      title: 'Mastering TypeScript: Advanced Types and Patterns',
      excerpt: 'Dive deep into TypeScript\'s advanced type system and learn how to leverage powerful patterns for better code quality and developer experience.',
      content: 'TypeScript has become an essential tool for modern JavaScript development...',
      author: 'Alex Johnson',
      date: '2024-01-05',
      readTime: '10 min read',
      category: 'TypeScript',
      tags: ['TypeScript', 'JavaScript', 'Types', 'Programming'],
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
    },
    {
      id: 4,
      title: 'Optimizing Node.js Performance: Tips and Techniques',
      excerpt: 'Learn practical strategies to improve your Node.js application performance, from memory management to database optimization.',
      content: 'Performance optimization is crucial for Node.js applications...',
      author: 'Alex Johnson',
      date: '2023-12-28',
      readTime: '7 min read',
      category: 'Node.js',
      tags: ['Node.js', 'Performance', 'Backend', 'Optimization'],
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
    },
    {
      id: 5,
      title: 'CSS Grid vs Flexbox: When to Use Which',
      excerpt: 'A comprehensive comparison of CSS Grid and Flexbox, with practical examples and guidelines for choosing the right layout method.',
      content: 'CSS Grid and Flexbox are both powerful layout systems...',
      author: 'Alex Johnson',
      date: '2023-12-20',
      readTime: '5 min read',
      category: 'CSS',
      tags: ['CSS', 'Layout', 'Grid', 'Flexbox'],
      image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
    },
    {
      id: 6,
      title: 'Building RESTful APIs with Express.js: A Complete Guide',
      excerpt: 'Step-by-step guide to building robust RESTful APIs using Express.js, including authentication, validation, and error handling.',
      content: 'Express.js is one of the most popular frameworks for building APIs...',
      author: 'Alex Johnson',
      date: '2023-12-15',
      readTime: '12 min read',
      category: 'Backend',
      tags: ['Express.js', 'API', 'Backend', 'Node.js'],
      image: 'https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
    },
  ];

  const categories = ['All', 'React', 'TypeScript', 'Node.js', 'CSS', 'Web Development', 'Backend'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="section-padding py-20">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-dark-900 mb-6">
              My <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-lg text-dark-600 max-w-3xl mx-auto">
              Thoughts, tutorials, and insights about web development, programming, and technology.
              I share my experiences and learnings to help fellow developers grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="section-padding py-16 bg-gray-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-dark-900 mb-4">
              Featured Posts
            </h2>
            <p className="text-lg text-dark-600">
              My most popular and impactful articles.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-0 overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                      Featured
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-dark-500 mb-3">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">
                      {post.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-dark-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs text-dark-500 bg-gray-100 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center text-primary-600 font-medium">
                      Read More
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="section-padding py-20">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-dark-900 mb-8">
              All Posts
            </h2>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-4 mb-8">
              <Tag className="h-5 w-5 text-dark-600 mt-2" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-dark-600 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-0 overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {post.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="px-2 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                        Featured
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-dark-500 mb-3">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs mb-3 inline-block">
                    {post.category}
                  </span>
                  
                  <h3 className="text-lg font-semibold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-dark-600 mb-4 line-clamp-3 text-sm">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs text-dark-500 bg-gray-100 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 2 && (
                        <span className="text-xs text-dark-500">
                          +{post.tags.length - 2}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-primary-600 font-medium text-sm">
                      Read
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding py-20 bg-dark-900 text-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Stay Updated
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Subscribe to my newsletter to get the latest posts and updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-dark-800 border border-dark-600 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
              />
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
            <p className="text-sm text-gray-400 mt-4">
              No spam, unsubscribe at any time.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;