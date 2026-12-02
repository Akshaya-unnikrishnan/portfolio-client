
// import { motion } from 'framer-motion';
// import {
//   FiBriefcase,
//   FiMapPin,
//   FiArrowUpRight
// } from 'react-icons/fi';

// const experiences = [
//   {
//     number: '01',
//     role: 'MERN Stack Developer Intern',
//     company: 'Luminar Technolab',
//     location: 'Kochi, Kerala',
//     duration: 'July 2026 – Present',
//     type: 'Internship',
//     description:
//       'Developing practical skills in modern full-stack web development through hands-on training, project development, and real-world application workflows.',
//     responsibilities: [
//       'Building responsive user interfaces using React.',
//       'Working with JavaScript and modern frontend development practices.',
//       'Learning backend development with Node.js and Express.',
//       'Working with MongoDB, REST APIs, and full-stack application workflows.'
//     ],
//     technologies: [
//       'React.js',
//       'JavaScript',
//       'Node.js',
//       'Express.js',
//       'MongoDB',
//       'Tailwind CSS'
//     ]
//   },
//   {
//     number: '02',
//     role: 'Project Intern',
//     company: 'GP3 Cloud Innovations',
//     location: 'Edappally, Kerala',
//     duration: 'June 2025',
//     type: 'Internship',
//     description:
//       'Contributed to the development of a Student Attendance Tracker, gaining practical exposure to application development and implementation.',
//     responsibilities: [
//       'Contributed to developing a Student Attendance Tracker.',
//       'Participated in implementing application features.',
//       'Gained practical exposure to software development workflows.'
//     ],
//     technologies: [
//       'Application Development',
//       'Student Attendance Tracker'
//     ]
//   },
//   {
//     number: '03',
//     role: 'Data Science & AI Intern',
//     company: 'KELTRON',
//     location: 'Ernakulam, Kerala',
//     duration: 'July 2024',
//     type: 'Internship',
//     description:
//       'Explored data science and artificial intelligence concepts with a focus on Python-based data analysis and machine learning.',
//     responsibilities: [
//       'Explored Python-based data analysis and processing.',
//       'Studied supervised machine learning techniques.',
//       'Explored unsupervised machine learning approaches.'
//     ],
//     technologies: [
//       'Python',
//       'Data Analysis',
//       'Data Processing',
//       'Supervised Learning',
//       'Unsupervised Learning'
//     ]
//   },
//   {
//     number: '04',
//     role: 'Artificial Intelligence Intern',
//     company: 'PACE LAB',
//     location: 'Kochi, Kerala',
//     duration: 'May 2023',
//     type: 'Internship',
//     description:
//       'Explored foundational artificial intelligence concepts and their applications in computational problem-solving.',
//     responsibilities: [
//       'Explored fundamental artificial intelligence concepts.',
//       'Learned about AI applications in computational problem-solving.'
//     ],
//     technologies: [
//       'Artificial Intelligence',
//       'Computational Problem-Solving'
//     ]
//   }
// ];

// const cardVariants = {
//   hidden: { opacity: 0, x: 25 },
//   visible: {
//     opacity: 1,
//     x: 0,
//     transition: { duration: 0.65, ease: 'easeOut' }
//   }
// };

// function Experience() {
//   return (
//     <section
//       id="experience"
//       className="bg-[#101014] px-6 py-24 text-[#F4F0EA] sm:px-10 lg:px-16 lg:py-32"
//     >
//       <div className="mx-auto max-w-7xl">

//         {/* Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.6 }}
//           className="mb-16"
//         >
//           <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#B8A4E8]">
//             04 — Professional journey
//           </p>

//           <h2 className="font-['Manrope'] text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
//             Where I've <span className="text-[#B8A4E8]">grown.</span>
//           </h2>

//           <p className="mt-6 max-w-xl text-sm leading-7 text-[#99939F] sm:text-base">
//             My journey into technology through internships, practical
//             experience, collaboration, and continuous learning.
//           </p>
//         </motion.div>

//         {/* Experience timeline */}
//         <div className="relative">

//           <div className="absolute bottom-0 left-[15px] top-0 w-px bg-white/10 sm:left-[23px]" />

//           <div className="space-y-8">
//             {experiences.map((experience, index) => (
//               <motion.article
//                 key={experience.number}
//                 variants={cardVariants}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.15 }}
//                 transition={{ delay: index * 0.08 }}
//                 className="relative pl-12 sm:pl-16"
//               >
//                 {/* Timeline marker */}
//                 <div className="absolute left-[9px] top-8 flex h-[13px] w-[13px] items-center justify-center rounded-full border-2 border-[#B8A4E8] bg-[#101014] sm:left-[17px]">
//                   <span className="h-1 w-1 rounded-full bg-[#B8A4E8]" />
//                 </div>

