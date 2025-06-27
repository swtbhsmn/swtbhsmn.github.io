import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Award, Users, TrendingUp, Code } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      "title": "Software Engineer",
      "company": "DataGrokr Analytics Pvt. Ltd.",
      "location": "Bengaluru, Karnataka, India",
      "period": "January 2022 - Present",
      "type": "Full-time",
      "description": "Worked on multiple projects as a fullstack developer. Role includes feature development, enhancement and optimizations, troubleshooting production issues, code review, and participating in daily stand-ups.",
      "achievements": [
        "Optimised React components and improved rendering efficiency, increasing application performance by 35% to 85%",
        "Implemented lazy loading and code-splitting, reducing load times by 50%",
        "Refactored state management using Context API/Redux, leading to smoother UI interactions and a 40% improvement in response time",
        "Monitored and improved front-end performance by implementing best practices and conducting performance testing",
        "Actively contributed to CI/CD workflows and Dockerized environments, ensuring high availability and minimal deployment downtime"
      ],
      "technologies": ["React.js", "Node.js", "FastAPI", "Redux", "Docker", "CI/CD", "JavaScript", "AWS", "Python", "Chalice", "Swagger", "OAuth", "JWT"],
      "logo": "/images/SwetabhSuman.png"
    }
    ,
    {
      "title": "Software Engineer (Intern)",
      "company": "DataGrokr Analytics Pvt. Ltd.",
      "location": "Bengaluru, Karnataka, India",
      "period": "July 2021 - December 2021",
      "type": "Internship",
      "description": "Collaborated with the development team to discuss user interface ideas and applications.",
      "achievements": [
        "Developed RESTful APIs using Express.js, significantly improving data retrieval performance for reporting dashboards",
        "Gained hands-on experience with JavaScript libraries and frameworks, including React.js and Angular"
      ],
      "technologies": ["React.js", "Angular", "Express.js", "JavaScript", "MySQL", "Git", "GitHub"],
      "logo": "/images/SwetabhSuman.png"
    }

  ];

  const stats = [
    { icon: Code, value: '25+', label: 'Projects Completed' },
    { icon: Users, value: '10+', label: 'Clients Served' },
    { icon: Award, value: '3+', label: 'Certifications' },
    { icon: TrendingUp, value: '3+', label: 'Years Experience' },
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
              My <span className="gradient-text">Experience</span>
            </h1>
            <p className="text-lg text-dark-600 max-w-3xl mx-auto">
              A journey through my professional career, highlighting key roles, achievements,
              and the technologies I've worked with along the way.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <stat.icon className="h-8 w-8 text-primary-600" />
                </div>
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-dark-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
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
              Professional Journey
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              My career progression and key milestones in software development.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative mb-12 last:mb-0"
              >
                {/* Timeline Line */}
                {index < experiences.length - 1 && (
                  <div className="absolute left-6 top-20 w-0.5 h-full bg-gray-300 -z-10"></div>
                )}

                <div className="flex items-start space-x-6">
                  {/* Company Logo */}
                  <div className="flex-shrink-0">
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="w-12 h-12 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 card p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-dark-900 mb-1">
                          {exp.title}
                        </h3>
                        <div className="text-primary-600 font-medium mb-2">
                          {exp.company}
                        </div>
                      </div>
                      <div className="flex flex-col lg:items-end text-sm text-dark-500">
                        <div className="flex items-center mb-1">
                          <Calendar className="h-4 w-4 mr-1" />
                          {exp.period}
                        </div>
                        <div className="flex items-center mb-1">
                          <MapPin className="h-4 w-4 mr-1" />
                          {exp.location}
                        </div>
                        <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-dark-600 mb-4">{exp.description}</p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-dark-900 mb-2">Key Achievements:</h4>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start">
                            <span className="text-primary-600 mr-2">•</span>
                            <span className="text-dark-600">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-2">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="skill-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Gained */}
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
              Skills Developed
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Throughout my career, I've developed both technical and soft skills that make me an effective developer.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="card p-6"
            >
              <h3 className="text-xl font-semibold text-dark-900 mb-4">Technical Skills</h3>
              <ul className="space-y-2">
                {[
                  'Full-stack web development',
                  'Database design and optimization',
                  'Cloud architecture and deployment',
                  'API design and development',
                  'Testing and quality assurance',
                  'Performance optimization',
                ].map((skill, index) => (
                  <li key={index} className="flex items-center">
                    <Code className="h-4 w-4 text-primary-600 mr-2" />
                    <span className="text-dark-600">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="card p-6"
            >
              <h3 className="text-xl font-semibold text-dark-900 mb-4">Soft Skills</h3>
              <ul className="space-y-2">
                {[
                  'Team leadership and mentoring',
                  'Project management',
                  'Client communication',
                  'Problem-solving and debugging',
                  'Agile development methodologies',
                  'Code review and collaboration',
                ].map((skill, index) => (
                  <li key={index} className="flex items-center">
                    <Users className="h-4 w-4 text-primary-600 mr-2" />
                    <span className="text-dark-600">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding py-20 bg-dark-900 text-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              I'm always interested in new opportunities and exciting projects.
              Let's discuss how my experience can help bring your ideas to life.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Experience;