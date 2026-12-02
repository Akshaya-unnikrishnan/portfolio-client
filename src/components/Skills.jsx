
// import { motion } from 'framer-motion';
// import {
//   FiCode,
//   FiServer,
//   FiDatabase,
//   FiTool,
//   FiArrowUpRight,
//   FiUsers,
//   FiMessageCircle
// } from 'react-icons/fi';

// const skillGroups = [
//   {
//     number: '01',
//     title: 'Frontend Development',
//     description: 'Building responsive and interactive user interfaces.',
//     icon: FiCode,
//     skills: [
//       'HTML5',
//       'CSS3',
//       'JavaScript ES6+',
//       'React.js',
//       'Redux Toolkit',
//       'React Router',
//       'Bootstrap',
//       'Tailwind CSS'
//     ]
//   },
//   {
//     number: '02',
//     title: 'Backend Development',
//     description: 'Working with server-side technologies and APIs.',
//     icon: FiServer,
//     skills: [
//       'Node.js',
//       'Express.js',
//       'REST APIs',
//       'Django',
//       'JSON Server',
//       'CRUD Operations'
//     ]
//   },
//   {
//     number: '03',
//     title: 'Database',
//     description: 'Managing and working with application data.',
//     icon: FiDatabase,
//     skills: [
//       'MongoDB',
//       'MySQL',
//       'SQLite'
//     ]
//   },
//   {
//     number: '04',
//     title: 'Tools & Technologies',
//     description: 'Tools I use throughout my development workflow.',
//     icon: FiTool,
//     skills: [
//       'Git',
//       'GitHub',
//       'VS Code',
//       'Postman',
//       'Axios',
//       'Vercel',
//       'Render'
//     ]
//   }
// ];

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.12
//     }
//   }
// };

// const cardVariants = {
//   hidden: { opacity: 0, y: 25 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.55, ease: 'easeOut' }
//   }
// };

// function Skills() {
//   return (
//     <section
//       id="skills"
//       className="relative overflow-hidden bg-[#101014] px-6 py-24 text-[#F4F0EA] sm:px-10 lg:px-16 lg:py-32"
//     >
//       <div className="mx-auto max-w-7xl">

//         {/* Section heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.6 }}
//           className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end"
//         >
//           <div>
//             <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#B8A4E8]">
//               02 — What I work with
//             </p>

//             <h2 className="font-['Manrope'] text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
//               Skills & <span className="text-[#B8A4E8]">expertise.</span>
//             </h2>
//           </div>

//           <p className="max-w-md text-sm leading-7 text-[#99939F] sm:text-base">
//             A growing toolkit of technologies I use to build meaningful,
//             responsive and reliable web applications.
//           </p>
//         </motion.div>

//         {/* Skill groups */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.15 }}
//           className="grid grid-cols-1 gap-5 md:grid-cols-2"
//         >
//           {skillGroups.map((group) => {
//             const Icon = group.icon;

//             return (
//               <motion.article
//                 key={group.number}
//                 variants={cardVariants}
//                 className="group flex h-full flex-col border border-white/10 bg-[#17161D] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8A4E8]/50 sm:p-9"
//               >
//                 <div className="mb-9 flex items-start justify-between">
//                   <div className="flex h-12 w-12 items-center justify-center border border-[#B8A4E8]/25 bg-[#B8A4E8]/10 text-[#B8A4E8]">
//                     <Icon size={21} />
//                   </div>

//                   <span className="font-['Manrope'] text-sm text-[#77717E]">
//                     {group.number}
//                   </span>
//                 </div>

//                 <h3 className="mb-3 font-['Manrope'] text-xl font-bold sm:text-2xl">
//                   {group.title}
//                 </h3>

//                 <p className="mb-7 text-sm leading-6 text-[#99939F]">
//                   {group.description}
//                 </p>

//                 <div className="mt-auto flex flex-wrap gap-2">
//                   {group.skills.map((skill) => (
//                     <span
//                       key={skill}
//                       className="border border-white/10 px-3 py-2 text-xs font-medium text-[#D6D0DB] transition-colors duration-200 hover:border-[#B8A4E8]/50 hover:text-[#B8A4E8]"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>

//                 <div className="mt-8 flex justify-end">
//                   <FiArrowUpRight
//                     size={19}
//                     className="text-[#77717E] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#B8A4E8]"
//                   />
//                 </div>
//               </motion.article>
//             );
//           })}
//         </motion.div>


// {/* Soft skills */}
// <motion.div
//   initial={{ opacity: 0, y: 25 }}
//   whileInView={{ opacity: 1, y: 0 }}
//   viewport={{ once: true, amount: 0.2 }}
//   transition={{ duration: 0.6 }}
//   className="mt-16 border border-white/10 bg-[#17161D] p-7 sm:p-9"
// >
//   <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
//     <div>
//       <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#B8A4E8]">
//         Beyond the code
//       </p>

//       <h3 className="font-['Manrope'] text-2xl font-bold text-[#F4F0EA] sm:text-3xl">
//         Soft skills & <span className="text-[#B8A4E8]">strengths.</span>
//       </h3>
//     </div>