//                 <div className="border border-white/10 bg-[#17161D] p-7 transition-colors duration-300 hover:border-[#B8A4E8]/40 sm:p-10">

//                   {/* Top row */}
//                   <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-start">
//                     <div>
//                       <div className="mb-4 flex flex-wrap items-center gap-3">
//                         <span className="border border-[#B8A4E8]/30 bg-[#B8A4E8]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B8A4E8]">
//                           {experience.type}
//                         </span>

//                         <span className="text-xs text-[#77717E]">
//                           {experience.duration}
//                         </span>
//                       </div>

//                       <h3 className="font-['Manrope'] text-2xl font-bold sm:text-3xl">
//                         {experience.role}
//                       </h3>

//                       <p className="mt-2 text-lg font-medium text-[#B8A4E8]">
//                         {experience.company}
//                       </p>

//                       <div className="mt-4 flex items-center gap-2 text-sm text-[#99939F]">
//                         <FiMapPin size={15} />
//                         {experience.location}
//                       </div>
//                     </div>

//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/10 text-[#B8A4E8]">
//                       <FiBriefcase size={21} />
//                     </div>
//                   </div>

//                   {/* Description */}
//                   <div className="mb-8 border-t border-white/10 pt-7">
//                     <p className="max-w-3xl text-sm leading-7 text-[#B5AFBB] sm:text-base">
//                       {experience.description}
//                     </p>
//                   </div>

//                   {/* Responsibilities */}
//                   <div className="mb-8">
//                     <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8A4E8]">
//                       Key contributions & learning
//                     </p>

//                     <div className="grid gap-4 md:grid-cols-2">
//                       {experience.responsibilities.map((item) => (
//                         <div key={item} className="flex gap-3">
//                           <FiArrowUpRight
//                             size={16}
//                             className="mt-1 shrink-0 text-[#B8A4E8]"
//                           />
//                           <p className="text-sm leading-6 text-[#99939F]">
//                             {item}
//                           </p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Technologies */}
//                   <div className="border-t border-white/10 pt-7">
//                     <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8A4E8]">
//                       Technologies & areas explored
//                     </p>

//                     <div className="flex flex-wrap gap-2">
//                       {experience.technologies.map((technology) => (
//                         <span
//                           key={technology}
//                           className="border border-white/10 px-3 py-2 text-xs text-[#D6D0DB]"
//                         >
//                           {technology}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                 </div>
//               </motion.article>
//             ))}
//           </div>
//         </div>

//         {/* Closing note */}
//         <motion.div
//           initial={{ opacity: 0, y: 15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="mt-14 flex items-center gap-3 border-t border-white/10 pt-7"
//         >
//           <span className="h-2 w-2 rounded-full bg-[#B8A4E8]" />
//           <p className="text-sm text-[#99939F]">
//             Four internship experiences. One continuous journey of growth.
//           </p>
//         </motion.div>

//       </div>
//     </section>
//   );
// }

// export default Experience;


import { motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiBriefcase,
  FiMapPin,
} from 'react-icons/fi';

