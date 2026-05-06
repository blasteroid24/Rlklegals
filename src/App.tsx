import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Building2,
  Scale,
  ShieldAlert,
  BadgeCent,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Menu,
  X,
  FileText,
  Briefcase,
  Home,
  Radio,
  ScrollText,
  ArrowUpRight
} from 'lucide-react';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';

// Sophisticated Framer Motion variants
const fadeUpBlur = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const galleryImages = [
  '/img1.jpg', '/img2.jpg', '/img3.jpg', '/img4.jpg',
  '/img5.jpg', '/img6.jpg', '/img7.jpg', '/img8.jpg',
  '/img9.jpg', '/img10.jpg', '/img12.jpg', '/img13.jpg', '/img14.jpg'
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  // Parallax Setup
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[#f0f0f0] font-sans selection:bg-[var(--primary-custom)] selection:text-black overflow-x-hidden">

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" as const }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[var(--surface)]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}
      >
        <div className="max-w-[1280px] mx-auto flex justify-between items-center px-6 md:px-12">
          <a href="#home" className="flex items-center gap-2 z-50 relative group">
            <Scale size={24} className="text-[var(--primary-custom)] group-hover:rotate-12 transition-transform duration-500" />
            <span className="font-bold text-xl tracking-tight text-white transition-colors">
              RLK Legals
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8 bg-white/5 px-8 py-3 rounded-full border border-white/5 backdrop-blur-md shadow-2xl">
            {['Home', 'About', 'Practice Areas', 'Team', 'Gallery'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-white/60 hover:text-white transition-colors text-[13px] font-medium tracking-wide uppercase"
              >
                {item}
              </a>
            ))}
          </div>

          <a href="#contact" className="hidden lg:flex bg-white hover:bg-[var(--primary-custom)] text-black px-7 py-3 rounded-full text-[13px] font-bold items-center gap-2 transition-all duration-300 hover:scale-105 active:scale-95 group">
            Free Consultation
            <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
          </a>

          <button className="lg:hidden z-50 relative text-white/80 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
              animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0)' }}
              exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              className="absolute top-0 left-0 w-full h-screen bg-[var(--brand-dark)] z-40 flex flex-col items-center justify-center gap-8"
            >
              {['Home', 'About Us', 'Practice Areas', 'Team', 'Gallery'].map((item, i) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  onClick={closeMenu}
                  className="text-2xl font-medium hover:text-[var(--primary-custom)] transition-colors"
                >
                  {item}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                href="#contact"
                onClick={closeMenu}
                className="bg-[var(--primary-custom)] text-black font-bold mt-4 px-8 py-4 rounded-full"
              >
                Contact Us
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-[var(--surface)]" id="home">
        {/* Animated Background Gradient */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--brand-dark)] blur-[150px] rounded-full translate-x-1/3 -translate-y-1/4 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--primary-custom)]/10 blur-[150px] rounded-full -translate-x-1/3 translate-y-1/4 opacity-50"></div>

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30 z-0"></div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-12 w-full pt-20">
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center max-w-4xl mx-auto"
          >
            <motion.div variants={fadeUpBlur} className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-white/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-custom)] animate-pulse"></span>
                Since 1967 • Trusted Legal Counsel
              </span>
            </motion.div>

            <motion.h1 variants={fadeUpBlur} className="text-5xl md:text-6xl lg:text-[80px] font-bold text-white leading-[1.05] tracking-tight mb-8">
              Decades of <span className="text-[var(--primary-custom)] italic">Excellence</span> <br /> in Litigation.
            </motion.h1>

            <motion.p variants={fadeUpBlur} className="text-white/60 text-[15px] md:text-base max-w-xl leading-relaxed mb-10">
              A premier litigation law firm with a Pan India presence, specializing in Debt Recovery, Consumer Disputes, and Corporate Litigation.
            </motion.p>

            <motion.div variants={fadeUpBlur} className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
              <a href="#contact" className="w-full sm:w-auto bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-full text-sm font-bold flex items-center justify-center gap-3 transition-transform hover:scale-105">
                Book a Consultation
                <ArrowUpRight size={16} />
              </a>
              <a href="#practice-areas" className="w-full sm:w-auto border border-white/10 hover:bg-white/5 text-white px-8 py-4 rounded-full text-sm font-semibold transition-all">
                Explore Expertise
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-white/40">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent"></div>
        </motion.div>
      </section>

      {/* Metrics Bar */}
      <section className="border-y border-white/5 bg-[var(--surface-container)]/30 backdrop-blur-lg py-12 relative z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-white/5"
          >
            {[
              { num: "59+", label: "Years of Legacy" },
              { num: "8", label: "Practice Areas" },
              { num: "9+", label: "Cities Across India" },
              { num: "3", label: "Office Locations" }
            ].map((metric, i) => (
              <motion.div key={i} variants={fadeUpBlur} className="text-center md:px-8">
                <div className="text-4xl md:text-5xl font-light text-white mb-2">{metric.num}</div>
                <div className="text-[10px] text-[var(--primary-custom)] uppercase tracking-[0.15em] font-medium">{metric.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-24 md:py-32 bg-[var(--surface)] relative overflow-hidden" id="about">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUpBlur} className="mb-4">
                <span className="text-[10px] font-bold text-[var(--primary-custom)] tracking-[0.2em] uppercase">The Firm</span>
              </motion.div>
              <motion.h2 variants={fadeUpBlur} className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-8 leading-snug">
                Pioneering the Law Firm Culture Since 1967.
              </motion.h2>
              <motion.div variants={fadeUpBlur} className="space-y-6 text-white/50 text-[15px] leading-relaxed">
                <p>
                  Originally established as 'Kumar & Kumar Advocates', the firm rebranded to 'RL Kumar Advocates & Co' in 2010 and is now known as RLK Legals LLP. We are the very first proper law firm to be set-up in Meerut.
                </p>
                <p>
                  Today, we operate on a Pan India level through our associate offices and our Head Office in Meerut, UP. We are popularly known for our unmatched expertise in Debt Recovery matters, earning a stellar repute across the country.
                </p>
              </motion.div>

              <motion.div variants={fadeUpBlur} className="mt-10">
                <a href="#team" className="inline-flex items-center gap-2 border-b border-white/20 pb-1 text-sm font-medium text-white hover:text-[var(--primary-custom)] hover:border-[var(--primary-custom)] transition-all">
                  Meet the Team <ArrowRight size={14} />
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={scaleUp}
              className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden group"
            >
              <div className="absolute inset-0 bg-[var(--brand-dark)] mix-blend-color z-10 opacity-60 group-hover:opacity-20 transition-opacity duration-700"></div>
              <img src="https://www.rlklegals.com/images/banner.jpg" alt="Legacy" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out" />

              {/* Badge overlay */}
              <div className="absolute bottom-6 right-6 bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-xl z-20 max-w-[200px]">
                <ShieldAlert size={24} className="text-[var(--primary-custom)] mb-3" />
                <div className="text-white text-sm font-semibold leading-tight">Unmatched Debt Recovery</div>
                <div className="text-white/50 text-[11px] mt-1">Leading pan-India advocates</div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-24 md:py-32 bg-[var(--surface-container)] relative" id="practice-areas">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpBlur}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
          >
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold text-[var(--primary-custom)] tracking-[0.2em] uppercase mb-4 block">Expertise</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
                Comprehensive Legal <br className="hidden md:block" /> Practice Areas.
              </h2>
            </div>
            <p className="text-white/50 text-[14px] max-w-sm">
              Delivered by a formidable taskforce that regularly appears before the highest courts and tribunals in India.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              { title: "Debt Recovery", icon: <BadgeCent size={20} />, desc: "Representing Borrowers & Guarantors before DRTs and Appellate Tribunals exclusively." },
              { title: "Corporate Litigation", icon: <Building2 size={20} />, desc: "Handling multifaceted litigation and disputes for leading corporate houses." },
              { title: "Insolvency (IBC)", icon: <FileText size={20} />, desc: "Advising Homebuyers, Financial Creditors, and Corporate Debtors on IBC matters." },
              { title: "Consumer Disputes", icon: <ShieldAlert size={20} />, desc: "Legal solutions for homebuyers, developers, doctors, and hospitals." },
              { title: "Real Estate", icon: <Home size={20} />, desc: "Expertise in property disputes before RERA, High Courts, and the Supreme Court." },
              { title: "Family Disputes", icon: <Briefcase size={20} />, desc: "Advisory on property and family-related civil litigation matters." },
              { title: "Telecom & Media", icon: <Radio size={20} />, desc: "Handling TRAI regulations and disputes before the TDSAT." },
              { title: "Wills & Trusts", icon: <ScrollText size={20} />, desc: "Private client practice, trust formations, and intricate estate planning." }
            ].map((area, index) => (
              <motion.div key={index} variants={fadeUp} className="bg-[var(--surface)] border border-white/5 p-6 md:p-8 rounded-2xl hover:bg-white/5 transition-colors group">
                <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white/70 mb-6 group-hover:bg-[var(--primary-custom)] group-hover:text-black group-hover:border-transparent transition-all">
                  {area.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-3 tracking-tight">{area.title}</h4>
                <p className="text-white/40 text-[13px] leading-relaxed">{area.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Founder & Team Highlights */}
      <section className="py-24 md:py-32 bg-[var(--brand-dark)] relative overflow-hidden" id="founder">
        {/* Subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--surface)]/50 blur-[100px] rounded-full z-0"></div>

        <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUpBlur}
              className="bg-white/5 backdrop-blur-sm border border-white/5 p-10 md:p-14 rounded-3xl"
            >
              <Scale size={28} className="text-[var(--primary-custom)] mb-8" />
              <h3 className="text-2xl font-bold text-white mb-2">Late Prof. Ramji Lal Kumar</h3>
              <p className="text-[11px] text-[var(--primary-custom)] tracking-[0.2em] uppercase font-bold mb-8">The Founder</p>

              <div className="text-white/60 text-[14px] leading-relaxed space-y-4">
                <p>Holding a Doctorate in Civil Laws, Late Professor Ramji Lal Kumar founded the firm in 1967.</p>
                <p>His visionary approach and profound legal acumen laid the indestructible foundation for RLK Legals, pioneering a formal law firm culture that prioritized integrity and client success above all else.</p>
              </div>
            </motion.div>

            <motion.div
              id="team"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUpBlur}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-[var(--surface-container)] to-[var(--surface)] border border-white/5 p-10 md:p-14 rounded-3xl"
            >
              <Building2 size={28} className="text-[var(--primary-custom)] mb-8" />
              <h3 className="text-2xl font-bold text-white mb-2">Our Team</h3>
              <p className="text-[11px] text-[var(--primary-custom)] tracking-[0.2em] uppercase font-bold mb-8">A Formidable Taskforce</p>

              <div className="text-white/60 text-[14px] leading-relaxed space-y-4">
                <p>Our team consists of highly skilled advocates who regularly appear before the highest courts and tribunals in India.</p>
                <p>We combine decades of experience with innovative legal strategies to deliver comprehensive solutions for both corporate entities and individual clients.</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-[var(--surface)]" id="gallery">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpBlur}
            className="mb-12"
          >
            <span className="text-[10px] font-bold text-[var(--primary-custom)] tracking-[0.2em] uppercase mb-4 block">Legacy in Pictures</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Gallery</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
          >
            {galleryImages.map((src, idx) => (
              <motion.div key={idx} variants={fadeUp} className="group relative h-64 md:h-80 bg-[var(--surface-container)] border border-white/5 rounded-2xl overflow-hidden">
                {/* <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
                  <span className="text-white font-medium text-sm tracking-widest uppercase">View</span>
                </div> */}
                <img
                  src={src}
                  alt={`RLK Legals Gallery ${idx + 1}`}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 md:py-32 bg-[var(--surface-container)] relative" id="contact">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={scaleUp}
            className="bg-[var(--surface)] border border-white/5 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-5">

              {/* Info Side */}
              <div className="lg:col-span-2 p-10 md:p-14 bg-[var(--brand-dark)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[var(--primary-custom)]/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>

                <div className="relative z-10">
                  <span className="text-[10px] font-bold text-[var(--primary-custom)] tracking-[0.2em] uppercase mb-4 block">Get in Touch</span>
                  <h3 className="text-3xl font-bold text-white mb-8">Ready to Resolve?</h3>

                  <div className="space-y-8 mt-12">
                    <div className="flex gap-5">
                      <Phone size={20} className="text-[var(--primary-custom)] shrink-0" />
                      <div>
                        <div className="text-[10px] text-white/40 uppercase tracking-[0.1em] font-bold mb-1">Call Us</div>
                        <div className="text-[15px] font-medium text-white mb-1">0121 - 4321999</div>
                        <div className="text-[15px] font-medium text-white">9759322222</div>
                      </div>
                    </div>
                    <div className="flex gap-5">
                      <Mail size={20} className="text-[var(--primary-custom)] shrink-0" />
                      <div>
                        <div className="text-[10px] text-white/40 uppercase tracking-[0.1em] font-bold mb-1">Email Us</div>
                        <div className="text-[15px] font-medium text-white">info@rlklegals.com</div>
                      </div>
                    </div>
                    <div className="flex gap-5">
                      <MapPin size={20} className="text-[var(--primary-custom)] shrink-0" />
                      <div>
                        <div className="text-[10px] text-white/40 uppercase tracking-[0.1em] font-bold mb-1">Head Office</div>
                        <div className="text-[14px] text-white/70 leading-relaxed max-w-[200px]">
                          E-805, Supertech Palm Greens,<br />
                          Near Shopprix Mall, Delhi Road,<br />
                          Meerut, UP
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Side */}
              <div className="lg:col-span-3 p-10 md:p-14">
                <h3 className="text-2xl font-bold text-white mb-8 tracking-tight">Send an Inquiry</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[11px] text-white/40 uppercase tracking-[0.1em] font-bold px-1">Full Name</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-[14px] text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--primary-custom)] focus:bg-white/10 transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] text-white/40 uppercase tracking-[0.1em] font-bold px-1">Phone Number</label>
                      <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-[14px] text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--primary-custom)] focus:bg-white/10 transition-all" placeholder="+91 00000 00000" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] text-white/40 uppercase tracking-[0.1em] font-bold px-1">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-[14px] text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--primary-custom)] focus:bg-white/10 transition-all" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] text-white/40 uppercase tracking-[0.1em] font-bold px-1">Message Details</label>
                    <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-[14px] text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--primary-custom)] focus:bg-white/10 transition-all resize-none" placeholder="How can we assist you?"></textarea>
                  </div>
                  <button className="w-full sm:w-auto bg-white hover:bg-gray-200 text-black px-8 py-4 rounded-xl font-bold text-[13px] uppercase tracking-wide transition-all active:scale-95 mt-2">
                    Submit Request
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--surface)] border-t border-white/5 pt-16 pb-8">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <div className="font-bold text-2xl text-white mb-4 tracking-tight">
              RLK Legals <span className="text-[var(--primary-custom)] text-sm ml-1 uppercase tracking-widest font-semibold">LLP</span>
            </div>
            <p className="text-white/40 text-[13px] leading-relaxed max-w-sm">
              An exclusive litigation law firm operating on Pan India level through its associate offices and Head Office in Meerut, UP.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold text-[15px] mb-6 tracking-tight">Quick Links</h4>
            <ul className="space-y-3 text-white/50 text-[13px]">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#founder" className="hover:text-white transition-colors">Our Founder</a></li>
              <li><a href="#team" className="hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-[15px] mb-6 tracking-tight">Core Practice</h4>
            <ul className="space-y-3 text-white/50 text-[13px]">
              <li><a href="#practice-areas" className="hover:text-white transition-colors">Debt Recovery</a></li>
              <li><a href="#practice-areas" className="hover:text-white transition-colors">Consumer Disputes</a></li>
              <li><a href="#practice-areas" className="hover:text-white transition-colors">Real Estate</a></li>
              <li><a href="#practice-areas" className="hover:text-white transition-colors">Insolvency & Bankruptcy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-[11px] uppercase tracking-widest">
            © 2026 RLK Legals LLP. All rights reserved.
          </p>
          <div className="text-white/30 text-[11px] uppercase tracking-widest flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
