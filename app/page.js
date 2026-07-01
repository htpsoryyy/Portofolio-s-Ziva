// app/page.js
'use client'

import { useState, useEffect } from 'react'
import { FaGithub, FaEnvelope, FaMapMarkerAlt, FaLaptopCode, FaCode, FaInstagram, FaTiktok, FaHome, FaUser, FaProjectDiagram, FaCertificate, FaBars, FaTimes, FaBook, FaUsers, FaTrophy, FaHeart } from 'react-icons/fa'
import { SiNextdotjs, SiTailwindcss, SiJavascript, SiTypescript, SiNodedotjs, SiExpress, SiMysql, SiSupabase, SiFigma, SiReact } from 'react-icons/si'
import { MdSchool, MdWork, MdEmojiEvents } from 'react-icons/md'
import { HiOutlineSparkles } from 'react-icons/hi'

export default function Home() {
  const [activeTab, setActiveTab] = useState('projects')
  const [certFilter, setCertFilter] = useState('All')
  const [isClient, setIsClient] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return null

  const skills = [
    { icon: SiJavascript, label: 'JavaScript' },
    { icon: SiTypescript, label: 'TypeScript' },
    { icon: SiReact, label: 'React' },
    { icon: SiNextdotjs, label: 'Next.js' },
    { icon: SiTailwindcss, label: 'Tailwind' },
    { icon: SiNodedotjs, label: 'Node.js' },
    { icon: SiExpress, label: 'Express.js' },
    { icon: SiMysql, label: 'MySQL' },
    { icon: SiSupabase, label: 'Supabase' },
    { icon: SiFigma, label: 'Figma' },
  ]

  const projects = [
    { 
      title: 'Vipani E-Commerce', 
      desc: 'Responsive e-commerce platform with modern UI.',
      tech: 'HTML, CSS, JavaScript, Tailwind',
      role: 'Frontend Developer',
      image: 'project1.png',
      github: 'https://github.com/htpsoryyy/Vipani'
    },
    { 
      title: 'NARS Makeup Redesign', 
      desc: 'UI/UX redesign for a luxury beauty brand.',
      tech: 'Figma, UI/UX Design',
      role: 'UI/UX Designer',
      image: 'project2.png',
      github: 'https://drive.google.com/file/d/1cqXVG1vmzRGsTZwaX_NnMkYD3d0rk-cr/view?usp=sharing'
    },
    { 
      title: 'School Counseling Service', 
      desc: 'Web app for scheduling counseling sessions.',
      tech: 'JavaScript, Tailwind CSS',
      role: 'Frontend Developer',
      image: 'project3.jpg',
      github: 'https://github.com/htpsoryyy/Layanan-Bimbingan-Konseling'
    },
    { 
      title: 'AspiraKita', 
      desc: 'Community service app with AI-powered complaint system.',
      tech: 'React Native, Express.js, MySQL, Supabase',
      role: 'Full Stack Developer',
      image: 'project4.png',
      github: 'https://github.com/htpsoryyy/Pelayanan-Masyarakat-frontend'
    },
  ]

  const certificates = [
    // Academic
    { 
      title: 'Belajar Dasar Pemrograman Web', 
      type: 'Online Course',
      category: 'Academic',
      date: '2024',
      issuer: 'Dicoding Indonesia',
      image: 'cert1.png'
    },
    { 
      title: 'Sertifikat Nasional', 
      type: 'National Certificate',
      category: 'Academic',
      date: '2025',
      issuer: '-',
      image: 'cert5.jpg'
    },
    // Competition
    { 
      title: 'UI/UX Design Competition', 
      type: 'Competition Participant - ISAC UNAIR',
      category: 'Competition',
      date: '2026',
      issuer: 'Universitas Airlangga',
      image: 'cert2.png'
    },
    { 
      title: 'Kartini\'s Empowerment Symposium', 
      type: 'National Finalist',
      category: 'Competition',
      date: '2026',
      issuer: 'Yayasan Duta Inspirasi Indonesia',
      image: 'cert9.png'
    },
    // Non-Academic
    { 
      title: 'Community Service - Mathematics Tutoring', 
      type: 'Community Service',
      category: 'Non-Academic',
      date: '2024',
      issuer: 'SMK Taruna Bhakti',
      image: 'cert6.png'
    },
    { 
      title: 'Industrial Visit - PT INTI & ITB', 
      type: 'Industrial Visit',
      category: 'Non-Academic',
      date: '2025',
      issuer: 'SMK Taruna Bhakti',
      image: 'cert7.png'
    },
    { 
      title: 'Creator Digital Storyteller', 
      type: 'MAPRES Universitas Padjadjaran',
      category: 'Non-Academic',
      date: '2026',
      issuer: 'Ibnu Sina Foundation',
      image: 'cert10.png'
    },
    { 
      title: 'Project Officer - Bersatu Lawan Bullying', 
      type: 'Project Officer',
      category: 'Non-Academic',
      date: '2026',
      issuer: 'Madrek / Ibnu Sina Foundation',
      image: 'cert11.png'
    },
    { 
      title: 'Relawan Edukasi Anti Perundungan', 
      type: 'Volunteer - Anti Bullying Campaign',
      category: 'Non-Academic',
      date: '2026',
      issuer: 'Bersatu Melawan Bully',
      image: 'cert12.png'
    },
  ]

  const filteredCertificates = certFilter === 'All' 
    ? certificates 
    : certificates.filter(c => c.category === certFilter)

  const socials = [
    { icon: FaInstagram, label: 'Instagram', url: 'https://www.instagram.com/htps.oryyy', color: 'hover:text-pink-500' },
    { icon: FaTiktok, label: 'TikTok', url: 'https://www.tiktok.com/@meowwrryy', color: 'hover:text-gray-800' },
    { icon: FaGithub, label: 'GitHub', url: 'https://github.com/htpsoryyy', color: 'hover:text-gray-800' },
  ]

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
  ]

  const scrollToSection = (section) => {
    setActiveSection(section)
    setMobileMenuOpen(false)
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const getCategoryColor = (category) => {
    switch(category) {
      case 'Academic': return 'border-blue-200 bg-blue-50/50'
      case 'Competition': return 'border-yellow-200 bg-yellow-50/50'
      case 'Non-Academic': return 'border-pink-200 bg-pink-50/50'
      default: return 'border-purple-200 bg-purple-50/50'
    }
  }

  const getFilterButtonColor = (filter) => {
    switch(filter) {
      case 'Academic': return 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
      case 'Competition': return 'border-yellow-200 bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
      case 'Non-Academic': return 'border-pink-200 bg-pink-50 text-pink-700 hover:bg-pink-100'
      default: return 'border-[#f0c5d4] bg-white/50 text-[#604734] hover:bg-white'
    }
  }

  return (
    <div className="min-h-screen">
      
      {/* NAVBAR */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
        <div className="bg-white/80 backdrop-blur-md rounded-full shadow-lg px-6 py-2 md:py-3 flex items-center justify-between border border-[#f0c5d4]/20">
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-[#604734] font-bold text-base md:text-lg tracking-tight">Ziva</span>
            <span className="text-[#f0c5d4] text-lg md:text-xl">✦</span>
          </div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition relative py-1 ${
                  activeSection === item.id ? 'text-[#604734]' : 'text-[#604734]/50 hover:text-[#604734]'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#604734] rounded-full"></span>
                )}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#604734] text-xl p-2 hover:bg-[#f0c5d4]/20 rounded-full transition"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-2 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-3 flex flex-col gap-1 border border-[#f0c5d4]/20">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-3 rounded-full text-sm font-medium transition text-left ${
                  activeSection === item.id ? 'bg-[#604734] text-[#fcf7d9] shadow-md' : 'text-[#604734]/60 hover:bg-[#f0c5d4]/20'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* MAIN CONTENT */}
      <div className="pt-24 pb-6 px-4">
        <div className="container mx-auto max-w-5xl">
          
          {/* HOME / HERO */}
          <section id="home" className="glass rounded-3xl p-8 md:p-10 mb-8 shadow-xl animate-fade-up">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative flex-shrink-0">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/50 p-1 shadow-xl overflow-hidden">
                  <img 
                    src="/profile.jpg"
                    alt="Ziva"
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => {
                      e.target.src = 'https://ui-avatars.com/api/?name=Oryza+Sativa+Putri&size=160&background=f0c5d4&color=604734&bold=true&font-size=0.5'
                    }}
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-[#604734] text-[#fcf7d9] text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  Ziva
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl md:text-4xl font-bold text-[#604734]">
                  Oryza Sativa Putri
                </h1>
                <p className="text-lg text-[#604734]/70 font-medium mt-1 flex items-center gap-2 justify-center md:justify-start">
                  <HiOutlineSparkles className="text-[#604734]/50" /> Ziva
                </p>
                <p className="text-[#604734]/50 text-sm flex items-center gap-2 justify-center md:justify-start mt-1">
                  <FaMapMarkerAlt className="text-[#604734]/40" /> Depok, Indonesia
                </p>
                <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                  <a href="mailto:oryzasativaputri2@gmail.com" className="flex items-center gap-2 bg-white/70 hover:bg-white px-4 py-2 rounded-xl text-[#604734] transition text-sm shadow-sm">
                    <FaEnvelope /> Email
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ABOUT */}
          <section id="about" className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2 glass rounded-3xl p-8 shadow-xl animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-xl font-bold text-[#604734] mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#f0c5d4] flex items-center justify-center text-[#604734] text-xs">✦</span>
                About Me
              </h2>
              <p className="text-[#604734]/70 leading-relaxed">
                Hi! I'm Ziva, a Computer Software Engineering student at SMK Taruna Bhakti. 
                I love technology, design, and building things that are both useful and beautiful.
              </p>
              
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/50 rounded-xl p-4 border border-[#f0c5d4]/20">
                  <h4 className="font-semibold text-[#604734] text-sm flex items-center gap-2">
                    <MdSchool className="text-[#604734]" /> At School
                  </h4>
                  <ul className="text-xs text-[#604734]/60 mt-2 space-y-1 list-disc list-inside">
                    <li>Computer Software Engineering Student</li>
                    <li>Working on tech projects</li>
                    <li>Industrial visit participant</li>
                  </ul>
                </div>
                <div className="bg-white/50 rounded-xl p-4 border border-[#f0c5d4]/20">
                  <h4 className="font-semibold text-[#604734] text-sm flex items-center gap-2">
                    <FaUsers className="text-[#604734]" /> Outside School
                  </h4>
                  <ul className="text-xs text-[#604734]/60 mt-2 space-y-1 list-disc list-inside">
                    <li>UI/UX Design Competition</li>
                    <li>Womenspirasi Summit - National Finalist</li>
                    <li>Anti-bullying volunteer</li>
                    <li>Math tutoring volunteer</li>
                  </ul>
                </div>
              </div>

              <p className="text-[#604734] font-medium mt-4 text-sm border-l-4 border-[#f0c5d4] pl-4">
                "Keep learning, keep creating, and never stop growing."
              </p>
            </div>

            <div className="glass rounded-3xl p-8 shadow-xl animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-lg font-bold text-[#604734] mb-4 flex items-center gap-2">
                <MdSchool className="text-[#604734] text-2xl" /> Education
              </h3>
              <div className="space-y-1">
                <p className="font-semibold text-[#604734]">Computer Software Engineering</p>
                <p className="text-[#604734]/60 text-sm">SMK Taruna Bhakti</p>
                <p className="text-[#604734]/40 text-xs">2024 - present</p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#f0c5d4]/20">
                <p className="text-xs text-[#604734]/50">📍 Depok, Indonesia</p>
              </div>
            </div>
          </section>

          {/* SKILLS */}
          <section className="glass rounded-3xl p-8 mb-8 shadow-xl animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-xl font-bold text-[#604734] mb-5 flex items-center gap-2">
              <FaCode className="text-[#604734]" /> Skills & Tools
            </h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <div key={index} className="bg-white/60 hover:bg-white rounded-xl px-4 py-2 border border-white/30 transition hover:shadow-md cursor-default flex items-center gap-2">
                  <skill.icon className="text-[#604734]/70" />
                  <span className="text-xs font-medium text-[#604734]/60">{skill.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects" className="mb-8 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="glass rounded-3xl p-8 shadow-xl">
              <h2 className="text-xl font-bold text-[#604734] mb-6 flex items-center gap-2">
                <MdWork className="text-[#604734] text-2xl" /> Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                  <div key={index} className="bg-white/70 rounded-2xl overflow-hidden border border-white/30 hover:shadow-xl transition hover:-translate-y-1">
                    <div className="w-full h-48 bg-[#f0c5d4]/30 relative overflow-hidden">
                      <img 
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x200/f0c5d4/604734?text=' + project.title
                        }}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-[#604734]">{project.title}</h3>
                      <p className="text-sm text-[#604734]/60 mt-1">{project.desc}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="bg-[#f0c5d4]/30 text-[#604734] text-xs px-3 py-1 rounded-full">{project.role}</span>
                      </div>
                      <p className="text-xs text-[#604734]/40 mt-2">{project.tech}</p>
                      <div className="mt-4">
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#604734] hover:bg-[#4d3829] text-white text-sm px-4 py-2 rounded-xl transition"
                        >
                          <FaGithub /> GitHub
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CERTIFICATES */}
          <section id="certificates" className="animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <div className="glass rounded-3xl p-8 shadow-xl">
              <h2 className="text-xl font-bold text-[#604734] mb-6 flex items-center gap-2">
                <MdEmojiEvents className="text-[#604734] text-2xl" /> Certificates
                <span className="text-sm font-normal text-[#604734]/40 ml-2">({certificates.length})</span>
              </h2>

              <div className="flex flex-wrap gap-2 mb-6">
                {['All', 'Academic', 'Competition', 'Non-Academic'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setCertFilter(filter)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition border ${
                      certFilter === filter 
                        ? `bg-[#604734] text-[#fcf7d9] border-[#604734] shadow-md` 
                        : `${getFilterButtonColor(filter)} border`
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCertificates.map((cert, index) => (
                  <div key={index} className={`bg-white/70 rounded-2xl overflow-hidden border ${getCategoryColor(cert.category)} hover:shadow-xl transition hover:-translate-y-1`}>
                    <div className="p-4">
                      <div className="w-full h-44 rounded-xl bg-[#f0c5d4]/20 overflow-hidden border border-white/50 mb-3">
                        <img 
                          src={cert.image}
                          alt={cert.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x200/f0c5d4/604734?text=Certificate'
                          }}
                        />
                      </div>
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-[#604734] text-sm line-clamp-2">{cert.title}</h4>
                            <p className="text-xs text-[#604734]/60 mt-0.5 truncate">{cert.type}</p>
                            <p className="text-xs text-[#604734]/40 mt-0.5 truncate">{cert.issuer}</p>
                            <p className="text-xs text-[#604734]/30">{cert.date}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium flex-shrink-0 ${
                            cert.category === 'Academic' ? 'bg-blue-100 text-blue-700' :
                            cert.category === 'Competition' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-pink-100 text-pink-700'
                          }`}>
                            {cert.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredCertificates.length === 0 && (
                <div className="text-center py-8 text-[#604734]/40">
                  No certificates in this category.
                </div>
              )}
            </div>
          </section>

          {/* SOCIAL MEDIA */}
          <div className="glass rounded-3xl p-6 mt-8 shadow-xl animate-fade-up" style={{ animationDelay: '0.6s' }}>
            <h3 className="text-center text-sm font-medium text-[#604734]/70 mb-4">Connect with me ✨</h3>
            <div className="flex justify-center gap-8">
              {socials.map((social, index) => (
                <a 
                  key={index}
                  href={social.url}
                  className={`text-[#604734]/50 ${social.color} transition text-3xl hover:scale-110`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <footer className="text-center py-8 mt-4">
            <p className="text-[#604734]/40 text-sm flex items-center justify-center gap-1">
              Made with <FaHeart className="text-[#f0c5d4] text-xs" /> by Ziva
            </p>
            <p className="text-[#604734]/30 text-xs mt-1">2026 • Stay curious, stay creative ✨</p>
          </footer>
        </div>
      </div>
    </div>
  )
}