const experiences = [
  {
    number: '01',
    period: 'JUL 2026 — PRESENT',
    role: 'MEARN Stack Developer Intern',
    company: 'Luminar Technolab',
    location: 'Kochi, Kerala',
    description:
      'Building practical full-stack development skills through hands-on training, project development, and modern application workflows.',
    contributions: [
      'Developing responsive interfaces using React',
      'Working with JavaScript and reusable components',
      'Learning backend development with Node.js and Express',
      'Exploring MongoDB and REST API integration',
    ],
    technologies: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    current: true,
  },
  {
    number: '02',
    period: 'JUN 2025',
    role: 'Project Intern',
    company: 'GP3 Cloud Innovations',
    location: 'Edappally, Kerala',
    description:
      'Contributed to the development of a Student Attendance Tracker and gained practical experience in application development.',
    contributions: [
      'Contributed to the Student Attendance Tracker',
      'Implemented application features',
      'Gained experience with development workflows',
    ],
    technologies: ['Application Development', 'Student Attendance Tracker'],
  },
  {
    number: '03',
    period: 'JUL 2024',
    role: 'Data Science & AI Intern',
    company: 'KELTRON',
    location: 'Ernakulam, Kerala',
    description:
      'Explored Python-based data analysis, data processing, and machine learning concepts through supervised and unsupervised learning.',
    contributions: [
      'Worked with Python-based data analysis',
      'Explored data processing techniques',
      'Studied supervised and unsupervised learning',
    ],
    technologies: ['Python', 'Data Analysis', 'Data Processing', 'Machine Learning'],
  },
  {
    number: '04',
    period: 'MAY 2023',
    role: 'Artificial Intelligence Intern',
    company: 'PACE LAB',
    location: 'Kochi, Kerala',
    description:
      'Explored foundational artificial intelligence concepts and their applications in computational problem-solving.',
    contributions: [
      'Explored artificial intelligence concepts',
      'Learned about practical AI applications',
      'Understood AI-based computational problem-solving',
    ],
    technologies: ['Artificial Intelligence', 'Problem Solving'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#101014] px-5 py-24 text-[#F4F0EA] sm:px-8 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-20 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end"
        >
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[4px] text-[#B8A4E8]">
              04 / Internships
            </p>

            <h2 className="font-['Manrope'] text-4xl font-semibold leading-tight tracking-[-2px] sm:text-5xl lg:text-6xl">
              Where I've
              <br />
              <span className="text-[#B8A4E8]">grown.</span>
            </h2>
          </div>

          <div className="md:justify-self-end md:max-w-md">
            <p className="text-base leading-8 text-[#99939F]">
              Every experience has added something new to my journey —
              from exploring AI and data science to building modern
              full-stack applications.
            </p>
            <p className="mt-5 text-sm tracking-wide text-[#F4F0EA]">
              2023 — 2026
              <span className="mx-3 text-[#B8A4E8]">/</span>
              Four internships
            </p>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute bottom-8 left-[23px] top-4 hidden w-px bg-[#34303B] sm:block" />

          <div className="space-y-0">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.number}
                variants={itemVariants}
                className="relative grid gap-6 border-b border-[#302D35] py-10 first:pt-0 last:border-b-0 sm:grid-cols-[70px_1fr] sm:gap-10 lg:grid-cols-[100px_1fr]"
              >
                {/* Number and timeline marker */}
                <div className="relative flex items-center gap-4 sm:block">
                  <span className="font-['Manrope'] text-2xl font-semibold tracking-tight text-[#655D70] sm:text-3xl">
                    {experience.number}
                  </span>

                  <span
                    className={`absolute left-[18px] top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 sm:block ${
                      experience.current
                        ? 'border-[#B8A4E8] bg-[#B8A4E8] shadow-[0_0_14px_#B8A4E888]'
                        : 'border-[#777080] bg-[#101014]'
                    }`}
                  />

                  {experience.current && (
                    <span className="rounded-full border border-[#B8A4E8]/30 bg-[#B8A4E8]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[2px] text-[#B8A4E8] sm:hidden">
                      Current
                    </span>
                  )}
                </div>

                {/* Experience details */}
                <div className="grid gap-7 lg:grid-cols-[1fr_0.85fr] lg:gap-12">
                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="text-[11px] font-semibold tracking-[2px] text-[#B8A4E8]">
                        {experience.period}
                      </span>

                      {experience.current && (
                        <span className="hidden rounded-full border border-[#B8A4E8]/30 bg-[#B8A4E8]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#B8A4E8] sm:inline-flex">
                          Currently here
                        </span>
                      )}
                    </div>

                    <h3 className="font-['Manrope'] text-2xl font-semibold leading-snug tracking-[-0.8px] sm:text-3xl">
                      {experience.role}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="text-base font-medium text-[#D4CEDB]">
                        {experience.company}
                      </span>

                      <span className="hidden h-1 w-1 rounded-full bg-[#777080] sm:block" />

                      <span className="flex items-center gap-2 text-sm text-[#88818E]">
                        <FiMapPin className="text-[#B8A4E8]" />
                        {experience.location}
                      </span>
                    </div>

                    <p className="mt-6 max-w-xl text-sm leading-7 text-[#99939F] sm:text-base">
                      {experience.description}
                    </p>
                  </div>

                  <div className="lg:pt-2">
                    <p className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[2.5px] text-[#777080]">
                      <FiBriefcase className="text-[#B8A4E8]" />
                      Key contributions
                    </p>

                    <ul className="space-y-3">
                      {experience.contributions.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm leading-6 text-[#B5AFBA]"
                        >
                          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8A4E8]" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#37323F] px-3 py-1.5 text-[11px] text-[#B8B1C0] transition-colors duration-300 hover:border-[#B8A4E8]/60 hover:text-[#D8C9F5]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Small index decoration */}
                <span className="pointer-events-none absolute bottom-10 right-0 hidden font-['Manrope'] text-6xl font-bold text-white/[0.025] lg:block">
                  0{index + 1}
                </span>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Closing line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col gap-4 border-t border-[#302D35] pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-lg text-sm leading-7 text-[#88818E]">
            From learning the foundations to developing applications —
            still learning, still building.
          </p>

          <a
            href="#education"
            className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[2px] text-[#B8A4E8] transition-colors hover:text-white"
          >
            Continue to education
            <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Experience;
