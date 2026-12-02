
// import { useEffect, useState } from 'react';
// import { TypeAnimation } from 'react-type-animation';
// import { motion } from 'framer-motion';

// import {
//   FiArrowDown,
//   FiArrowUpRight,
//   FiGithub,
//   FiLinkedin,
//   FiMail,
//   FiMapPin
// } from 'react-icons/fi';

// import { getProfile } from '../services/api';

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.15,
//       delayChildren: 0.2
//     }
//   }
// };

// const itemVariants = {
//   hidden: {
//     opacity: 0,
//     y: 25
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.7,
//       ease: [0.22, 1, 0.36, 1]
//     }
//   }
// };

// function Hero() {
//   const [profile, setProfile] = useState(null);
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const data = await getProfile();
//         setProfile(data);
//       } catch (err) {
//         console.error('Profile loading failed:', err);
//         setError(true);
//       }
//     };

//     fetchProfile();
//   }, []);

//   if (error) {
//     return (
//       <section className="flex min-h-screen items-center justify-center bg-[#101014] px-6 text-center text-[#F4F0EA]">
//         <div>
//           <p className="text-xl font-semibold">Unable to load portfolio.</p>
//           <p className="mt-3 text-sm text-[#99939F]">
//             Please check whether JSON Server is running on port 3000.
//           </p>
//         </div>
//       </section>
//     );
//   }

//   if (!profile) {
//     return (
//       <section className="flex min-h-screen items-center justify-center bg-[#101014]">
//         <div className="flex items-center gap-3 text-[#B8A4E8]">
//           <span className="h-2 w-2 animate-pulse rounded-full bg-[#B8A4E8]" />
//           Loading portfolio...
//         </div>
//       </section>
//     );
//   }

//   const nameParts = profile.name.trim().split(' ');
//   const firstName = profile.firstName || nameParts[0];
//   const surname = nameParts.slice(1).join(' ');

//   return (
//     <section
//       id="home"
//       className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#101014] pt-28 pb-28 lg:pt-32 lg:pb-24"
//     >

//       {/* Background Image */}

//       <motion.div
//         initial={{ opacity: 0, scale: 1.08 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 1.5, ease: 'easeOut' }}
//         className="absolute inset-0 -z-20 lg:left-[34%]"
//       >
//         <img
//           src={profile.profileImage}
//           alt={profile.name}
//           fetchPriority="high"
//           className="h-full w-full object-cover object-[65%_20%] lg:object-[center_23%]"
//         />
//       </motion.div>

//       {/* Cinematic Image Overlay */}

//       <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101014] via-[#101014]/90 to-[#101014]/25 lg:bg-gradient-to-r lg:from-[#101014] lg:via-[#101014]/95 lg:via-35% lg:to-transparent" />

//       <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101014] via-transparent to-[#101014]/40" />

//       {/* Decorative Glow */}

//       <div className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-[#B8A4E8]/[0.06] blur-[120px]" />

//       {/* Main Content */}

//       <div className="mx-auto w-full max-w-[1600px] px-7 sm:px-12 lg:px-[9%]">

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="max-w-[760px]"
//         >

//           {/* Eyebrow */}

//           <motion.div
//             variants={itemVariants}
//             className="mb-9 flex items-center gap-4"
//           >
//             <span className="h-px w-10 bg-[#B8A4E8]" />

//             {/* <span className="text-[10px] font-semibold tracking-[3px] text-[#B8A4E8] sm:text-xs">
//               PORTFOLIO / 2026
//             </span> */}
//           </motion.div>

//           {/* Greeting */}

//           <motion.p
//             variants={itemVariants}
//             className="mb-4 text-xs font-medium tracking-[5px] text-[#D0CAD8] sm:text-sm"
//           >
//             HELLO, I'M
//           </motion.p>

//           {/* Name */}

//           <motion.h1
//             variants={itemVariants}
//             className="font-['Manrope'] text-[clamp(3.4rem,8.5vw,7.5rem)] font-extrabold leading-[0.98] tracking-[-0.065em] text-[#F4F0EA]"
//           >
//             {firstName}
//             {surname && (
//               <>
//                 <br />
//                 <span>{surname}</span>
//               </>
//             )}
//             <span className="text-[#B8A4E8]">.</span>
//           </motion.h1>

