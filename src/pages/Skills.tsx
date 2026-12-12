import { motion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, BookOpen, BrainCircuit, Cloud, Code, Database, Repeat, Share2, ShieldCheck, TestTube2, Zap } from 'lucide-react';
import { certification, techStack, yearOfExperience } from '../constant';
import { useGetProjectsQuery } from '../store/projectsApi';
import { CtaBanner, IconBadge, PageHero, SectionHeading, TechIcon, fadeUp, inView, stagger } from '../components/ui/section';

const skillCategories = [
  {
    icon: Code,
    title: 'Frontend Development',
    description: 'Responsive, maintainable interfaces and modern application architecture.',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Server-side rendering', 'State management'],
  },
  {
    icon: Database,
    title: 'Backend Development',
    description: 'Secure services, distributed systems, and well-documented APIs.',
    skills: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'OpenAPI / Swagger', 'Microservices'],
  },
  {
    icon: Database,
    title: 'Databases',
    description: 'Data modelling and persistence across relational and NoSQL systems.',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'DynamoDB', 'Redis'],
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Cloud-native delivery, infrastructure, and observable production systems.',
    skills: ['AWS Lambda', 'API Gateway', 'Amazon S3', 'EC2', 'CloudWatch', 'IAM', 'CloudFormation', 'Docker', 'Jenkins', 'CI/CD'],
  },
  {
    icon: BrainCircuit,
    title: 'Generative AI',
    description: 'Practical AI integrations that turn model capabilities into useful features.',
    skills: ['LLM API integration', 'AI product features', 'Prompt engineering', 'Conversational interfaces'],
  },
  {
    icon: ShieldCheck,
    title: 'Security & Architecture',
    description: 'Production-minded patterns for scalable and protected applications.',
    skills: ['OAuth2', 'JWT', 'Okta', 'RBAC', 'Distributed systems', 'Serverless architecture', 'Design patterns'],
  },
  {
    icon: TestTube2,
    title: 'Quality & Observability',
    description: 'Testing and diagnostics that keep systems dependable in production.',
    skills: ['Jest', 'Mocha', 'Chai', 'Unit testing', 'Integration testing', 'Structured logging', 'Root-cause analysis'],
  },
  {
    icon: Zap,
    title: 'Tools & Others',
    description: 'The everyday tools and practices behind collaborative delivery.',
    skills: ['Git', 'GitHub', 'Jira', 'Postman', 'Agile', 'Chrome extensions'],
  },
];

const certifications = [
  {
    title: 'AWS Certified Developer',
    issuer: 'Amazon Web Services',
    date: 'Credential verified',
    credential: 'RG1WN5MCVMEEQ7K9',
    href: certification.href,
  },
  {
    title: 'Backend with Node.js, Express & MongoDB',
    issuer: 'Coursera',
    date: 'Credential verified',
    credential: 'HTR2BBSRGNM7',
    href: 'https://www.coursera.org/account/accomplishments/certificate/HTR2B8SRGNM7',
  },
];


const learning = [
  { icon: BookOpen, title: 'Stay Current', description: 'Following industry trends and emerging technologies' },
  { icon: Repeat, title: 'Practice Daily', description: 'Coding challenges and personal projects' },
  { icon: Share2, title: 'Share Knowledge', description: 'Contributing to open source and mentoring others' },
];

const Skills = () => {
  const { data: projects } = useGetProjectsQuery();
  const stats = [
    { value: 'Full-stack', label: 'Product Engineering' },
    { value: yearOfExperience, label: 'Years Experience' },
    { value: projects ? `${projects.length}` : '–', label: 'Selected Projects' },
    { value: `${certifications.length}`, label: 'Certifications' },
  ];

  return (
  <div className="overflow-hidden">
    <PageHero
      eyebrow="My Expertise"
      title={
        <>
          Skills &amp; <span className="gradient-text">toolkit</span>
        </>
      }
      description="My toolkit spans product interfaces, backend systems, cloud delivery, and Generative AI integrations—everything needed to take an idea into production."
    >
      <div className="flex flex-wrap gap-3">
        {techStack.map((t) => (
          <TechIcon key={t.name} tech={t} size="sm" />
        ))}
      </div>
    </PageHero>

    {/* Stats strip */}
    <section className="section-padding">
      <div className="container-max">
        <motion.div
          {...inView}
          variants={fadeUp}
          className="grid grid-cols-2 gap-y-4 rounded-2xl bg-white/85 p-4 shadow-xl shadow-primary-900/5 ring-1 ring-slate-100 backdrop-blur sm:p-6 md:grid-cols-4 md:divide-x md:divide-slate-200 dark:bg-slate-900/80 dark:ring-slate-800 dark:md:divide-slate-700/60"
        >
          {stats.map((s) => (
            <div key={s.label} className="px-4 text-center">
              <div className="font-display text-2xl font-bold sm:text-3xl">
                <span className="gradient-text">{s.value}</span>
              </div>
              <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Categories */}
    <section className="section-padding py-20">
      <div className="container-max">
        <SectionHeading eyebrow="Capabilities" title="Technical Skills" description="Technologies I use to build reliable applications and AI-powered product experiences." />
        <motion.div {...inView} variants={stagger} className="grid gap-5 md:grid-cols-2">
          {skillCategories.map((c) => (
            <motion.div key={c.title} variants={fadeUp} className="card p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <IconBadge icon={c.icon} />
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{c.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{c.description}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {c.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Certifications */}
    <section className="section-padding py-12">
      <div className="container-max">
        <SectionHeading eyebrow="Verified" title="Certifications" description="Professional certifications that validate my expertise." />
        <motion.div {...inView} variants={stagger} className="grid gap-5 md:grid-cols-2">
          {certifications.map((cert) => (
            <motion.a
              key={cert.title}
              variants={fadeUp}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex items-start gap-5 p-6 sm:p-7"
            >
              <IconBadge icon={BadgeCheck} className="h-14 w-14" />
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{cert.title}</h3>
                <p className="font-medium text-primary-700 dark:text-primary-300">{cert.issuer}</p>
                <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">ID: {cert.credential}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-600" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Learning */}
    <section className="section-padding py-20">
      <div className="container-max">
        <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-primary-50/60 p-6 ring-1 ring-slate-100 sm:p-10 dark:from-slate-900 dark:to-slate-900/40 dark:ring-slate-800">
          <SectionHeading
            eyebrow="Mindset"
            title="Continuous Learning"
            description="“The beautiful thing about learning is that no one can take it away from you.” I stay curious and keep expanding my knowledge to build better solutions."
          />
          <motion.div {...inView} variants={stagger} className="grid gap-6 md:grid-cols-3">
            {learning.map((l) => (
              <motion.div key={l.title} variants={fadeUp} className="flex gap-4">
                <IconBadge icon={l.icon} />
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white">{l.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{l.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>

    <section className="section-padding pb-24">
      <div className="container-max">
        <CtaBanner title="Need these skills on your team?" description="Let’s talk about what you’re building." />
      </div>
    </section>
  </div>
);
};

export default Skills;