//     <div className="flex h-12 w-12 items-center justify-center border border-[#B8A4E8]/25 bg-[#B8A4E8]/10 text-[#B8A4E8]">
//       <FiUsers size={22} />
//     </div>
//   </div>

//   <p className="mb-8 max-w-2xl text-sm leading-7 text-[#99939F]">
//     The personal strengths and working habits I bring to projects,
//     collaboration and continuous growth.
//   </p>

//   <div className="flex flex-wrap gap-3">
//     {[
//       'Problem Solving',
//       'Communication',
//       'Teamwork',
//       'Adaptability',
//       'Time Management',
//       'Attention to Detail',
//       'Critical Thinking',
//       'Continuous Learning'
//     ].map((skill, index) => (
//       <motion.span
//         key={skill}
//         initial={{ opacity: 0, y: 10 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.35, delay: index * 0.06 }}
//         className="flex items-center gap-2 border border-white/10 px-4 py-3 text-sm text-[#D6D0DB] transition-all duration-300 hover:border-[#B8A4E8]/50 hover:bg-[#B8A4E8]/5 hover:text-[#B8A4E8]"
//       >
//         <FiMessageCircle size={14} className="text-[#B8A4E8]" />
//         {skill}
//       </motion.span>
//     ))}
//   </div>
// </motion.div>


//         {/* Bottom note */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between"
//         >
//           <p className="text-sm text-[#99939F]">
//             Always learning. Always building.
//           </p>

//           <p className="text-xs uppercase tracking-[0.2em] text-[#B8A4E8]">
//             Curiosity drives my code.
//           </p>
//         </motion.div>


//       </div>
//     </section>
//   );
// }

// export default Skills;


import { motion } from 'framer-motion';
import {
  FiCode,
  FiServer,
  FiDatabase,
  FiTool,
  FiArrowUpRight,
  FiZap
} from 'react-icons/fi';

// Skill descriptions shown when hovering over each skill
const skillDescriptions = {
  'HTML5': 'Building the structure and content of web pages.',
  'CSS3': 'Styling layouts, animations and responsive interfaces.',
  'JavaScript ES6+': 'Adding interactive behaviour and dynamic functionality.',
  'React.js': 'Building reusable components and interactive user interfaces.',
  'Redux Toolkit': 'Managing application-wide state efficiently.',
  'React Router': 'Handling navigation between pages in React applications.',
  'Bootstrap': 'Creating responsive layouts using a component-based CSS framework.',
  'Tailwind CSS': 'Designing interfaces using utility-first CSS classes.',

  'Node.js': 'Running JavaScript on the server side.',
  'Express.js': 'Building server-side applications and API endpoints.',
  'REST APIs': 'Connecting frontend applications with backend services.',
  'Django': 'Developing web applications using Python.',
  'JSON Server': 'Creating mock REST APIs for frontend development.',

  'MongoDB': 'Storing application data in a flexible NoSQL database.',
  'MySQL': 'Managing structured data using a relational database.',
  'SQLite': 'Working with lightweight relational databases.',

  'Git': 'Tracking code changes and managing versions.',
  'GitHub': 'Hosting repositories and collaborating on code.',
  'VS Code': 'Writing and managing code in a development environment.',
  'Postman': 'Testing API requests and responses.',
  'Axios': 'Making HTTP requests and communicating with APIs.',
  'Vercel': 'Deploying and hosting frontend applications.',
  'Render': 'Deploying web services and backend applications.'
};

// Skill tooltip component
const SkillChip = ({ skill }) => {
  return (
    <span
      tabIndex={0}
      className="group/skill relative inline-flex cursor-pointer rounded-lg border border-[#393541] bg-[#211F28] px-4 py-2.5 text-xs font-medium text-[#C6C0CB] transition-all duration-300 hover:border-[#B8A4E8]/60 hover:bg-[#B8A4E8]/10 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B8A4E8]"
    >
      {skill}

      <span className="pointer-events-none absolute bottom-full left-0 z-50 mb-3 w-56 translate-y-2 rounded-lg border border-[#494153] bg-[#24212C] p-3 text-left text-xs font-normal leading-5 text-[#D0CAD7] opacity-0 shadow-xl transition-all duration-200 group-hover/skill:translate-y-0 group-hover/skill:opacity-100 group-focus/skill:translate-y-0 group-focus/skill:opacity-100">
        <span className="mb-1 block font-semibold text-[#B8A4E8]">
          {skill}
        </span>
        {skillDescriptions[skill]}
      </span>
    </span>
  );
};

// Skill categories
const skillGroups = [
  {
    id: '01',
    title: 'Frontend Engineering',
    subtitle: '01 / Interface & Experience',
    description:
      'Creating responsive, accessible and interactive interfaces with a focus on clean design and smooth user experiences.',
    icon: FiCode,
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript ES6+',
      'React.js',
      'Redux Toolkit',
      'React Router',
      'Bootstrap',
      'Tailwind CSS'
    ]
  },
  {
    id: '02',
    title: 'Backend & APIs',
    subtitle: '02 / Application Logic',
    description:
      'Working with server-side technologies, API integration and application functionality.',
    icon: FiServer,
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Django',
      'JSON Server'
    ]
  },
  {
    id: '03',
    title: 'Databases',
    subtitle: '03 / Data Management',
    description:
      'Handling application data with relational and NoSQL database technologies.',
    icon: FiDatabase,
    skills: ['MongoDB', 'MySQL', 'SQLite']
  }
];

