import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, LinkIcon, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import {truncate} from 'string-case-utils'
import { professionName, profileName, projects, socialMedia } from '../constant';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="section-padding py-20 lg:py-32">
        <div className="container-max">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <motion.div variants={itemVariants} className="mb-6">
                <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
                  👋 Welcome to my portfolio
                </span>
                <h1 className="text-4xl lg:text-6xl font-bold text-dark-900 mb-4">
                  Hi, I'm{' '}
                  <span className="gradient-text">{profileName}</span>
                </h1>
                <h2 className="text-xl lg:text-2xl text-dark-600 mb-6">
                  {professionName}
                </h2>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="text-lg text-dark-600 mb-8 leading-relaxed"
              >
                I craft exceptional digital experiences with modern technologies.
                Passionate about clean code, innovative solutions, and building
                products that make a difference.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 mb-8"
              >
                <Link to="/projects" className="btn-primary inline-flex items-center">
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <a
                  href="/docs/Swetabh_Suman_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex space-x-4"
              >
                {socialMedia.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md hover:scale-105 transition-all duration-200"
                    aria-label={social.label}
                  >
                    <social.icon className="h-6 w-6 text-dark-600" />
                  </a>
                ))}
              </motion.div>
            </div>

            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <div className="relative z-10">
                <img
                  src="/images/image.png"
                  alt={profileName}
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 rounded-2xl transform rotate-6 scale-105 opacity-20"></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="section-padding py-16 bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { number: '25+', label: 'Projects Completed' },
              { number: '3+', label: 'Years Experience' },
              { number: '20+', label: 'Technologies' },
              { number: '100%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-dark-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="section-padding py-20">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-dark-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my skills and passion for development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {projects.slice(0,3).map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold text-dark-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-dark-600 mb-4">{truncate(project.description,100)}</p>
                <div className='flex justify-between'>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="skill-tag">
                        {tag}
                      </span>
                    ))}

                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-500 hover:text-blue-700 transition-colors duration-200"
                  >
                    <LinkIcon className="w-5 h-5" />
                  </a>

                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/projects" className="btn-primary inline-flex items-center">
              View All Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;