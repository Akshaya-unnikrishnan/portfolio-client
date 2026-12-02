
import { motion } from 'framer-motion';

import {
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiMapPin
} from 'react-icons/fi';

import { FaGraduationCap } from 'react-icons/fa';

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const stats = [
  {
    number: '9.6',
    suffix: '/10',
    label: 'Academic CGPA'
  },
  {
    number: '2026',
    suffix: '',
    label: 'Graduation Year'
  },
  {
    number: 'MERN',
    suffix: '',
    label: 'Development Focus'
  }
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F4F0EA] px-6 py-24 text-[#17151B] sm:px-10 sm:py-32 lg:px-[9%] lg:py-36"
    >

      {/* Decorative Background */}

      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#B8A4E8]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px]">

        {/* Section Heading */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <div className="mb-7 flex items-center gap-4">
            <span className="h-px w-10 bg-[#9278C4]" />

            <span className="text-[10px] font-bold tracking-[3px] text-[#8068AF]">
              01 / ABOUT ME
            </span>
          </div>

          <h2 className="font-['Manrope'] text-5xl font-extrabold leading-[1.08] tracking-[-3px] sm:text-6xl lg:text-7xl">
            A little about
            <br />
            who I am<span className="text-[#A58DCE]">.</span>
          </h2>
        </motion.div>

        {/* Main Content */}

        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">

          {/* Left Content */}

          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.16
                }
              }
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-7"
          >

            <motion.p
              variants={fadeUp}
              className="font-['Manrope'] text-2xl font-semibold leading-relaxed tracking-[-0.7px] sm:text-3xl"
            >
              I'm Akshaya, a Computer Science graduate who enjoys turning ideas into meaningful digital experiences.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="max-w-[620px] text-sm leading-8 text-[#625D68] sm:text-base"
            >
              My journey in technology has shaped my interest in frontend development, especially building responsive and intuitive interfaces using React and modern web technologies.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="max-w-[620px] text-sm leading-8 text-[#625D68] sm:text-base"
            >
              I enjoy exploring how design and functionality come together to create better user experiences. Through hands-on projects, I've worked with APIs, application state, reusable components and full-stack development concepts.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="max-w-[620px] text-sm leading-8 text-[#625D68] sm:text-base"
            >
              I'm continuously learning, experimenting with new technologies and improving the way I approach real-world development challenges.
            </motion.p>

            {/* Location */}

            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3 pt-3 text-xs font-semibold tracking-[1px] text-[#8068AF]"
            >
              <FiMapPin size={17} />
              KOCHI, KERALA, INDIA
            </motion.div>

            {/* CTA */}

            <motion.a
              variants={fadeUp}
              href="#projects"
              className="group inline-flex items-center gap-3 border-b border-[#17151B]/40 pb-2 pt-4 text-[10px] font-bold tracking-[1.5px] transition-all hover:border-[#8068AF] hover:text-[#8068AF]"
            >
              DISCOVER MY WORK

              <FiArrowUpRight className="text-base transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.a>

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col justify-center gap-5"
          >

            {/* Academic Card */}

            <div className="border border-[#17151B]/10 bg-white/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#17151B]/5 sm:p-9">

              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B8A4E8]/25 text-[#8068AF]">
                  <FaGraduationCap size={21} />
                </div>

                <span className="text-[9px] font-bold tracking-[2px] text-[#928C98]">
                  EDUCATION
                </span>
              </div>

              <p className="font-['Manrope'] text-lg font-bold">
                B.Tech Computer Science
              </p>

              <p className="mt-2 text-xs leading-6 text-[#77717D]">
                Universal Engineering College
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-[#17151B]/10 pt-5">
                <span className="text-xs text-[#77717D]">
                  2022 – 2026
                </span>

                <span className="text-xs font-bold text-[#8068AF]">
                  KTU
                </span>
              </div>

            </div>

            {/* Development Card */}

            <div className="border border-[#17151B]/10 bg-white/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#17151B]/5 sm:p-9">

              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B8A4E8]/25 text-[#8068AF]">
                  <FiCode size={21} />
                </div>

                <span className="text-[9px] font-bold tracking-[2px] text-[#928C98]">
                  CURRENTLY
                </span>
              </div>

              <p className="font-['Manrope'] text-lg font-bold">
                MERN Stack Development
              </p>

              <p className="mt-2 text-xs leading-6 text-[#77717D]">
                Building modern web applications and strengthening full-stack development skills.
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-[#17151B]/10 pt-5">
                <FiLayers className="text-[#8068AF]" />
                <span className="text-xs font-medium text-[#77717D]">
                  React · Node.js · Express · MongoDB
                </span>
              </div>

            </div>

          </motion.div>

        </div>

        {/* Statistics */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
          className="mt-24 grid grid-cols-1 border-t border-[#17151B]/15 sm:grid-cols-3"
        >

          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="border-b border-[#17151B]/15 py-8 sm:border-b-0 sm:border-r sm:px-8 first:sm:pl-0 last:sm:border-r-0"
            >
              <p className="font-['Manrope'] text-4xl font-extrabold tracking-[-2px] sm:text-5xl">
                {stat.number}
                <span className="text-[#A58DCE]">
                  {stat.suffix}
                </span>
              </p>

              <p className="mt-3 text-[10px] font-semibold tracking-[1.5px] text-[#77717D]">
                {stat.label.toUpperCase()}
              </p>
            </motion.div>
          ))}

        </motion.div>

      </div>

    </section>
  );
}

export default About;