//           {/* Designation */}
// {/* 
//           <motion.div
//             variants={itemVariants}
//             className="mt-8 flex items-center gap-4"
//           >
//             <span className="h-[2px] w-9 bg-[#B8A4E8]" />

//             <h2 className="text-lg font-medium tracking-[1px] text-[#B8A4E8] sm:text-xl">
//               {profile.role}
//             </h2>
//           </motion.div> */}

// {/* Animated Designation */}

// <motion.div
//   variants={itemVariants}
//   className="mt-8 flex min-h-[32px] items-center gap-4"
// >
//   <span className="h-[2px] w-9 shrink-0 bg-[#B8A4E8]" />

//   <h2 className="text-lg font-medium tracking-[1px] text-[#B8A4E8] sm:text-xl">
//     <TypeAnimation
//       sequence={[
//         'React Developer',
//         1800,
//         'MERN Stack Developer',
//         1800,
//         'Frontend Developer',
//         1800,
//         'UI Developer',
//         1800,
//         'Full Stack Developer',
//         1800
//       ]}
//       wrapper="span"
//       speed={50}
//       deletionSpeed={65}
//       repeat={Infinity}
//       cursor={true}
//     />
//   </h2>
// </motion.div>


//           {/* Introduction */}

//           <motion.p
//             variants={itemVariants}
//             className="mt-6 max-w-[440px] text-sm leading-8 text-[#C4BFCA] sm:text-base"
//           >
//             {profile.intro}
//           </motion.p>

//           {/* Availability */}

//           <motion.div
//             variants={itemVariants}
//             className="mt-6 flex items-center gap-3"
//           >
//             <span className="relative flex h-2 w-2">
//               <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A5C9A8] opacity-50" />
//               <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A5C9A8]" />
//             </span>

//             <span className="text-[11px] font-medium tracking-[1px] text-[#C4BFCA]">
//               {profile.availability}
//             </span>
//           </motion.div>

//           {/* Action Buttons */}

//           <motion.div
//             variants={itemVariants}
//             className="mt-9 flex flex-wrap items-center gap-5"
//           >

//             <a
//               href="#projects"
//               className="group flex items-center gap-4 bg-[#B8A4E8] px-6 py-4 text-[10px] font-bold tracking-[1.5px] text-[#101014] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D2C5F2] sm:px-7"
//             >
//               EXPLORE MY WORK

//               <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
//             </a>

//             <a
//   href="/Akshaya_Resume.pdf"
//   download="Akshaya_Unnikrishnan_Resume.pdf"
//   className="group border-b border-white/40 pb-2 text-[10px] font-semibold tracking-[1.5px] text-[#F4F0EA] transition-colors hover:border-[#B8A4E8] hover:text-[#B8A4E8]"
// >
//   DOWNLOAD RESUME
// </a>

//           </motion.div>

//           {/* Social Links */}

//           <motion.div
//             variants={itemVariants}
//             className="mt-11 flex items-center gap-3"
//           >

//             {[
//               {
//                 href: profile.github,
//                 label: 'GitHub',
//                 icon: FiGithub
//               },
//               {
//                 href: profile.linkedin,
//                 label: 'LinkedIn',
//                 icon: FiLinkedin
//               },
//               {
//                 href: profile.email ? `mailto:${profile.email}` : null,
//                 label: 'Email',
//                 icon: FiMail
//               }
//             ].filter(item => item.href).map((item) => {
//               const Icon = item.icon;

//               return (
//                 <a
//                   key={item.label}
//                   href={item.href}
//                   target={item.label === 'Email' ? undefined : '_blank'}
//                   rel={item.label === 'Email' ? undefined : 'noreferrer'}
//                   aria-label={item.label}
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#E4DFE9] transition-all duration-300 hover:-translate-y-1 hover:border-[#B8A4E8] hover:bg-[#B8A4E8] hover:text-[#101014]"
//                 >
//                   <Icon size={16} />
//                 </a>
//               );
//             })}

