
// import { useEffect, useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   FiArrowUpRight,
//   FiExternalLink,
//   FiPlay,
//   FiX,
//   FiChevronLeft,
//   FiChevronRight,
//   FiCode,
//   FiActivity,
//   FiLayers,
//   FiClock,
//   FiUsers,
//   FiCheckCircle,
// } from 'react-icons/fi';

// // const projectVideos = [
// //   {
// //     id: 1,
// //     title: 'CivicLens',
// //     category: 'Full Stack Application',
// //     description:
// //       'A public issue reporting and resolution platform connecting citizens with local authorities.',
// //     video: '/videos/civiclens.mp4',
// //     technologies: ['React', 'Redux Toolkit', 'Axios', 'JSON Server'],
// //     type: 'Application',
// //   },
// //   {
// //     id: 2,
// //     title: 'SkillSwap',
// //     category: 'Full Stack Application',
// //     description:
// //       'A skill exchange platform where people connect, share knowledge and learn from each other.',
// //     video: '/videos/skillswap.mp4',
// //     technologies: ['React', 'JavaScript', 'Bootstrap', 'JSON Server'],
// //     live: 'https://skillswap-react-project.vercel.app/',
// //     type: 'Application',
// //   },
// //   {
// //     id: 3,
// //     title: 'GreenNest',
// //     category: 'Website Design',
// //     description: 'A fresh and modern web experience.',
// //     video: '/videos/greennest.mp4',
// //     technologies: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
// //     type: 'Design',
// //   },
// //   {
// //     id: 4,
// //     title: 'Veloura',
// //     category: 'Website Design',
// //     description: 'An elegant and minimal digital shopping experience.',
// //     video: '/videos/veloura.mp4',
// //     technologies: ['HTML', 'CSS', 'JavaScript'],
// //     type: 'Design',
// //   },
// //   {
// //     id: 5,
// //     title: 'Swiggy Clone',
// //     category: 'Frontend Development',
// //     description: 'A food ordering interface inspired by modern delivery platforms.',
// //     video: '/videos/swiggy-clone.mp4',
// //     technologies: ['HTML','BOOTSTRAP', 'JavaScript', 'CSS'],
// //     type: 'Design',
// //   },
// //   {
// //     id: 6,
// //     title: 'Nexus Arena',
// //     category: 'Website Design',
// //     description: 'A bold and immersive digital experience.',
// //     video: '/videos/nexus-arena.mp4',
// //     technologies: ['HTML', 'CSS','Bootstrap', 'JavaScript'],
// //     type: 'Design',
// //   },
// //   {
// //     id: 7,
// //     title: 'Cosmic Odyssey',
// //     category: 'Website Design',
// //     description: 'An experimental website with a cosmic visual direction.',
// //     video: '/videos/cosmic-odyssey.mp4',
// //     technologies: ['HTML', 'CSS','Parallax', 'JavaScript'],
// //     type: 'Design',
// //   },
// // ];
// const projectVideos = [
//   {
//     id: 1,
//     title: 'CivicLens',
//     category: 'Full Stack Application',
//     description:
//       'A public issue reporting and resolution platform connecting citizens with local authorities.',
//     video: '/videos/civiclens.mp4',
//     technologies: ['React', 'Redux Toolkit', 'Axios', 'JSON Server'],
//     live: 'https://civic-olive-eight.vercel.app/',
//     type: 'Application',
//   },
//   {
//     id: 2,
//     title: 'SkillSwap',
//     category: 'Full Stack Application',
//     description:
//       'A skill exchange platform where people connect, share knowledge and learn from each other.',
//     video: '/videos/skillswap.mp4',
//     technologies: ['React', 'JavaScript', 'Bootstrap', 'JSON Server'],
//     live: 'https://skillswap-react-project.vercel.app/',
//     type: 'Application',
//   },
//   {
//     id: 3,
//     title: 'GreenNest',
//     category: 'Website Design',
//     description: 'A fresh and modern web experience.',
//     video: '/videos/greennest.mp4',
//     technologies: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
//     live: 'https://akshaya-unnikrishnan.github.io/GreenNest/',
//     type: 'Design',
//   },
//   {
//     id: 4,
//     title: 'Veloura',
//     category: 'Website Design',
//     description: 'An elegant and minimal digital shopping experience.',
//     video: '/videos/veloura.mp4',
//     technologies: ['HTML', 'CSS', 'JavaScript'],
//     live: 'https://akshaya-unnikrishnan.github.io/Veloura/',
//     type: 'Design',
//   },
//   {
//     id: 5,
//     title: 'Swiggy Clone',
//     category: 'Frontend Development',
//     description: 'A food ordering interface inspired by modern delivery platforms.',
//     video: '/videos/swiggy-clone.mp4',
//     technologies: ['HTML', 'Bootstrap', 'JavaScript', 'CSS'],
//     live: 'https://akshaya-unnikrishnan.github.io/Swiggy-clone/',
//     type: 'Design',
//   },
//   {
//     id: 6,
//     title: 'Nexus Arena',
//     category: 'Website Design',
//     description: 'A bold and immersive digital experience.',
//     video: '/videos/nexus-arena.mp4',
//     technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
//     live: 'https://akshaya-unnikrishnan.github.io/Nexus-Arena/',
//     type: 'Design',
//   },
//   {
//     id: 7,
//     title: 'Cosmic Odyssey',
//     category: 'Website Design',
//     description: 'An experimental website with a cosmic visual direction.',
//     video: '/videos/cosmic-odyssey.mp4',
//     technologies: ['HTML', 'CSS', 'Parallax', 'JavaScript'],
//     live: 'https://akshaya-unnikrishnan.github.io/Cosmic_Odyssey_parallax/',
//     type: 'Design',
//   },
// ];

// const featuredFeatures = [
//   {
//     icon: FiActivity,
//     title: 'Ticket Management',
//     description: 'Centralized issue tracking and ticket workflows.',
//   },
//   {
//     icon: FiClock,
//     title: 'SLA Monitoring',
//     description: 'Track response deadlines and resolution targets.',
//   },
//   {
//     icon: FiUsers,
//     title: 'Team Collaboration',
//     description: 'Organize teams, assignments and responsibilities.',
//   },
//   {
//     icon: FiCheckCircle,
//     title: 'Resolution Tracking',
//     description: 'Monitor progress from creation to closure.',
//   },
// ];

// function VideoModal({ videos, activeIndex, onClose, onNavigate }) {
//   const currentVideo = videos[activeIndex];

//   useEffect(() => {
//     const handleKeyDown = (event) => {
//       if (event.key === 'Escape') onClose();
//       if (event.key === 'ArrowRight') onNavigate(1);
//       if (event.key === 'ArrowLeft') onNavigate(-1);
//     };

//     window.addEventListener('keydown', handleKeyDown);
//     document.body.style.overflow = 'hidden';

//     return () => {
//       window.removeEventListener('keydown', handleKeyDown);
//       document.body.style.overflow = '';
//     };
//   }, [onClose, onNavigate]);

//   if (!currentVideo) return null;

