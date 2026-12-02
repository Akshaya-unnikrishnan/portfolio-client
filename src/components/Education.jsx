
import { motion } from 'framer-motion';
import {
  FiBookOpen,
  FiAward,
  FiCalendar,
  FiArrowUpRight
} from 'react-icons/fi';

const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'Universal Engineering College',
    university: 'APJ Abdul Kalam Technological University (KTU)',
    duration: '2022 – 2026',
    score: '9.6 / 10',
    type: 'Undergraduate'
  },
  {
    degree: 'Higher Secondary Education',
    field: 'Class XII',
    institution: 'Government Model Girls Higher Secondary School, Irinjalakuda',
    duration: '2021',
    score: '98.83%',
    type: 'Higher Secondary'
  },
  {
    degree: 'Secondary School Education',
    field: 'Class X',
    institution: 'Little Flower Convent Higher Secondary School',
    duration: '2019',
    score: '100%',
    type: 'SSLC'
  }
];

// const certifications = [
//   {
//     title: 'Full Stack with Python',
//     provider: 'GP3',
//     duration: '80 Hours',
//     date: 'August 2024 – June 2025',
//     description: 'Full-stack development training covering Python-based web development.'
//   }
//   // ,
//   // {
//   //   title: 'Technical Training',
//   //   provider: 'KELTRON',
//   //   duration: 'Training Programme',
//   //   date: 'July 2024',
//   //   description: 'Additional technical training and learning experience.'
//   // },
//   // {
//   //   title: 'Technical Training',
//   //   provider: 'PACE LAB',
//   //   duration: 'Training Programme',
//   //   date: 'May 2023',
//   //   description: 'An additional technical learning experience.'
//   // }
// ];

const certifications = [
  {
    title: 'Full Stack Development with Python',
    provider: 'GP3 Cloud Innovations',
    duration: '80 Hours',
    date: 'August 2024 – June 2025',
    description:
      'Completed full-stack development training focused on Python-based web development and application development.'
  },
  {
    title: 'Google AI Essentials',
    provider: 'Google · Coursera',
    duration: 'Professional Certificate',
    date: 'Completed',
    description:
      'Learned the fundamentals of artificial intelligence, practical AI applications, and effective ways to use generative AI tools.'
  },
  {
    title: 'Generative AI and Prompt Engineering',
    provider: 'IBM',
    duration: 'Professional Certificate',
    date: 'Completed',
    description:
      'Explored generative AI concepts, prompt engineering techniques, and practical approaches to interacting with AI models.'
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' }
  }
};

function Education() {
  return (
    <section
      id="education"
      className="bg-[#F4F0EA] px-6 py-24 text-[#17151B] sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#8068AF]">
            05 — Education & learning
          </p>

          <h2 className="font-['Manrope'] text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            My learning <span className="text-[#8068AF]">journey.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[#625D68] sm:text-base">
            The academic foundation and additional learning experiences
            that continue to shape my journey in technology.
          </p>
        </motion.div>

        {/* Education */}
        <div className="mb-20">
          <div className="mb-8 flex items-center gap-3">
            <FiBookOpen size={21} className="text-[#8068AF]" />
            <h3 className="font-['Manrope'] text-2xl font-bold">
              Education
            </h3>
          </div>

          <div className="grid gap-5">
            {education.map((item, index) => (
              <motion.article
                key={item.degree}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="grid gap-6 border border-[#17151B]/10 bg-white p-7 transition-all duration-300 hover:border-[#8068AF]/40 sm:p-9 md:grid-cols-[1fr_auto] md:items-center"
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8068AF]">
                      {item.type}
                    </span>

                    <span className="text-xs text-[#99939F]">
                      {item.duration}
                    </span>
                  </div>

                  <h4 className="font-['Manrope'] text-xl font-bold sm:text-2xl">
                    {item.degree}
                  </h4>

                  <p className="mt-1 text-sm font-medium text-[#8068AF]">
                    {item.field}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-[#625D68]">
                    {item.institution}
                  </p>

                  {item.university && (
                    <p className="mt-1 text-xs leading-6 text-[#99939F]">
                      {item.university}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 border-t border-[#17151B]/10 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#99939F]">
                      Academic score
                    </p>
                    <p className="mt-1 font-['Manrope'] text-2xl font-extrabold text-[#8068AF]">
                      {item.score}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <FiAward size={21} className="text-[#8068AF]" />
            <h3 className="font-['Manrope'] text-2xl font-bold">
              Certifications & training
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((item, index) => (
              <motion.article
                key={`${item.provider}-${item.date}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col border border-[#17151B]/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#8068AF]/40 hover:shadow-lg"
              >
                <div className="mb-7 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center border border-[#8068AF]/20 bg-[#8068AF]/10 text-[#8068AF]">
                    <FiAward size={20} />
                  </div>

                  <FiArrowUpRight
                    size={19}
                    className="text-[#99939F] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8068AF]"
                  />
                </div>

                <h4 className="font-['Manrope'] text-xl font-bold">
                  {item.title}
                </h4>

                <p className="mt-2 text-sm font-semibold text-[#8068AF]">
                  {item.provider}
                </p>

                <p className="mt-4 flex items-center gap-2 text-xs text-[#99939F]">
                  <FiCalendar size={14} />
                  {item.date}
                </p>

                <p className="mt-5 flex-1 text-sm leading-7 text-[#625D68]">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-[#17151B]/10 pt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8068AF]">
                    {item.duration}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Education;


