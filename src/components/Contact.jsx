
import { useState } from 'react';
import { motion } from 'framer-motion';

import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiSend,
  FiMapPin
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import API from '../services/api';

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error('Please complete all fields.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    try {
      setLoading(true);

      await API.post('/messages', {
        ...formData,
        createdAt: new Date().toISOString()
      });

      toast.success('Message sent successfully! Thank you.');

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

    } catch (error) {
      console.error('Contact form error:', error);
      toast.error('Unable to send your message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactLinks = [
    {
      label: 'Email',
      value: 'akshayaunnikrishnanau@gmail.com',
      href: 'mailto:akshayaunnikrishnanau@gmail.com',
      icon: FiMail
    },
    {
      label: 'GitHub',
      value: 'Explore my repositories',
      href: 'https://github.com/Akshaya-unnikrishnan',
      icon: FiGithub
    },
    {
      label: 'LinkedIn',
      value: 'Connect professionally',
      href: 'https://www.linkedin.com/in/akshaya-unnikrishnan/',
      icon: FiLinkedin
    }
  ];

  return (
    <>
      <section
        id="contact"
        className="bg-[#101014] px-6 py-24 text-[#F4F0EA] sm:px-10 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#B8A4E8]">
              06 — Get in touch
            </p>

            <h2 className="font-['Manrope'] text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              Have a project
              <br />
              <span className="text-[#B8A4E8]">in mind?</span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-7 text-[#99939F] sm:text-base">
              I'm always interested in meaningful conversations,
              exciting opportunities, and new ideas. Feel free to
              reach out!
            </p>
          </motion.div>

          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

            {/* Contact information */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="mb-8 font-['Manrope'] text-2xl font-bold">
                Let's connect.
              </h3>

              <div className="space-y-7">
                {contactLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.label === 'Email' ? undefined : '_blank'}
                      rel="noreferrer"
                      className="group flex items-center justify-between border-b border-white/10 pb-6 transition-colors hover:border-[#B8A4E8]/50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center border border-white/10 text-[#B8A4E8] transition-colors group-hover:bg-[#B8A4E8] group-hover:text-[#101014]">
                          <Icon size={19} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs text-[#99939F]">
                            {item.value}
                          </p>
                        </div>
                      </div>

                      <FiArrowUpRight
                        size={19}
                        className="text-[#77717E] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#B8A4E8]"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="mt-12 flex items-center gap-3 text-sm text-[#99939F]">
                <FiMapPin className="text-[#B8A4E8]" />
                Kochi, Kerala, India
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="border border-white/10 bg-[#17161D] p-7 sm:p-10"
            >
              <div className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8A4E8]">
                  Send a message
                </p>

                <h3 className="mt-3 font-['Manrope'] text-2xl font-bold">
                  I'd love to hear from you.
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-medium text-[#D6D0DB]"
                    >
                      Your name
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className="w-full border border-white/10 bg-[#101014] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#77717E] focus:border-[#B8A4E8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-medium text-[#D6D0DB]"
                    >
                      Email address
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full border border-white/10 bg-[#101014] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#77717E] focus:border-[#B8A4E8]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-medium text-[#D6D0DB]"
                  >
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    required
                    className="w-full border border-white/10 bg-[#101014] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#77717E] focus:border-[#B8A4E8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-medium text-[#D6D0DB]"
                  >
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me a little about your idea..."
                    rows="5"
                    required
                    className="w-full resize-none border border-white/10 bg-[#101014] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#77717E] focus:border-[#B8A4E8]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-3 bg-[#B8A4E8] px-6 py-4 text-sm font-bold text-[#101014] transition-all duration-300 hover:bg-[#C9B9F0] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                  <FiSend size={16} />
                </button>

              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#101014] px-6 py-8 text-[#99939F] sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <a
            href="#home"
            className="font-['Manrope'] text-lg font-extrabold tracking-tight text-[#F4F0EA]"
          >
            AU<span className="text-[#B8A4E8]">.</span>
          </a>

          <p className="text-center text-xs">
            © {new Date().getFullYear()} Akshaya Unnikrishnan. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-xs transition-colors hover:text-[#B8A4E8]"
          >
            Back to top
            <FiArrowUpRight size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}

export default Contact;