//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         onClick={onClose}
//       >
//         <motion.div
//           className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#17151D] md:flex-row"
//           initial={{ opacity: 0, scale: 0.94, y: 20 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.94, y: 20 }}
//           onClick={(event) => event.stopPropagation()}
//         >
//           {/* Video */}
//           <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black md:min-h-[620px]">
//             <video
//               key={currentVideo.id}
//               src={currentVideo.video}
//               controls
//               autoPlay
//               playsInline
//               className="max-h-[65vh] w-full object-contain md:max-h-[82vh]"
//             />

//             <button
//               onClick={onClose}
//               className="absolute right-3 top-3 z-10 rounded-full border border-white/20 bg-black/60 p-2 text-white transition hover:bg-[#B8A4E8] hover:text-black"
//               aria-label="Close video"
//             >
//               <FiX size={20} />
//             </button>

//             <button
//               onClick={() => onNavigate(-1)}
//               className="absolute left-3 top-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-[#B8A4E8] hover:text-black"
//               aria-label="Previous video"
//             >
//               <FiChevronLeft size={23} />
//             </button>

//             <button
//               onClick={() => onNavigate(1)}
//               className="absolute right-3 top-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-[#B8A4E8] hover:text-black"
//               aria-label="Next video"
//             >
//               <FiChevronRight size={23} />
//             </button>
//           </div>

//           {/* Details */}
//           <div className="flex w-full flex-col justify-center p-6 md:w-[310px] md:p-7">
//             <span className="mb-3 text-xs uppercase tracking-[3px] text-[#B8A4E8]">
//               {currentVideo.category}
//             </span>

//             <h3 className="font-['Manrope'] text-3xl font-bold text-[#F4F0EA]">
//               {currentVideo.title}
//             </h3>

//             <p className="mt-4 text-sm leading-7 text-[#99939F]">
//               {currentVideo.description}
//             </p>

//             <div className="mt-7">
//               <p className="mb-3 text-xs uppercase tracking-[2px] text-[#99939F]">
//                 Technologies
//               </p>

//               <div className="flex flex-wrap gap-2">
//                 {currentVideo.technologies.map((tech) => (
//                   <span
//                     key={tech}
//                     className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#D6D0DB]"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {currentVideo.live && (
//               <a
//                 href={currentVideo.live}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#B8A4E8] transition hover:text-white"
//               >
//                 Visit Live Project <FiExternalLink />
//               </a>
//             )}

//             <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-6 md:mt-12">
//               <span className="text-xs text-[#77717F]">
//                 {String(activeIndex + 1).padStart(2, '0')} /{' '}
//                 {String(videos.length).padStart(2, '0')}
//               </span>

//               <span className="text-xs text-[#99939F]">
//                 Use ← → to navigate
//               </span>
//             </div>
//           </div>
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// function VideoCard({ project, index, onClick }) {
//   return (
//     <motion.button
//       type="button"
//       onClick={onClick}
//       initial={{ opacity: 0, y: 25 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
//       whileHover={{ y: -7 }}
//       className="group min-w-0 text-left"
//     >
//       <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-[#1B1A22]">
//         <video
//           src={project.video}
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="metadata"
//           className="h-full w-full object-contain transition duration-700 group-hover:scale-[1.03]"
//         />

//         <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />

//         <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
//           {project.type}
//         </div>

//         <div className="absolute inset-0 flex items-center justify-center">
//           <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-[#B8A4E8] group-hover:text-black">
//             <FiPlay size={19} fill="currentColor" />
//           </span>
//         </div>

//         <div className="absolute bottom-0 left-0 right-0 p-4">
//           <p className="mb-1 text-[10px] uppercase tracking-[2px] text-[#C6B5E9]">
//             {project.category}
//           </p>
//           <h3 className="font-['Manrope'] text-xl font-bold text-white">
//             {project.title}
//           </h3>
//           <p className="mt-1 line-clamp-2 text-xs leading-5 text-white/65">
//             {project.description}
//           </p>
//         </div>
//       </div>

//       <div className="mt-3 flex items-center justify-between gap-2">
//         <div className="flex flex-wrap gap-1.5">
//           {/* {project.technologies.slice(0, 2).map((tech) => ( */}
//           {project.technologies.map((tech) => (
//             <span
//               key={tech}
//               className="text-[10px] text-[#99939F]"
//             >
//               {tech}
//             </span>
//           ))}
//         </div>

//         <FiArrowUpRight className="shrink-0 text-[#B8A4E8] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
//       </div>
//     </motion.button>
//   );
// }

// function Projects() {
//   const [activeIndex, setActiveIndex] = useState(null);

//   const openVideo = (index) => setActiveIndex(index);
//   const closeVideo = () => setActiveIndex(null);

//   const navigateVideo = (direction) => {
//     setActiveIndex((current) => {
//       if (current === null) return null;
//       return (current + direction + projectVideos.length) % projectVideos.length;
//     });
//   };

//   const applicationProjects = projectVideos.filter(
//     (project) => project.type === 'Application'
//   );

//   const designProjects = projectVideos.filter(
//     (project) => project.type === 'Design'
//   );

//   return (
//     <section id="projects" className="overflow-hidden bg-[#101014] px-5 py-24 sm:px-8 lg:px-16">
//       <div className="mx-auto max-w-7xl">

//         {/* Section heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-16"
//         >
//           <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#B8A4E8]">
//             Selected Work
//           </p>

//           <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
//             <h2 className="max-w-2xl font-['Manrope'] text-4xl font-bold leading-tight text-[#F4F0EA] sm:text-5xl lg:text-6xl">
//               Things I've
//               <br />
//               <span className="text-[#B8A4E8]">been building.</span>
//             </h2>

//             <p className="max-w-sm text-sm leading-7 text-[#99939F]">
//               A collection of applications, experiments and digital experiences
//               I've worked on along the way.
//             </p>
//           </div>
//         </motion.div>

//         {/* OpsPulse featured project */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="relative mb-24 overflow-hidden rounded-3xl border border-white/10 bg-[#1B1A22] p-6 sm:p-9 lg:p-12"
//         >
//           <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#B8A4E8]/[0.06] blur-3xl" />

//           <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
//             <div>
//               <div className="mb-6 flex flex-wrap items-center gap-3">
//                 <span className="rounded-full bg-[#B8A4E8]/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#C8B6EA]">
//                   Featured Project · 01
//                 </span>
//                 <span className="rounded-full border border-amber-300/20 px-3 py-1.5 text-[10px] uppercase tracking-wider text-amber-200">
//                   In Development
//                 </span>
//               </div>

//               <h3 className="font-['Manrope'] text-4xl font-bold text-[#F4F0EA] sm:text-5xl">
//                 OpsPulse<span className="text-[#B8A4E8]">.</span>
//               </h3>

//               <p className="mt-5 max-w-lg text-sm leading-8 text-[#B0AAB6]">
//                 A centralized IT service management platform designed to
//                 streamline support operations, manage service requests and
//                 improve team accountability.
//               </p>

//               <div className="mt-8 grid gap-5 sm:grid-cols-2">
//                 {featuredFeatures.map((feature) => {
//                   const Icon = feature.icon;

//                   return (
//                     <div key={feature.title} className="flex gap-3">
//                       <span className="mt-1 text-[#B8A4E8]">
//                         <Icon size={18} />
//                       </span>
//                       <div>
//                         <h4 className="text-sm font-semibold text-[#F4F0EA]">
//                           {feature.title}
//                         </h4>
//                         <p className="mt-1 text-xs leading-5 text-[#99939F]">
//                           {feature.description}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>