const tools = [
  'Git',
  'GitHub',
  'VS Code',
  'Postman',
  'Axios',
  'Vercel',
  'Render'
];

const strengths = [
  'Problem Solving',
  'Communication',
  'Teamwork',
  'Adaptability',
  'Time Management',
  'Attention to Detail',
  'Critical Thinking',
  'Continuous Learning'
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#101014] px-5 py-24 text-[#F4F0EA] sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#B8A4E8]">
              <span className="h-px w-8 bg-[#B8A4E8]" />
              What I work with
            </p>

            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Skills & <span className="text-[#B8A4E8]">expertise.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#99939F] sm:text-base">
            A growing toolkit of technologies I use to build meaningful,
            responsive and reliable web applications.
          </p>
        </motion.div>

        {/* Main Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >

          {/* Frontend Featured Card */}
          <motion.div
            variants={itemVariants}
            className="group relative overflow-visible rounded-2xl border border-[#34303D] bg-[#19171F] p-7 transition-all duration-500 hover:border-[#B8A4E8]/60 sm:p-9 lg:col-span-7"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#B8A4E8]/10 transition-transform duration-700 group-hover:scale-125" />

            <div className="relative z-10 flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B8A4E8]/20 bg-[#B8A4E8]/10 text-[#B8A4E8]">
                <FiCode size={23} />
              </div>

              <span className="text-xs tracking-[0.2em] text-[#77717F]">
                01 / 03
              </span>
            </div>

            <div className="relative z-10 mt-12">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B8A4E8]">
                {skillGroups[0].subtitle}
              </p>

              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Frontend Engineering
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-[#99939F]">
                {skillGroups[0].description}
              </p>

              <div className="mt-9 flex flex-wrap gap-2.5">
                {skillGroups[0].skills.map((skill) => (
                  <SkillChip key={skill} skill={skill} />
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-10 flex items-center justify-between border-t border-[#34303D] pt-5">
              <span className="text-xs text-[#77717F]">
                My primary area of focus
              </span>

              <FiArrowUpRight
                className="text-[#B8A4E8] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                size={20}
              />
            </div>
          </motion.div>

          {/* Backend and Database Cards */}
          <div className="grid grid-cols-1 gap-5 lg:col-span-5">

            {skillGroups.slice(1).map((group) => {
              const Icon = group.icon;

              return (
                <motion.div
                  key={group.id}
                  variants={itemVariants}
                  className="group relative overflow-visible rounded-2xl border border-[#34303D] bg-[#19171F] p-7 transition-all duration-500 hover:border-[#B8A4E8]/50"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#34303D] bg-[#211F28] text-[#B8A4E8] transition-colors duration-300 group-hover:border-[#B8A4E8]/30">
                      <Icon size={21} />
                    </div>

                    <span className="text-xs tracking-[0.2em] text-[#77717F]">
                      {group.id} / 03
                    </span>
                  </div>

                  <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B8A4E8]">
                    {group.subtitle}
                  </p>

                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {group.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#99939F]">
                    {group.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <SkillChip key={skill} skill={skill} />
                    ))}
                  </div>
                </motion.div>
              );
            })}

          </div>
        </motion.div>

        {/* Tools & Workflow */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-5 overflow-visible rounded-2xl border border-[#34303D] bg-[#19171F] p-7 sm:p-9"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#34303D] bg-[#211F28] text-[#B8A4E8]">
                <FiTool size={21} />
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B8A4E8]">
                  Development environment
                </p>

                <h3 className="mt-1 text-xl font-semibold">
                  Tools & workflow
                </h3>
              </div>
            </div>

            <span className="text-xs text-[#77717F]">
              04 / Everyday essentials
            </span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {tools.map((tool) => (
              <div key={tool} className="flex justify-center">
                <SkillChip skill={tool} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* How I Work */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B8A4E8]">
                Beyond the code
              </p>

              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                How I work.
              </h3>
            </div>

            <p className="max-w-sm text-sm leading-6 text-[#99939F]">
              The habits and strengths that shape how I approach every project.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {strengths.map((strength) => (
              <motion.div
                key={strength}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3 rounded-full border border-[#34303D] bg-[#19171F] px-5 py-3 transition-colors duration-300 hover:border-[#B8A4E8]/50"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8A4E8]" />

                <span className="text-sm text-[#C6C0CB]">
                  {strength}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Note */}
        <div className="mt-20 flex flex-col gap-3 border-t border-[#34303D] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-[#99939F]">
            <FiZap className="text-[#B8A4E8]" />
            Always learning. Always building.
          </div>

          <p className="text-xs tracking-wide text-[#77717F]">
            Curiosity drives my code.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Skills;
