import React from 'react';
import { motion } from 'framer-motion';
import { Code, Coffee, Music, Camera, MapPin, Calendar } from 'lucide-react';
import { aboutMe, profileAddress, timeline, yearOfExperience } from '../constant';

const About = () => {
  const interests = [
    { icon: Code, title: 'Coding', description: 'Always learning new technologies and frameworks' },
    { icon: Coffee, title: 'Coffee', description: 'Fuel for late-night coding sessions' },
    { icon: Music, title: 'Music', description: 'Jazz and electronic music while working' },
    { icon: Camera, title: 'Photography', description: 'Capturing moments and beautiful landscapes' },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="section-padding py-20">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-dark-900 mb-6">
                About <span className="gradient-text">Me</span>
              </h1>
              <div className="space-y-4 text-lg text-dark-600 leading-relaxed">
                <p>
                 {aboutMe[0]}
                </p>
                <p>
                  {aboutMe[1]}
                </p>
                <p>
                 {aboutMe[2]}
                </p>
              </div>

              <div className="flex items-center space-x-6 mt-8 text-dark-600">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-primary-600" />
                  {profileAddress}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-primary-600" />
                  Available for work
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/images/image.png"
                alt="Alex working"
                className="w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">{yearOfExperience}</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interests */}
      <section className="section-padding py-20 bg-gray-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-dark-900 mb-4">
              My Interests
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Beyond coding, here are some things that inspire and motivate me.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {interests.map((interest, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <interest.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-dark-900 mb-2">
                  {interest.title}
                </h3>
                <p className="text-dark-600">{interest.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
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
              My Journey
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              A timeline of my professional growth and key milestones.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className="flex-1">
                  <div className={`card p-6 ${index % 2 === 0 ? 'mr-8' : 'ml-8'}`}>
                    <div className="text-primary-600 font-bold text-lg mb-2">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-semibold text-dark-900 mb-1">
                      {item.title}
                    </h3>
                    <div className="text-primary-600 font-medium mb-3">
                      {item.company}
                    </div>
                    <p className="text-dark-600">{item.description}</p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                <div className="flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding py-20 bg-dark-900 text-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              My Values
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              The principles that guide my work and interactions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Quality First',
                description: 'I believe in delivering high-quality code that is maintainable, scalable, and well-tested.',
              },
              {
                title: 'Continuous Learning',
                description: 'Technology evolves rapidly, and I stay current with the latest trends and best practices.',
              },
              {
                title: 'Collaboration',
                description: 'Great software is built by great teams. I value open communication and knowledge sharing.',
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;