//               <div className="mt-9 flex flex-wrap gap-2">
//                 {['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API'].map(
//                   (tech) => (
//                     <span
//                       key={tech}
//                       className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-[#C7C1CD]"
//                     >
//                       {tech}
//                     </span>
//                   )
//                 )}
//               </div>
//             </div>

//             {/* Concept preview, not a live dashboard */}
//             <div className="relative rounded-2xl border border-white/10 bg-[#111116] p-4 sm:p-6">
//               <div className="mb-6 flex items-center justify-between">
//                 <div>
//                   <p className="text-xs font-semibold text-[#F4F0EA]">
//                     OpsPulse Workspace
//                   </p>
//                   <p className="mt-1 text-[10px] text-[#77717F]">
//                     Dashboard concept
//                   </p>
//                 </div>
//                 <span className="rounded-md bg-[#B8A4E8]/10 px-2 py-1 text-[9px] text-[#B8A4E8]">
//                   PREVIEW
//                 </span>
//               </div>

//               <div className="grid grid-cols-3 gap-3">
//                 {['Open tickets', 'In progress', 'Resolved'].map((item) => (
//                   <div key={item} className="rounded-xl bg-[#1B1A22] p-3">
//                     <div className="mb-3 h-5 w-5 rounded-md bg-[#B8A4E8]/15" />
//                     <div className="h-2 w-12 rounded bg-white/15" />
//                     <p className="mt-2 text-[9px] text-[#99939F]">{item}</p>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-4 rounded-xl bg-[#1B1A22] p-4">
//                 <div className="mb-5 flex items-center justify-between">
//                   <span className="text-xs text-[#E8E3ED]">
//                     Ticket activity
//                   </span>
//                   <FiActivity className="text-[#B8A4E8]" />
//                 </div>

//                 <div className="flex h-28 items-end gap-3">
//                   {[42, 65, 48, 80, 57, 92, 68, 75, 55, 85, 62, 95].map(
//                     (height, index) => (
//                       <div
//                         key={index}
//                         className="flex-1 rounded-t-sm bg-[#B8A4E8]/60"
//                         style={{ height: `${height}%` }}
//                       />
//                     )
//                   )}
//                 </div>
//                 <div className="mt-3 flex justify-between text-[9px] text-[#77717F]">
//                   <span>Concept visualization</span>
//                   <span>Sample layout</span>
//                 </div>
//               </div>

//               <p className="mt-4 text-center text-[10px] text-[#77717F]">
//                 Concept preview · Application in development
//               </p>
//             </div>
//           </div>
//         </motion.div>

//         {/* Application videos */}
//         <div className="mb-24">
//           <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
//             <div>
//               <p className="mb-3 text-xs uppercase tracking-[3px] text-[#B8A4E8]">
//                 02 — Development
//               </p>
//               <h3 className="font-['Manrope'] text-3xl font-bold text-[#F4F0EA] sm:text-4xl">
//                 Built with purpose.
//               </h3>
//             </div>
//             <span className="text-xs text-[#77717F]">
//               Tap a video to explore
//             </span>
//           </div>

//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
//             {applicationProjects.map((project) => {
//               const index = projectVideos.findIndex(
//                 (item) => item.id === project.id
//               );

//               return (
//                 <VideoCard
//                   key={project.id}
//                   project={project}
//                   index={index}
//                   onClick={() => openVideo(index)}
//                 />
//               );
//             })}
//           </div>
//         </div>

//         {/* Design projects */}
//         <div>
//           <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
//             <div>
//               <p className="mb-3 text-xs uppercase tracking-[3px] text-[#B8A4E8]">
//                 03 — Creative Work
//               </p>
//               <h3 className="font-['Manrope'] text-3xl font-bold text-[#F4F0EA] sm:text-4xl">
//                 Designed to explore.
//               </h3>
//             </div>
//             <span className="text-xs text-[#77717F]">
//               A few creative experiments
//             </span>
//           </div>

//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
//             {designProjects.map((project) => {
//               const index = projectVideos.findIndex(
//                 (item) => item.id === project.id
//               );

//               return (
//                 <VideoCard
//                   key={project.id}
//                   project={project}
//                   index={index}
//                   onClick={() => openVideo(index)}
//                 />
//               );
//             })}
//           </div>
//         </div>

//         {/* Bottom note */}
//         <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
//           <p className="text-sm text-[#99939F]">
//             Always learning. Always building.
//           </p>
//           <a
//             href="#contact"
//             className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8A4E8] transition hover:text-white"
//           >
//             Have a project in mind? <FiArrowUpRight />
//           </a>
//         </div>
//       </div>

//       {/* Shorts video viewer */}
//       {activeIndex !== null && (
//         <VideoModal
//           videos={projectVideos}
//           activeIndex={activeIndex}
//           onClose={closeVideo}
//           onNavigate={navigateVideo}
//         />
//       )}
//     </section>
//   );
// }

// export default Projects;



// import { useCallback, useEffect, useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   FiArrowUpRight,
//   FiExternalLink,
//   FiPlay,
//   FiX,
//   FiChevronLeft,
//   FiChevronRight,
//   FiActivity,
//   FiClock,
//   FiUsers,
//   FiCheckCircle,
//   FiMapPin,
// } from 'react-icons/fi';

// // ==========================================
// // PROJECT DATA
// // ==========================================

// const projectVideos = [
//   {
//     id: 1,
//     title: 'CivicLens',
//     category: 'Full Stack Application',
//     description:
//       'A public issue reporting and resolution platform connecting citizens with local authorities. Users can report civic issues, track progress and stay informed about resolutions.',
//     video: '/videos/civiclens.mp4',
//     technologies: ['React', 'Redux Toolkit', 'Axios', 'JSON Server', 'Cloudinary'],
//     live: 'https://civic-olive-eight.vercel.app/',
//     type: 'Application',
//   },
//   {
//     id: 2,
//     title: 'SkillSwap',
//     category: 'Full Stack Application',
//     description:
//       'A skill exchange platform where people connect, share knowledge and learn from each other through skill-based profiles and exchange requests.',
//     video: '/videos/skillswap.mp4',
//     technologies: ['React', 'JavaScript', 'Bootstrap', 'JSON Server'],
//     live: 'https://skillswap-react-project.vercel.app/',
//     type: 'Application',
//   },
//   {
//     id: 3,
//     title: 'GreenNest',
//     category: 'Website Design',
//     description: 'A fresh and modern web experience with a clean visual direction.',
//     video: '/videos/greennest.mp4',
//     technologies: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
//     live: 'https://akshaya-unnikrishnan.github.io/GreenNest/',
//     type: 'Design',
//   },
//   {
//     id: 4,
//     title: 'Veloura',
//     category: 'Website Design',
//     description: 'An elegant and minimal digital shopping experience.',
//     video: '/videos/veloura.mp4',
//     technologies: ['HTML', 'CSS', 'JavaScript'],
//     live: 'https://akshaya-unnikrishnan.github.io/Veloura/',
//     type: 'Design',
//   },
//   {
//     id: 5,
//     title: 'Swiggy Clone',
//     category: 'Frontend Development',
//     description: 'A food ordering interface inspired by modern delivery platforms.',
//     video: '/videos/swiggy-clone.mp4',
//     technologies: ['HTML', 'Bootstrap', 'JavaScript', 'CSS'],
//     live: 'https://akshaya-unnikrishnan.github.io/Swiggy-clone/',
//     type: 'Design',
//   },
//   {
//     id: 6,
//     title: 'Nexus Arena',
//     category: 'Website Design',
//     description: 'A bold and immersive digital experience.',
//     video: '/videos/nexus-arena.mp4',
//     technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
//     live: 'https://akshaya-unnikrishnan.github.io/Nexus-Arena/',
//     type: 'Design',
//   },
//   {
//     id: 7,
//     title: 'Cosmic Odyssey',
//     category: 'Website Design',
//     description: 'An experimental website with a cosmic visual direction and parallax effects.',
//     video: '/videos/cosmic-odyssey.mp4',
//     technologies: ['HTML', 'CSS', 'Parallax', 'JavaScript'],
//     live: 'https://akshaya-unnikrishnan.github.io/Cosmic_Odyssey_parallax/',
//     type: 'Design',
//   },
// ];

