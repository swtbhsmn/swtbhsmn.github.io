import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Cloud, Smartphone, Palette, Zap } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend Development',
      skills: [
        { name: 'JavaScript', level: 95 },
        { name: 'React', level: 92 },
        { name: 'TypeScript', level: 90 },
        { name: 'Next.js', level: 88 },
        { name: 'CSS3', level: 95 },
      ],
    },
    {
      icon: Database,
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 92 },
        { name: 'Python', level: 88 },
        { name: 'Express.js', level: 90 },
        { name: 'FastAPI', level: 80 },
        { name: 'GraphQL', level: 82 },
        { name: 'REST APIs', level: 95 },
        { name: 'Microservices', level: 80 },
      ],
    },
    {
      icon: Database,
      title: 'Databases',
      skills: [
        { name: 'MongoDB', level: 90 },
        { name: 'Redis', level: 82 },
        { name: 'MySQL', level: 80 },
        { name: 'DynamoDB', level: 75 },
      ],
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      skills: [
        { name: 'AWS', level: 85 },
        { name: 'Docker', level: 88 },
        { name: 'CI/CD', level: 82 },
      ],
    },
    {
      icon: Zap,
      title: 'Tools & Others',
      skills: [
        { name: 'Git', level: 95 },
        { name: 'Webpack', level: 85 },
        { name: 'Vite', level: 85 },
        { name: 'Jest', level: 88 },
        { name: 'Chai', level: 82 },
        { name: 'Mocha', level: 82 },
        { name: 'Figma', level: 80 },
        { name: 'Agile', level: 90 },
        { name: 'Chrome Plugin', level: 90 },
      ],
    },
  ];

  const certifications = [
    {
      title: 'AWS Certified Developer',
      issuer: 'Amazon Web Services',
      date: '2023',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      title: 'Server-side Development with Node.js, Express, and MongoDB',
      issuer: 'Coursera',
      date: '2020',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      title: 'Front-End Web Development with React',
      issuer: 'Coursera',
      date: '2020',
      image: 'https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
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
            className="text-center mb-16"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-dark-900 mb-6">
              My <span className="gradient-text">Skills</span>
            </h1>
            <p className="text-lg text-dark-600 max-w-3xl mx-auto">
              A comprehensive overview of my technical skills, tools, and technologies I work with.
              I'm always learning and expanding my skill set to stay current with industry trends.
            </p>
          </motion.div>

          {/* Skills Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {[
              { number: '20+', label: 'Technologies' },
              { number: '3+', label: 'Years Experience' },
              { number: '25+', label: 'Projects Built' },
              { number: '3+', label: 'Certifications' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-dark-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Categories */}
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
              Technical Skills
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              My proficiency across different areas of software development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mr-4">
                    <category.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark-900">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-dark-700 font-medium">{skill.name}</span>
                        <span className="text-sm text-dark-500">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: skillIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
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
              Certifications
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Professional certifications that validate my expertise in various technologies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-20 h-20 mx-auto rounded-full mb-4 object-cover"
                />
                <h3 className="text-lg font-semibold text-dark-900 mb-2">
                  {cert.title}
                </h3>
                <p className="text-primary-600 font-medium mb-1">{cert.issuer}</p>
                <p className="text-dark-500 text-sm">{cert.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Philosophy */}
      <section className="section-padding py-20 bg-dark-900 text-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Continuous Learning
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              "The beautiful thing about learning is that no one can take it away from you."
              I believe in staying curious and continuously expanding my knowledge to build better solutions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Stay Current',
                  description: 'Following industry trends and emerging technologies',
                },
                {
                  title: 'Practice Daily',
                  description: 'Coding challenges and personal projects',
                },
                {
                  title: 'Share Knowledge',
                  description: 'Contributing to open source and mentoring others',
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Skills;