//           </motion.div>

//         </motion.div>

//       </div>

//       {/* Bottom Information */}

//       <div className="absolute bottom-7 left-0 right-0 mx-auto flex max-w-[1600px] items-center justify-between px-7 sm:px-12 lg:px-[7%]">

//         <a
//           href="#about"
//           className="group flex items-center gap-3 text-[9px] font-semibold tracking-[2px] text-[#C4BFCA] transition-colors hover:text-[#B8A4E8] sm:text-[10px]"
//         >
//           <span>SCROLL TO EXPLORE</span>

//           <FiArrowDown className="animate-bounce text-[#B8A4E8]" />
//         </a>

//         <div className="hidden items-center gap-2 text-[10px] tracking-[1px] text-[#C4BFCA] sm:flex">
//           <FiMapPin className="text-[#B8A4E8]" />
//           {profile.location}
//         </div>

//         <span className="text-[10px] tracking-[2px] text-[#99939F]">
//           01 / 06
//         </span>

//       </div>

//     </section>
//   );
// }

// export default Hero;

import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';

import {
  FiArrowDown,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin
} from 'react-icons/fi';

// Profile data directly inside Hero.jsx
const profile = {
  name: "Akshaya Unnikrishnan",
  firstName: "Akshaya",
  role: "React Developer",
  location: "Kochi, Kerala, India",
  email: "akshayaunnikrishnanau@gmail.com",
  github: "https://github.com/Akshaya-unnikrishnan",
  linkedin: "https://www.linkedin.com/in/akshaya-unnikrishnan/",
  intro: "I build thoughtful, responsive and engaging web experiences with React and modern frontend technologies.",
  availability: "Open to opportunities",
  profileImage: "/images/profile.png"
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

function Hero() {

  const nameParts = profile.name.trim().split(' ');
  const firstName = profile.firstName || nameParts[0];
  const surname = nameParts.slice(1).join(' ');

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#101014] pt-28 pb-28 lg:pt-32 lg:pb-24"
    >

      {/* Background Image */}

      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0 -z-20 lg:left-[34%]"
      >
        <img
          src={profile.profileImage}
          alt={profile.name}
          fetchPriority="high"
          className="h-full w-full object-cover object-[65%_20%] lg:object-[center_23%]"
        />
      </motion.div>

      {/* Cinematic Image Overlay */}

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101014] via-[#101014]/90 to-[#101014]/25 lg:bg-gradient-to-r lg:from-[#101014] lg:via-[#101014]/95 lg:via-35% lg:to-transparent" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101014] via-transparent to-[#101014]/40" />

      {/* Decorative Glow */}

      <div className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-[#B8A4E8]/[0.06] blur-[120px]" />

      {/* Main Content */}

      <div className="mx-auto w-full max-w-[1600px] px-7 sm:px-12 lg:px-[9%]">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[760px]"
        >

          {/* Eyebrow */}

          <motion.div
            variants={itemVariants}
            className="mb-9 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-[#B8A4E8]" />

            {/* <span className="text-[10px] font-semibold tracking-[3px] text-[#B8A4E8] sm:text-xs">
              PORTFOLIO / 2026
            </span> */}
          </motion.div>

          {/* Greeting */}

          <motion.p
            variants={itemVariants}
            className="mb-4 text-xs font-medium tracking-[5px] text-[#D0CAD8] sm:text-sm"
          >
            HELLO, I'M
          </motion.p>

          {/* Name */}

          <motion.h1
            variants={itemVariants}
            className="font-['Manrope'] text-[clamp(3.4rem,8.5vw,7.5rem)] font-extrabold leading-[0.98] tracking-[-0.065em] text-[#F4F0EA]"
          >
            {firstName}
            {surname && (
              <>
                <br />
                <span>{surname}</span>
              </>
            )}
            <span className="text-[#B8A4E8]">.</span>
          </motion.h1>

          {/* Designation */}

          {/*
          <motion.div
            variants={itemVariants}
            className="mt-8 flex items-center gap-4"
          >
            <span className="h-[2px] w-9 bg-[#B8A4E8]" />

            <h2 className="text-lg font-medium tracking-[1px] text-[#B8A4E8] sm:text-xl">
              {profile.role}
            </h2>
          </motion.div>
          */}

          {/* Animated Designation */}

          <motion.div
            variants={itemVariants}
            className="mt-8 flex min-h-[32px] items-center gap-4"
          >
            <span className="h-[2px] w-9 shrink-0 bg-[#B8A4E8]" />

            <h2 className="text-lg font-medium tracking-[1px] text-[#B8A4E8] sm:text-xl">
              <TypeAnimation
                sequence={[
                  'React Developer',
                  1800,
                  'MERN Stack Developer',
                  1800,
                  'Frontend Developer',
                  1800,
                  'UI Developer',
                  1800,
                  'Full Stack Developer',
                  1800
                ]}
                wrapper="span"
                speed={50}
                deletionSpeed={65}
                repeat={Infinity}
                cursor={true}
              />
            </h2>
          </motion.div>

          {/* Introduction */}

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-[440px] text-sm leading-8 text-[#C4BFCA] sm:text-base"
          >
            {profile.intro}
          </motion.p>

          {/* Availability */}

          <motion.div
            variants={itemVariants}
            className="mt-6 flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A5C9A8] opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A5C9A8]" />
            </span>

            <span className="text-[11px] font-medium tracking-[1px] text-[#C4BFCA]">
              {profile.availability}
            </span>
          </motion.div>

          {/* Action Buttons */}

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-5"
          >

            <a
              href="#projects"
              className="group flex items-center gap-4 bg-[#B8A4E8] px-6 py-4 text-[10px] font-bold tracking-[1.5px] text-[#101014] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D2C5F2] sm:px-7"
            >
              EXPLORE MY WORK

              <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            <a
              href="/Akshaya_Resume.pdf"
              download="Akshaya_Unnikrishnan_Resume.pdf"
              className="group border-b border-white/40 pb-2 text-[10px] font-semibold tracking-[1.5px] text-[#F4F0EA] transition-colors hover:border-[#B8A4E8] hover:text-[#B8A4E8]"
            >
              DOWNLOAD RESUME
            </a>

          </motion.div>

          {/* Social Links */}

          <motion.div
            variants={itemVariants}
            className="mt-11 flex items-center gap-3"
          >

            {[
              {
                href: profile.github,
                label: 'GitHub',
                icon: FiGithub
              },
              {
                href: profile.linkedin,
                label: 'LinkedIn',
                icon: FiLinkedin
              },
              {
                href: profile.email ? `mailto:${profile.email}` : null,
                label: 'Email',
                icon: FiMail
              }
            ].filter(item => item.href).map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Email' ? undefined : '_blank'}
                  rel={item.label === 'Email' ? undefined : 'noreferrer'}
                  aria-label={item.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#E4DFE9] transition-all duration-300 hover:-translate-y-1 hover:border-[#B8A4E8] hover:bg-[#B8A4E8] hover:text-[#101014]"
                >
                  <Icon size={16} />
                </a>
              );
            })}

          </motion.div>

        </motion.div>

      </div>

      {/* Bottom Information */}

      <div className="absolute bottom-7 left-0 right-0 mx-auto flex max-w-[1600px] items-center justify-between px-7 sm:px-12 lg:px-[7%]">

        <a
          href="#about"
          className="group flex items-center gap-3 text-[9px] font-semibold tracking-[2px] text-[#C4BFCA] transition-colors hover:text-[#B8A4E8] sm:text-[10px]"
        >
          <span>SCROLL TO EXPLORE</span>

          <FiArrowDown className="animate-bounce text-[#B8A4E8]" />
        </a>

        <div className="hidden items-center gap-2 text-[10px] tracking-[1px] text-[#C4BFCA] sm:flex">
          <FiMapPin className="text-[#B8A4E8]" />
          {profile.location}
        </div>

        <span className="text-[10px] tracking-[2px] text-[#99939F]">
          01 / 06
        </span>

      </div>

    </section>
  );
}

export default Hero;