// const featuredFeatures = [
//   {
//     icon: FiActivity,
//     title: 'Ticket Management',
//     description: 'Centralized issue tracking and ticket workflows.',
//   },
//   {
//     icon: FiClock,
//     title: 'SLA Monitoring',
//     description: 'Track response deadlines and resolution targets.',
//   },
//   {
//     icon: FiUsers,
//     title: 'Team Collaboration',
//     description: 'Organize teams, assignments and responsibilities.',
//   },
//   {
//     icon: FiCheckCircle,
//     title: 'Resolution Tracking',
//     description: 'Monitor progress from creation to closure.',
//   },
// ];

// // ==========================================
// // VIDEO MODAL
// // ==========================================

// function VideoModal({ videos, activeIndex, onClose, onNavigate }) {
//   const currentVideo = videos[activeIndex];

//   useEffect(() => {
//     const handleKeyDown = (event) => {
//       if (event.key === 'Escape') onClose();
//       if (event.key === 'ArrowRight') onNavigate(1);
//       if (event.key === 'ArrowLeft') onNavigate(-1);
//     };

//     window.addEventListener('keydown', handleKeyDown);
//     document.body.style.overflow = 'hidden';

//     return () => {
//       window.removeEventListener('keydown', handleKeyDown);
//       document.body.style.overflow = '';
//     };
//   }, [onClose, onNavigate]);

//   if (!currentVideo) return null;

//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         onClick={onClose}
//       >
//         <motion.div
//           className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#17151D] md:flex-row"
//           initial={{ opacity: 0, scale: 0.94, y: 20 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.94, y: 20 }}
//           onClick={(event) => event.stopPropagation()}
//         >
//           <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black md:min-h-[620px]">
//             <video
//               key={currentVideo.id}
//               src={currentVideo.video}
//               controls
//               autoPlay
//               playsInline
//               className="max-h-[65vh] w-full object-contain md:max-h-[82vh]"
//             />

//             <button
//               onClick={onClose}
//               className="absolute right-3 top-3 z-10 rounded-full border border-white/20 bg-black/60 p-2 text-white transition hover:bg-[#B8A4E8] hover:text-black"
//               aria-label="Close video"
//             >
//               <FiX size={20} />
//             </button>

//             <button
//               onClick={() => onNavigate(-1)}
//               className="absolute left-3 top-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-[#B8A4E8] hover:text-black"
//               aria-label="Previous video"
//             >
//               <FiChevronLeft size={23} />
//             </button>

//             <button
//               onClick={() => onNavigate(1)}
//               className="absolute right-3 top-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-[#B8A4E8] hover:text-black"
//               aria-label="Next video"
//             >
//               <FiChevronRight size={23} />
//             </button>
//           </div>

//           <div className="flex w-full flex-col justify-center p-6 md:w-[310px] md:p-7">
//             <span className="mb-3 text-xs uppercase tracking-[3px] text-[#B8A4E8]">
//               {currentVideo.category}
//             </span>

//             <h3 className="font-['Manrope'] text-3xl font-bold text-[#F4F0EA]">
//               {currentVideo.title}
//             </h3>

//             <p className="mt-4 text-sm leading-7 text-[#99939F]">
//               {currentVideo.description}
//             </p>

//             <div className="mt-7">
//               <p className="mb-3 text-xs uppercase tracking-[2px] text-[#99939F]">
//                 Technologies
//               </p>

//               <div className="flex flex-wrap gap-2">
//                 {currentVideo.technologies.map((tech) => (
//                   <span
//                     key={tech}
//                     className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#D6D0DB]"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {currentVideo.live && (
//               <a
//                 href={currentVideo.live}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#B8A4E8] transition hover:text-white"
//               >
//                 Visit Live Project <FiExternalLink />
//               </a>
//             )}

//             <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-6 md:mt-12">
//               <span className="text-xs text-[#77717F]">
//                 {String(activeIndex + 1).padStart(2, '0')} /{' '}
//                 {String(videos.length).padStart(2, '0')}
//               </span>

//               <span className="text-xs text-[#99939F]">
//                 Use ← → to navigate
//               </span>
//             </div>
//           </div>
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// // ==========================================
// // PROJECT EXPLORER
// // ==========================================

// function ProjectExplorer({ onOpenVideo }) {
//   const [selectedIndex, setSelectedIndex] = useState(0);

//   const selectedProject = projectVideos[selectedIndex];

//   const handleSelect = (index) => {
//     setSelectedIndex(index);
//   };

//   const handlePrevious = () => {
//     setSelectedIndex((current) =>
//       (current - 1 + projectVideos.length) % projectVideos.length
//     );
//   };

//   const handleNext = () => {
//     setSelectedIndex((current) =>
//       (current + 1) % projectVideos.length
//     );
//   };

//   return (
//     <div className="mt-24">
//       {/* Explorer heading */}
//       <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//         <div>
//           <p className="mb-3 text-xs uppercase tracking-[3px] text-[#B8A4E8]">
//             02 — Project Explorer
//           </p>

//           <h3 className="font-['Manrope'] text-3xl font-bold text-[#F4F0EA] sm:text-4xl">
//             Explore my work.
//           </h3>
//         </div>

//         <p className="max-w-sm text-sm leading-7 text-[#99939F]">
//           Select a project to discover its story, technologies and live preview.
//         </p>
//       </div>

//       {/* Main split screen */}
//       <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#17161D] lg:grid-cols-[0.75fr_1.5fr]">

//         {/* LEFT: PROJECT LIST */}
//         <div className="border-b border-white/10 p-5 sm:p-7 lg:border-b-0 lg:border-r">
//           <div className="mb-7 flex items-center justify-between">
//             <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#77717F]">
//               Selected projects
//             </p>

//             <span className="text-xs tabular-nums text-[#77717F]">
//               07 projects
//             </span>
//           </div>

//           <div className="space-y-1">
//             {projectVideos.map((project, index) => {
//               const isSelected = selectedIndex === index;

