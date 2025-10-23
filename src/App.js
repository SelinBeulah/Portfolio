import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code, Database, Server, Layout, Download } from 'lucide-react';
// import emailjs from '@emailjs/browser';
import { GiStairsGoal } from "react-icons/gi";
import resumePDF from './assets/SelinBeulah_7mnths_Intern.pdf';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  // const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // alert('Message sent! (This is a demo)');
    setFormData({ name: '', email: '', message: '' });
  };

  const projects = [
    {
      title: "Customer Relationship Management",
      description: "Designed and developed a CRM web application using the MERN stack that enables efficient customer data management, integrated billing generation, Implemented secure login, dynamic dashboards, and invoice PDF export features.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
      
    },
    {
      title: "Food Management System",
      description: "A Food Ordering Web Application developed using the MERN stack that allows users to browse, order, and manage food items online. The application features user authentication, menu browsing, cart management,and admin panel for managing food items and orders.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
      
    },
    {
      title: "CNG Products Website",
      description: "Developed and designed a responsive website interface for a company dealing with CNG products and services.I created reusable components, ensured cross-browser compatibility, and optimized the layouts for performance and responsiveness across devices, delivering a professional front-end design aligned with industry standards.",
      tech: ["React.js", "HTML5", "CSS3", "Bootstrap"],
    
    }
  ];

  const technicalSkills = {
    frontend: ["React.js", "HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap"],
    backend: ["Node.js", "Express.js", "RESTful APIs"],
    database: ["MongoDB", "Schema Design"],
    tools: ["Git", "GitHub", "VS Code"]
  };

  const experience = {
    role: "MERN Stack Developer - Intern",
    company: "Kitkat Software Technologies",
    location: "Coimbatore",
    duration: "Feb 2025 - Aug 2025",
    responsibilities: [
      "Built scalable MERN stack applications with optimized code for high performance and reliability",
      "Designed responsive user interfaces using React, Bootstrap, and CSS for seamless cross-device experience",
      "Integrated RESTful APIs and real-time data streaming for dynamic dashboards and product showcases",
      "Collaborated with a team using Git version control to manage code and ensure smooth project workflow.",
      "Implemented form validation, authentication, and CRUD operations, enhancing application usability and security."
    ]
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold">
  <a href="#home" className="flex items-center gap-1 text-white transition-colors">
  <GiStairsGoal className="text-2xl" id='stair' /> &nbsp;
    <span>Portfolio</span>
    
  </a>
</div>

            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-black border-t border-gray-800">
            <div className="px-4 py-4 space-y-3">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-300 hover:text-purple-400 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
            <br />
              <p className="text-lg text-gray-300">Hello, It's Me</p>
              <h1 className="text-5xl md:text-6xl font-bold">
                Selin Beulah
              </h1>
              <p className="text-2xl md:text-3xl">
                And I'm a <span className="text-purple-400 font-semibold">MERN Stack Developer</span>
              </p>
              <p className="text-gray-300 leading-relaxed max-w-xl">
              Enthusiastic and detail-oriented MERN Stack Developer with strong knowledge of MongoDB, Express.js, React.js, and Node.js. Passionate about translating ideas into clean, efficient code and delivering seamless user experiences. A quick learner and dedicated team player eager to contribute to innovative software solutions and continuously enhance technical expertise in a dynamic environment.
              </p>
              
              <div className="flex gap-4 pt-4">
                <a href="https://github.com/SelinBeulah" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border-2 border-purple-400 flex items-center justify-center hover:bg-purple-400 hover:text-black transition-all">
                  <Github size={20} />
                </a>
                <a href="https://linkedin.com/in/selin-beulah-565a05283/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border-2 border-purple-400 flex items-center justify-center hover:bg-purple-400 hover:text-black transition-all">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:selinbeulah01@gmail.com" className="w-12 h-12 rounded-full border-2 border-purple-400 flex items-center justify-center hover:bg-purple-400 hover:text-black transition-all">
                  <Mail size={20} />
                </a>
              </div>

              <div className="pt-4">
                <a href="#about" className="inline-block bg-purple-500 text-white px-8 py-3 rounded-full hover:bg-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  More About Me
                </a>
              </div>
            </div>

           
            <div className="relative justify-center hidden md:flex">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full filter blur-2xl opacity-50 animate-pulse"></div>
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-500 shadow-2xl shadow-purple-500/50">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20"></div>
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-full h-full bg-purple-400/20 flex items-center justify-center text-6xl font-bold text-purple-400">
                    <img
        src={require("./Img/Selin.jpeg")}
        alt="Selin Beulah"
        className="w-full h-full object-cover"
      />
                    </div>
                  </div>
                </div>
                <div className="absolute -inset-4 rounded-full border-2 border-purple-500/30 animate-spin-slow"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            About <span className="text-purple-400">Me</span>
          </h2>
          
        <div className="max-w-5xl mx-auto mt-12 space-y-8">
  <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto px-4">
    I'm Selin Beulah, a dedicated MERN Stack Developer with a strong enthusiasm for creating dynamic and responsive web applications. I have a solid understanding of MongoDB, Express.js, React.js, and Node.js, along with experience using modern front-end tools like Bootstrap. Skilled in building responsive, user-friendly, and scalable web applications using modern JavaScript (ES6+) and RESTful APIs. I'm passionate about writing clean, maintainable code and love turning ideas into smooth.
  </p>

          
            <div className="flex justify-center py-8">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-purple-500/50 shadow-2xl">
                <div className="w-full h-full bg-purple-400/20 flex items-center justify-center text-6xl font-bold text-purple-400">
                <img
        src={require("./Img/Selin.jpeg")}
        alt="Selin Beulah"
        className="w-full h-full object-cover"
      />
                </div>
              </div>
            </div>

           <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto px-4">
    With 7 months of internship experience in MERN Stack, I've worked on projects that involved building interactive interfaces, managing APIs, and handling data flow between the client and server. This experience not only strengthened my technical skills but also enhanced my ability to adapt, collaborate, and think creatively to solve challenges. I'm now eager to take on new opportunities where I can continue learning, contribute to meaningful projects, and grow as a professional developer.
  </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6 max-w-md mx-auto">
              <div className="text-center">
                <p className="text-purple-400 text-3xl font-bold">3+</p>
                <p className="text-gray-400">Projects Completed</p>
              </div>
              <div className="text-center">
                <p className="text-purple-400 text-3xl font-bold">7 months</p>
                <p className="text-gray-400">Internship Experience</p>
              </div>
            </div>

            <div className="pt-4 text-center">
              <a href="#contact" className="inline-block bg-purple-500 text-white px-8 py-3 rounded-full hover:bg-purple-600 transition-all duration-300">
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="py-20 border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Professional <span className="text-purple-400">Experience</span>
          </h2>
          <div className="max-w-4xl mx-auto bg-gray-900/50 border border-gray-800 rounded-xl p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">{experience.role}</h3>
                <p className="text-purple-400 text-lg mt-1">{experience.company}</p>
              </div>
              <div className="text-gray-400 mt-2 md:mt-0 md:text-right">
                <p>{experience.duration}</p>
                <p>{experience.location}</p>
              </div>
            </div>
            <div className="space-y-3 mt-6">
              {experience.responsibilities.map((resp, index) => (
                <div key={index} className="flex gap-3">
                  <div className="text-purple-400 mt-1.5">•</div>
                  <p className="text-gray-300 leading-relaxed">{resp}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-12">
            <h3 className="text-2xl font-bold mb-6 text-center">Education & <span className="text-purple-400">Certifications</span></h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                <h4 className="text-xl font-bold mb-2">Master of Business Administration</h4>
                <p className="text-purple-400">PET Engineering College</p>
                <p className="text-gray-400 text-sm mt-1">Anna University | 2022 - 2024</p>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                <h4 className="text-xl font-bold mb-2">Bachelor of Commerce</h4>
                <p className="text-purple-400">SCOTT Christian College</p>
                <p className="text-gray-400 text-sm mt-1">Manonmaniam Sundaranar University | 2019 - 2022</p>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                <h4 className="text-xl font-bold mb-2">MERN Stack Development Certification</h4>
                <p className="text-purple-400">Kitkat Software Technologies</p>
                <p className="text-gray-400 text-sm mt-1">Completed Feb - August 2025</p>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                <h4 className="text-xl font-bold mb-2">Full Stack Development Certification</h4>
                <p className="text-purple-400">Zenecks InfoTech</p>
                <p className="text-gray-400 text-sm mt-1">Completed Feb - April 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Featured <span className="text-purple-400">Projects</span>
          </h2>
          <p className="text-center text-gray-400 mb-12">Most recent work</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
              >
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-purple-900/30 px-3 py-1 rounded-full text-xs border border-purple-500/30 text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {/* <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm"
                >
                  View Project <ExternalLink size={14} />
                </a> */}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Technical <span className="text-purple-400">Skills</span>
          </h2>
          <p className="text-center text-gray-400 mb-12"></p>
          
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-purple-500/30 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-900/30 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Code className="text-purple-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold">Frontend</h3>
              </div>
              <div className="space-y-3">
                {technicalSkills.frontend.map((skill, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-300 bg-black/30 p-3 rounded-lg">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-purple-500/30 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-900/30 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Server className="text-purple-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold">Backend</h3>
              </div>
              <div className="space-y-3">
                {technicalSkills.backend.map((skill, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-300 bg-black/30 p-3 rounded-lg">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-purple-500/30 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-900/30 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Database className="text-purple-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold">Database</h3>
              </div>
              <div className="space-y-3">
                {technicalSkills.database.map((skill, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-300 bg-black/30 p-3 rounded-lg">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-purple-500/30 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-900/30 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Layout className="text-purple-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold">Tools</h3>
              </div>
              <div className="space-y-3">
                {technicalSkills.tools.map((skill, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-300 bg-black/30 p-3 rounded-lg">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 border-t border-gray-800 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Get In <span className="text-purple-400">Touch</span>
          </h2>
          <p className="text-center text-gray-400 mb-12">Contact me</p>
          
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Name</label>
                <input
                  type="text"
                  className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors text-white"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Email</label>
                <input
                  type="email"
                  className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors text-white"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Message</label>
                <textarea
                  rows={5}
                  className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors resize-none text-white"
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button
                onClick={handleSubmit}
                className="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-105 font-medium shadow-lg shadow-purple-500/30"
              >
                Send Message
              </button>
            </div>
          </div>

          {/* Social Icons with Download PDF */}
          <div className="flex justify-center gap-6 mt-12">
            <a href="https://github.com/SelinBeulah" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border-2 border-purple-400 flex items-center justify-center hover:bg-purple-400 hover:text-black transition-all">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/selin-beulah-565a05283/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border-2 border-purple-400 flex items-center justify-center hover:bg-purple-400 hover:text-black transition-all">
              <Linkedin size={20} />
            </a>
            <a href="mailto:selinbeulah01@gmail.com" className="w-12 h-12 rounded-full border-2 border-purple-400 flex items-center justify-center hover:bg-purple-400 hover:text-black transition-all">
              <Mail size={20} />
            </a>
            <a 
  href={resumePDF} 
  download="SelinBeulah_7mnths_Intern_Resume.pdf" 
  className="w-12 h-12 rounded-full border-2 border-purple-400 flex items-center justify-center hover:bg-purple-400 hover:text-black transition-all" 
  title="Download Resume"
>
  <Download size={20} />
</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-8 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>&copy; 2025 Selin Beulah All rights reserved.</p>
        </div>
      </footer>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}