//               return (
//                 <motion.button
//                   key={project.id}
//                   type="button"
//                   onClick={() => handleSelect(index)}
//                   whileHover={{ x: 4 }}
//                   className={`group flex w-full items-center gap-4 rounded-xl px-3 py-4 text-left transition-all duration-300 ${
//                     isSelected
//                       ? 'bg-[#B8A4E8]/10'
//                       : 'hover:bg-white/[0.035]'
//                   }`}
//                 >
//                   <span
//                     className={`text-xs font-semibold tabular-nums ${
//                       isSelected ? 'text-[#B8A4E8]' : 'text-[#625D68]'
//                     }`}
//                   >
//                     {String(index + 1).padStart(2, '0')}
//                   </span>

//                   <div className="min-w-0 flex-1">
//                     <h4
//                       className={`truncate font-['Manrope'] text-sm font-semibold transition sm:text-base ${
//                         isSelected
//                           ? 'text-[#F4F0EA]'
//                           : 'text-[#AAA3B1] group-hover:text-white'
//                       }`}
//                     >
//                       {project.title}
//                     </h4>

//                     <p className="mt-1 truncate text-[10px] uppercase tracking-[1.3px] text-[#77717F]">
//                       {project.category}
//                     </p>
//                   </div>

//                   <FiArrowUpRight
//                     className={`shrink-0 transition-all duration-300 ${
//                       isSelected
//                         ? 'translate-x-0 text-[#B8A4E8] opacity-100'
//                         : '-translate-x-1 text-[#77717F] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
//                     }`}
//                   />
//                 </motion.button>
//               );
//             })}
//           </div>

//           <div className="mt-8 border-t border-white/10 pt-6">
//             <p className="text-xs leading-6 text-[#77717F]">
//               A mix of application development, frontend experiments and
//               creative website concepts.
//             </p>
//           </div>
//         </div>

//         {/* RIGHT: SELECTED PROJECT PREVIEW */}
//         <div className="min-w-0 p-4 sm:p-7 lg:p-8">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={selectedProject.id}
//               initial={{ opacity: 0, y: 14 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.3 }}
//             >
//               {/* Video preview */}
//               <div className="group relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black sm:min-h-[400px] lg:min-h-[430px]">
//                 <video
//                   key={selectedProject.id}
//                   src={selectedProject.video}
//                   autoPlay
//                   muted
//                   loop
//                   playsInline
//                   preload="metadata"
//                   className="max-h-[430px] w-full object-contain"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

//                 <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-[10px] font-medium uppercase tracking-[1.5px] text-white backdrop-blur-md">
//                   {selectedProject.type}
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => onOpenVideo(selectedIndex)}
//                   className="absolute inset-0 flex items-center justify-center"
//                   aria-label={`Play ${selectedProject.title} video`}
//                 >
//                   <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-[#B8A4E8] group-hover:bg-[#B8A4E8] group-hover:text-black">
//                     <FiPlay size={22} fill="currentColor" />
//                   </span>
//                 </button>

//                 <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
//                   <span className="text-[10px] uppercase tracking-[2px] text-white/70">
//                     Project preview
//                   </span>

//                   <span className="flex items-center gap-2 text-[10px] text-white/70">
//                     <span className="h-1.5 w-1.5 rounded-full bg-[#B8A4E8]" />
//                     Click to watch
//                   </span>
//                 </div>
//               </div>

//               {/* Project information */}
//               <div className="mt-7 grid gap-7 md:grid-cols-[1fr_auto]">
//                 <div>
//                   <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#B8A4E8]">
//                     {selectedProject.category}
//                   </p>

//                   <h4 className="mt-2 font-['Manrope'] text-3xl font-bold tracking-tight text-[#F4F0EA] sm:text-4xl">
//                     {selectedProject.title}
//                     <span className="text-[#B8A4E8]">.</span>
//                   </h4>

//                   <p className="mt-4 max-w-xl text-sm leading-7 text-[#A39CAA]">
//                     {selectedProject.description}
//                   </p>
//                 </div>

//                 <div className="flex items-start gap-2 md:pt-6">
//                   <button
//                     type="button"
//                     onClick={handlePrevious}
//                     className="rounded-full border border-white/10 p-3 text-[#B8A4E8] transition hover:border-[#B8A4E8] hover:bg-[#B8A4E8]/10"
//                     aria-label="Previous project"
//                   >
//                     <FiChevronLeft size={19} />
//                   </button>

//                   <button
//                     type="button"
//                     onClick={handleNext}
//                     className="rounded-full border border-white/10 p-3 text-[#B8A4E8] transition hover:border-[#B8A4E8] hover:bg-[#B8A4E8]/10"
//                     aria-label="Next project"
//                   >
//                     <FiChevronRight size={19} />
//                   </button>
//                 </div>
//               </div>

//               {/* Technologies */}
//               <div className="mt-7 border-t border-white/10 pt-6">
//                 <p className="mb-4 text-[10px] font-semibold uppercase tracking-[2px] text-[#77717F]">
//                   Built with
//                 </p>

//                 <div className="flex flex-wrap gap-2">
//                   {selectedProject.technologies.map((tech) => (
//                     <span
//                       key={tech}
//                       className="rounded-full border border-white/10 px-3 py-2 text-[11px] text-[#C5BFCC] transition hover:border-[#B8A4E8]/50 hover:text-[#DCCCF9]"
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Live project link */}
//               <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
//                 <span className="text-xs text-[#77717F]">
//                   {String(selectedIndex + 1).padStart(2, '0')} / 07
//                 </span>

//                 {selectedProject.live ? (
//                   <a
//                     href={selectedProject.live}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="group inline-flex items-center gap-3 rounded-full bg-[#B8A4E8] px-5 py-3 text-xs font-semibold text-[#17151D] transition duration-300 hover:bg-[#D1C2F1]"
//                   >
//                     Explore live project
//                     <FiExternalLink className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
//                   </a>
//                 ) : (
//                   <span className="text-xs text-[#77717F]">
//                     Live preview unavailable
//                   </span>
//                 )}
//               </div>
//             </motion.div>
//           </AnimatePresence>
//         </div>
//       </div>

//       <p className="mt-5 text-center text-[10px] tracking-wide text-[#77717F]">
//         Choose a project from the list to explore more.
//       </p>
//     </div>
//   );
// }

// // ==========================================
// // MAIN PROJECTS COMPONENT
// // ==========================================

// function Projects() {
//   const [activeIndex, setActiveIndex] = useState(null);

//   const openVideo = useCallback((index) => {
//     setActiveIndex(index);
//   }, []);

//   const closeVideo = useCallback(() => {
//     setActiveIndex(null);
//   }, []);

//   const navigateVideo = useCallback((direction) => {
//     setActiveIndex((current) => {
//       if (current === null) return null;

//       return (
//         current + direction + projectVideos.length
//       ) % projectVideos.length;
//     });
//   }, []);

//   return (
//     <section
//       id="projects"
//       className="overflow-hidden bg-[#101014] px-5 py-24 text-[#F4F0EA] sm:px-8 lg:px-16 lg:py-32"
//     >
//       <div className="mx-auto max-w-7xl">

//         {/* Section heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="mb-16"
//         >
//           <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#B8A4E8]">
//             03 / Selected Work
//           </p>

//           <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
//             <h2 className="max-w-2xl font-['Manrope'] text-4xl font-bold leading-tight tracking-[-2px] sm:text-5xl lg:text-6xl">
//               Things I've
//               <br />
//               <span className="text-[#B8A4E8]">been building.</span>
//             </h2>

//             <p className="max-w-sm text-sm leading-7 text-[#99939F]">
//               Applications, experiments and digital experiences —
//               a collection of ideas brought to life through code.
//             </p>
//           </div>
//         </motion.div>

//         {/* OpsPulse featured project */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#1B1A22] p-6 sm:p-9 lg:p-12"
//         >
//           <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#B8A4E8]/[0.06] blur-3xl" />

//           <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
//             <div>
//               <div className="mb-6 flex flex-wrap items-center gap-3">
//                 <span className="rounded-full bg-[#B8A4E8]/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#C8B6EA]">
//                   Featured Project
//                 </span>

//                 <span className="rounded-full border border-amber-300/20 px-3 py-1.5 text-[10px] uppercase tracking-wider text-amber-200">
//                   In Development
//                 </span>
//               </div>

//               <h3 className="font-['Manrope'] text-4xl font-bold text-[#F4F0EA] sm:text-5xl">
//                 OpsPulse<span className="text-[#B8A4E8]">.</span>
//               </h3>

//               <p className="mt-5 max-w-lg text-sm leading-8 text-[#B0AAB6]">
//                 A centralized IT service management platform designed
//                 to streamline support operations, manage service requests
//                 and improve team accountability.
//               </p>

//               <div className="mt-8 grid gap-5 sm:grid-cols-2">
//                 {featuredFeatures.map((feature) => {
//                   const Icon = feature.icon;

//                   return (
//                     <div key={feature.title} className="flex gap-3">
//                       <span className="mt-1 text-[#B8A4E8]">
//                         <Icon size={18} />
//                       </span>

//                       <div>
//                         <h4 className="text-sm font-semibold text-[#F4F0EA]">
//                           {feature.title}
//                         </h4>

//                         <p className="mt-1 text-xs leading-5 text-[#99939F]">
//                           {feature.description}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>

//               <div className="mt-9 flex flex-wrap gap-2">
//                 {['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API'].map(
//                   (tech) => (
//                     <span
//                       key={tech}
//                       className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-[#C7C1CD]"
//                     >
//                       {tech}
//                     </span>
//                   )
//                 )}
//               </div>
//             </div>

//             {/* OpsPulse concept preview */}
//             <div className="relative rounded-2xl border border-white/10 bg-[#111116] p-4 sm:p-6">
//               <div className="mb-6 flex items-center justify-between">
//                 <div>
//                   <p className="text-xs font-semibold text-[#F4F0EA]">
//                     OpsPulse Workspace
//                   </p>
//                   <p className="mt-1 text-[10px] text-[#77717F]">
//                     Dashboard concept
//                   </p>
//                 </div>

//                 <span className="rounded-md bg-[#B8A4E8]/10 px-2 py-1 text-[9px] text-[#B8A4E8]">
//                   PREVIEW
//                 </span>
//               </div>

//               <div className="grid grid-cols-3 gap-3">
//                 {['Open tickets', 'In progress', 'Resolved'].map((item) => (
//                   <div key={item} className="rounded-xl bg-[#1B1A22] p-3">
//                     <div className="mb-3 h-5 w-5 rounded-md bg-[#B8A4E8]/15" />
//                     <div className="h-2 w-12 rounded bg-white/15" />
//                     <p className="mt-2 text-[9px] text-[#99939F]">{item}</p>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-4 rounded-xl bg-[#1B1A22] p-4">
//                 <div className="mb-5 flex items-center justify-between">
//                   <span className="text-xs text-[#E8E3ED]">
//                     Ticket activity
//                   </span>
//                   <FiActivity className="text-[#B8A4E8]" />
//                 </div>

//                 <div className="flex h-28 items-end gap-3">
//                   {[42, 65, 48, 80, 57, 92, 68, 75, 55, 85, 62, 95].map(
//                     (height, index) => (
//                       <div
//                         key={index}
//                         className="flex-1 rounded-t-sm bg-[#B8A4E8]/60"
//                         style={{ height: `${height}%` }}
//                       />
//                     )
//                   )}
//                 </div>

//                 <div className="mt-3 flex justify-between text-[9px] text-[#77717F]">
//                   <span>Concept visualization</span>
//                   <span>Sample layout</span>
//                 </div>
//               </div>

//               <p className="mt-4 text-center text-[10px] text-[#77717F]">
//                 Concept preview · Application in development
//               </p>
//             </div>
//           </div>
//         </motion.div>

//         {/* Split-screen explorer */}
//         <ProjectExplorer onOpenVideo={openVideo} />

//         {/* Closing note */}
//         <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
//           <p className="text-sm text-[#99939F]">
//             Always learning. Always building.
//           </p>

//           <a
//             href="#contact"
//             className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8A4E8] transition hover:text-white"
//           >
//             Have a project in mind?
//             <FiArrowUpRight />
//           </a>
//         </div>
//       </div>

//       {/* Full video viewer */}
//       {activeIndex !== null && (
//         <VideoModal
//           videos={projectVideos}
//           activeIndex={activeIndex}
//           onClose={closeVideo}
//           onNavigate={navigateVideo}
//         />
//       )}
//     </section>
//   );
// }

// export default Projects;


import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import {
  FiArrowUpRight,
  FiExternalLink,
  FiPlay,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiActivity,
  FiClock,
  FiUsers,
  FiCheckCircle,
} from 'react-icons/fi';

// ==========================================
// PROJECT DATA
// ==========================================

const projectVideos = [
  {
    id: 1,
    title: 'CivicLens',
    category: 'Full Stack Application',
    description:
      'A public issue reporting and resolution platform connecting citizens with local authorities. Users can report civic issues, track progress and stay informed about resolutions.',
    video: 'https://res.cloudinary.com/cvb35wj0/video/upload/v1796204408/civiclens.mp4',
    technologies: ['React', 'Redux Toolkit', 'Axios', 'JSON Server', 'Cloudinary'],
    live: 'https://civic-olive-eight.vercel.app/',
    type: 'Application',
  },
  {
    id: 2,
    title: 'SkillSwap',
    category: 'Full Stack Application',
    description:
      'A skill exchange platform where people connect, share knowledge and learn from each other through skill-based profiles and exchange requests.',
    video: 'https://res.cloudinary.com/cvb35wj0/video/upload/v1796204878/skillswap-compressed.mp4',
    technologies: ['React', 'JavaScript', 'Bootstrap', 'JSON Server'],
    live: 'https://skillswap-react-project.vercel.app/',
    type: 'Application',
  },
  {
    id: 3,
    title: 'GreenNest',
    category: 'Website Design',
    description:
      'A fresh and modern web experience with a clean visual direction.',
    video: 'https://res.cloudinary.com/cvb35wj0/video/upload/v1796204407/greennest.mp4',
    technologies: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
    live: 'https://akshaya-unnikrishnan.github.io/GreenNest/',
    type: 'Design',
  },
  {
    id: 4,
    title: 'Veloura',
    category: 'Website Design',
    description:
      'An elegant and minimal digital shopping experience.',
    video: 'https://res.cloudinary.com/cvb35wj0/video/upload/v1796204403/veloura.mp4',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://akshaya-unnikrishnan.github.io/Veloura/',
    type: 'Design',
  },
  {
    id: 5,
    title: 'Swiggy Clone',
    category: 'Frontend Development',
    description:
      'A food ordering interface inspired by modern delivery platforms.',
    video: 'https://res.cloudinary.com/cvb35wj0/video/upload/v1796204403/swiggy-clone.mp4',
    technologies: ['HTML', 'Bootstrap', 'JavaScript', 'CSS'],
    live: 'https://akshaya-unnikrishnan.github.io/Swiggy-clone/',
    type: 'Design',
  },
  {
    id: 6,
    title: 'Nexus Arena',
    category: 'Website Design',
    description:
      'A bold and immersive digital experience.',
    video: 'https://res.cloudinary.com/cvb35wj0/video/upload/v1796204973/nexus-arena.mp4',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    live: 'https://akshaya-unnikrishnan.github.io/Nexus-Arena/',
    type: 'Design',
  },
  {
    id: 7,
    title: 'Cosmic Odyssey',
    category: 'Website Design',
    description:
      'An experimental website with a cosmic visual direction and parallax effects.',
    video: 'https://res.cloudinary.com/cvb35wj0/video/upload/v1796204402/cosmic-odyssey.mp4',
    technologies: ['HTML', 'CSS', 'Parallax', 'JavaScript'],
    live: 'https://akshaya-unnikrishnan.github.io/Cosmic_Odyssey_parallax/',
    type: 'Design',
  },
];

// ==========================================
// FEATURED PROJECT FEATURES
// ==========================================

const featuredFeatures = [
  {
    icon: FiActivity,
    title: 'Ticket Management',
    description: 'Centralized issue tracking and ticket workflows.',
  },
  {
    icon: FiClock,
    title: 'SLA Monitoring',
    description: 'Track response deadlines and resolution targets.',
  },
  {
    icon: FiUsers,
    title: 'Team Collaboration',
    description: 'Organize teams, assignments and responsibilities.',
  },
  {
    icon: FiCheckCircle,
    title: 'Resolution Tracking',
    description: 'Monitor progress from creation to closure.',
  },
];

// ==========================================
// VIDEO MODAL
// ==========================================

function VideoModal({ videos, activeIndex, onClose, onNavigate }) {
  const currentVideo = videos[activeIndex];

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose, onNavigate]);

  if (!currentVideo) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#17151D] md:flex-row"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black md:min-h-[620px]">
            {currentVideo.video ? (
              <video
                key={currentVideo.id}
                src={currentVideo.video}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="max-h-[65vh] w-full object-contain md:max-h-[82vh]"
              />
            ) : (
              <p className="px-6 text-center text-sm text-[#99939F]">
                Video preview for this project is coming soon.
              </p>
            )}

            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-10 rounded-full border border-white/20 bg-black/60 p-2 text-white transition hover:bg-[#B8A4E8] hover:text-black"
              aria-label="Close video"
            >
              <FiX size={20} />
            </button>

            <button
              onClick={() => onNavigate(-1)}
              className="absolute left-3 top-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-[#B8A4E8] hover:text-black"
              aria-label="Previous video"
            >
              <FiChevronLeft size={23} />
            </button>

            <button
              onClick={() => onNavigate(1)}
              className="absolute right-3 top-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-[#B8A4E8] hover:text-black"
              aria-label="Next video"
            >
              <FiChevronRight size={23} />
            </button>
          </div>

          <div className="flex w-full flex-col justify-center p-6 md:w-[310px] md:p-7">
            <span className="mb-3 text-xs uppercase tracking-[3px] text-[#B8A4E8]">
              {currentVideo.category}
            </span>

            <h3 className="font-['Manrope'] text-3xl font-bold text-[#F4F0EA]">
              {currentVideo.title}
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#99939F]">
              {currentVideo.description}
            </p>

            <div className="mt-7">
              <p className="mb-3 text-xs uppercase tracking-[2px] text-[#99939F]">
                Technologies
              </p>

              <div className="flex flex-wrap gap-2">
                {currentVideo.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#D6D0DB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {currentVideo.live && (
              <a
                href={currentVideo.live}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#B8A4E8] transition hover:text-white"
              >
                Visit Live Project <FiExternalLink />
              </a>
            )}

            <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-6 md:mt-12">
              <span className="text-xs text-[#77717F]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(videos.length).padStart(2, '0')}
              </span>

              <span className="text-xs text-[#99939F]">
                Use ← → to navigate
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ==========================================
// PROJECT EXPLORER
// ==========================================

function ProjectExplorer({ onOpenVideo }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectedProject = projectVideos[selectedIndex];

  const handleSelect = (index) => {
    setSelectedIndex(index);
  };

  const handlePrevious = () => {
    setSelectedIndex((current) =>
      (current - 1 + projectVideos.length) % projectVideos.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((current) =>
      (current + 1) % projectVideos.length
    );
  };

  return (
    <div className="mt-24">
      {/* Explorer heading */}

      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[3px] text-[#B8A4E8]">
            02 — Project Explorer
          </p>

          <h3 className="font-['Manrope'] text-3xl font-bold text-[#F4F0EA] sm:text-4xl">
            Explore my work.
          </h3>
        </div>

        <p className="max-w-sm text-sm leading-7 text-[#99939F]">
          Select a project to discover its story, technologies and live preview.
        </p>
      </div>

      {/* Main split screen */}

      <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#17161D] lg:grid-cols-[0.75fr_1.5fr]">

        {/* LEFT: PROJECT LIST */}

        <div className="border-b border-white/10 p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <div className="mb-7 flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#77717F]">
              Selected projects
            </p>

            <span className="text-xs tabular-nums text-[#77717F]">
              07 projects
            </span>
          </div>

          <div className="space-y-1">
            {projectVideos.map((project, index) => {
              const isSelected = selectedIndex === index;

              return (
                <motion.button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelect(index)}
                  whileHover={{ x: 4 }}
                  className={`group flex w-full items-center gap-4 rounded-xl px-3 py-4 text-left transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#B8A4E8]/10'
                      : 'hover:bg-white/[0.035]'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      isSelected ? 'text-[#B8A4E8]' : 'text-[#625D68]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h4
                      className={`truncate font-['Manrope'] text-sm font-semibold transition sm:text-base ${
                        isSelected
                          ? 'text-[#F4F0EA]'
                          : 'text-[#AAA3B1] group-hover:text-white'
                      }`}
                    >
                      {project.title}
                    </h4>

                    <p className="mt-1 truncate text-[10px] uppercase tracking-[1.3px] text-[#77717F]">
                      {project.category}
                    </p>
                  </div>

                  <FiArrowUpRight
                    className={`shrink-0 transition-all duration-300 ${
                      isSelected
                        ? 'translate-x-0 text-[#B8A4E8] opacity-100'
                        : '-translate-x-1 text-[#77717F] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-xs leading-6 text-[#77717F]">
              A mix of application development, frontend experiments and
              creative website concepts.
            </p>
          </div>
        </div>

        {/* RIGHT: SELECTED PROJECT PREVIEW */}

        <div className="min-w-0 p-4 sm:p-7 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Video preview */}

              <div className="group relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black sm:min-h-[400px] lg:min-h-[430px]">
                {selectedProject.video ? (
                  <video
                    key={selectedProject.id}
                    src={selectedProject.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="max-h-[430px] w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3 px-6 text-center">
                    <FiPlay className="text-4xl text-[#B8A4E8]" />
                    <p className="text-sm text-[#99939F]">
                      Video preview coming soon
                    </p>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15 pointer-events-none" />

                <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-[10px] font-medium uppercase tracking-[1.5px] text-white backdrop-blur-md pointer-events-none">
                  {selectedProject.type}
                </div>

                {selectedProject.video && (
                  <button
                    type="button"
                    onClick={() => onOpenVideo(selectedIndex)}
                    className="absolute inset-0 flex items-center justify-center"
                    aria-label={`Play ${selectedProject.title} video`}
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-[#B8A4E8] group-hover:bg-[#B8A4E8] group-hover:text-black">
                      <FiPlay size={22} fill="currentColor" />
                    </span>
                  </button>
                )}

                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[2px] text-white/70">
                    Project preview
                  </span>

                  <span className="flex items-center gap-2 text-[10px] text-white/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B8A4E8]" />
                    {selectedProject.video ? 'Click to watch' : 'Coming soon'}
                  </span>
                </div>
              </div>

              {/* Project information */}

              <div className="mt-7 grid gap-7 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#B8A4E8]">
                    {selectedProject.category}
                  </p>

                  <h4 className="mt-2 font-['Manrope'] text-3xl font-bold tracking-tight text-[#F4F0EA] sm:text-4xl">
                    {selectedProject.title}
                    <span className="text-[#B8A4E8]">.</span>
                  </h4>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-[#A39CAA]">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="flex items-start gap-2 md:pt-6">
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="rounded-full border border-white/10 p-3 text-[#B8A4E8] transition hover:border-[#B8A4E8] hover:bg-[#B8A4E8]/10"
                    aria-label="Previous project"
                  >
                    <FiChevronLeft size={19} />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="rounded-full border border-white/10 p-3 text-[#B8A4E8] transition hover:border-[#B8A4E8] hover:bg-[#B8A4E8]/10"
                    aria-label="Next project"
                  >
                    <FiChevronRight size={19} />
                  </button>
                </div>
              </div>

              {/* Technologies */}

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[2px] text-[#77717F]">
                  Built with
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-2 text-[11px] text-[#C5BFCC] transition hover:border-[#B8A4E8]/50 hover:text-[#DCCCF9]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Live project link */}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <span className="text-xs text-[#77717F]">
                  {String(selectedIndex + 1).padStart(2, '0')} / 07
                </span>

                {selectedProject.live ? (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#B8A4E8] px-5 py-3 text-xs font-semibold text-[#17151D] transition duration-300 hover:bg-[#D1C2F1]"
                  >
                    Explore live project
                    <FiExternalLink className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                ) : (
                  <span className="text-xs text-[#77717F]">
                    Live preview unavailable
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-5 text-center text-[10px] tracking-wide text-[#77717F]">
        Choose a project from the list to explore more.
      </p>
    </div>
  );
}

// ==========================================
// MAIN PROJECTS COMPONENT
// ==========================================

function Projects() {
  const [activeIndex, setActiveIndex] = useState(null);

  const openVideo = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  const closeVideo = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const navigateVideo = useCallback((direction) => {
    setActiveIndex((current) => {
      if (current === null) return null;

      return (
        current + direction + projectVideos.length
      ) % projectVideos.length;
    });
  }, []);

  return (
    <section
      id="projects"
      className="overflow-hidden bg-[#101014] px-5 py-24 text-[#F4F0EA] sm:px-8 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#B8A4E8]">
            03 / Selected Work
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-['Manrope'] text-4xl font-bold leading-tight tracking-[-2px] sm:text-5xl lg:text-6xl">
              Things I've
              <br />
              <span className="text-[#B8A4E8]">been building.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-[#99939F]">
              Applications, experiments and digital experiences —
              a collection of ideas brought to life through code.
            </p>
          </div>
        </motion.div>

        {/* OpsPulse featured project */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#1B1A22] p-6 sm:p-9 lg:p-12"
        >
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#B8A4E8]/[0.06] blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#B8A4E8]/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#C8B6EA]">
                  Featured Project
                </span>

                <span className="rounded-full border border-amber-300/20 px-3 py-1.5 text-[10px] uppercase tracking-wider text-amber-200">
                  In Development
                </span>
              </div>

              <h3 className="font-['Manrope'] text-4xl font-bold text-[#F4F0EA] sm:text-5xl">
                OpsPulse<span className="text-[#B8A4E8]">.</span>
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-8 text-[#B0AAB6]">
                A centralized IT service management platform designed
                to streamline support operations, manage service requests
                and improve team accountability.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {featuredFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div key={feature.title} className="flex gap-3">
                      <span className="mt-1 text-[#B8A4E8]">
                        <Icon size={18} />
                      </span>

                      <div>
                        <h4 className="text-sm font-semibold text-[#F4F0EA]">
                          {feature.title}
                        </h4>

                        <p className="mt-1 text-xs leading-5 text-[#99939F]">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-9 flex flex-wrap gap-2">
                {['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-[#C7C1CD]"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* OpsPulse concept preview */}

            <div className="relative rounded-2xl border border-white/10 bg-[#111116] p-4 sm:p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#F4F0EA]">
                    OpsPulse Workspace
                  </p>
                  <p className="mt-1 text-[10px] text-[#77717F]">
                    Dashboard concept
                  </p>
                </div>

                <span className="rounded-md bg-[#B8A4E8]/10 px-2 py-1 text-[9px] text-[#B8A4E8]">
                  PREVIEW
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {['Open tickets', 'In progress', 'Resolved'].map((item) => (
                  <div key={item} className="rounded-xl bg-[#1B1A22] p-3">
                    <div className="mb-3 h-5 w-5 rounded-md bg-[#B8A4E8]/15" />
                    <div className="h-2 w-12 rounded bg-white/15" />
                    <p className="mt-2 text-[9px] text-[#99939F]">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-[#1B1A22] p-4">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs text-[#E8E3ED]">
                    Ticket activity
                  </span>
                  <FiActivity className="text-[#B8A4E8]" />
                </div>

                <div className="flex h-28 items-end gap-3">
                  {[42, 65, 48, 80, 57, 92, 68, 75, 55, 85, 62, 95].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-sm bg-[#B8A4E8]/60"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>

                <div className="mt-3 flex justify-between text-[9px] text-[#77717F]">
                  <span>Concept visualization</span>
                  <span>Sample layout</span>
                </div>
              </div>

              <p className="mt-4 text-center text-[10px] text-[#77717F]">
                Concept preview · Application in development
              </p>
            </div>
          </div>
        </motion.div>

        {/* Split-screen explorer */}

        <ProjectExplorer onOpenVideo={openVideo} />

        {/* Closing note */}

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-[#99939F]">
            Always learning. Always building.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8A4E8] transition hover:text-white"
          >
            Have a project in mind?
            <FiArrowUpRight />
          </a>
        </div>
      </div>

      {/* Full video viewer */}

      {activeIndex !== null && (
        <VideoModal
          videos={projectVideos}
          activeIndex={activeIndex}
          onClose={closeVideo}
          onNavigate={navigateVideo}
        />
      )}
    </section>
  );
}

export default Projects;
