import { useState, useMemo, useEffect } from 'react'

/** Screenshots: add ai.png, construct.png, farm.png (or .jpg / .webp) under src/assets/projects/ — or src/images/ */
const projectScreenshots = import.meta.glob('./assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

const legacyScreenshots = import.meta.glob('./images/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

function urlForProjectSlug(slug) {
  const extensions = ['png', 'jpg', 'jpeg', 'webp']
  for (const ext of extensions) {
    const assetsKey = `./assets/projects/${slug}.${ext}`
    if (assetsKey in projectScreenshots) return projectScreenshots[assetsKey]
    const imagesKey = `./images/${slug}.${ext}`
    if (imagesKey in legacyScreenshots) return legacyScreenshots[imagesKey]
  }
  return null
}

function ProjectScreenshot({ slug, placeholder, alt, className }) {
  const bundled = urlForProjectSlug(slug)
  const [src, setSrc] = useState(bundled ?? placeholder)

  useEffect(() => {
    setSrc(bundled ?? placeholder)
  }, [slug, bundled, placeholder])

  return (
    <img
      src={src}
      alt={alt}
      width={800}
      height={450}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => setSrc(placeholder)}
    />
  )
}

const SOCIAL_LINKS = {
  github: 'https://github.com',
  linkedin: 'https://www.linkedin.com',
  twitter: 'https://twitter.com',
  instagram: 'https://instagram.com',
}

function App() {
  // Navbar state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Sample data for your portfolio
  
  const skills = [
    {
      category: "Frontend",
      items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "JavaScript", "HTML/CSS"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "Python", "Django", "FastAPI", "PostgreSQL", "MongoDB"]
    },
    {
      category: "DevOps & Tools",
      items: ["Git", "Docker", "AWS", "CI/CD", "Webpack", "Vite"]
    },
    {
      category: "AI & Machine Learning",
      items: ["TensorFlow", "PyTorch", "Scikit-learn", "NLP", "Computer Vision", "Data Analysis"]
    }
  ];

  const projects = [
    {
      title: "AI-Powered Task Manager",
      description: "A task management application that uses AI to prioritize and categorize tasks based on user patterns.",
      technologies: ["React", "Node.js", "MongoDB", "TensorFlow.js"],
      imageSlug: "ai",
      placeholder: "/images/ai.svg",
    },
    {
      title: "Construction Company Website",
      description: "A responsive website for a construction company showcasing their services, projects, and company information with an easy-to-use contact system.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP"],
      imageSlug: "construct",
      placeholder: "/images/construct.svg",
    },
    {
      title: "Farm Management Website",
      description: "A comprehensive website for farm management that helps track crops, livestock with user-friendly dashboards.",
      technologies: ["React", "Node.js", "MongoDB", "Chart.js"],
      imageSlug: "farm",
      placeholder: "/images/farm.svg",
    }
  ];

  const experiences = [
    {
      title: "Freelance Developer",
      company: "Self-employed",
      period: "2022 - Present",
      description: "Designed and developed websites and applications for various clients. Worked on projects including e-commerce platforms, business websites, and custom web applications using modern technologies like React, Node.js, and Python."
    }
  ];

  const stars = useMemo(
    () =>
      Array.from({ length: 96 }).map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 5 + 2,
        delay: Math.random() * 5,
        duration: Math.random() * 3 + 2,
      })),
    []
  )

  // Add this state near the top of your App component, with the other state variables
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    submitting: false,
    error: null
  });

  // Add this function after your state definitions
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitted: false, submitting: true, error: null });
    
    const form = e.target;
    const data = new FormData(form);
    
    try {
      const response = await fetch('https://formspree.io/f/mqapvqkp', {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setFormStatus({ submitted: true, submitting: false, error: null });
        form.reset();
      } else {
        const json = await response.json();
        setFormStatus({ 
          submitted: false, 
          submitting: false, 
          error: json.error || 'Something went wrong. Please try again.'
        });
      }
    } catch {
      setFormStatus({ 
        submitted: false, 
        submitting: false, 
        error: 'Network error. Please check your connection and try again.'
      });
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Galaxy behind content; stars painted above the gradient so they stay visible */}
      <div className="fixed inset-0 overflow-hidden z-0 pointer-events-none" aria-hidden="true">
        <div className="galaxy absolute inset-0 opacity-70"></div>
        <div className="stars-container absolute inset-0 z-[1]">
          {stars.map((star, index) => (
            <div 
              key={index}
              className="star"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: `${star.delay}s`,
                animationDuration: `${star.duration}s`
              }}
            ></div>
          ))}
        </div>
      </div>
      
      {/* Existing content with increased z-index */}
      <div className="relative z-10">
      {/* Navbar */}
        <header className="fixed w-full z-50 bg-primary/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <a href="#hero" className="text-xl font-bold text-light">O_<span className="text-gray-400">Oluwadamilare</span></a>
          
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-400 hover:text-light transition">About</a>
            <a href="#skills" className="text-gray-400 hover:text-light transition">Skills</a>
            <a href="#projects" className="text-gray-400 hover:text-light transition">Projects</a>
            <a href="#experience" className="text-gray-400 hover:text-light transition">Experience</a>
            <a href="#contact" className="text-gray-400 hover:text-light transition">Contact</a>
          </div>
          
          <button 
            className="md:hidden text-gray-400 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden px-4 pt-2 pb-4 bg-primary border-b border-gray-800">
            <a href="#about" className="block py-2 text-gray-400 hover:text-light">About</a>
            <a href="#skills" className="block py-2 text-gray-400 hover:text-light">Skills</a>
            <a href="#projects" className="block py-2 text-gray-400 hover:text-light">Projects</a>
            <a href="#experience" className="block py-2 text-gray-400 hover:text-light">Experience</a>
            <a href="#contact" className="block py-2 text-gray-400 hover:text-light">Contact</a>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="hero" className="pt-24 pb-20 md:pt-40 md:pb-32 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                  <span className="text-gray-400">Hello, I'm a</span> <br />
                  <span className="text-light">Fullstack Developer,</span> <br />
                  <span className="text-gray-500">Software Engineer &</span> <br />
                  <span className="text-gray-600">AI Enthusiast</span>
                </h1>
                <p className="text-gray-400 mb-8 text-lg">
                  I build exceptional digital experiences with modern technologies
                </p>
                <div className="flex gap-4">
                  <a 
                    href="#contact" 
                    className="px-6 py-3 bg-gray-700 text-light rounded hover:bg-gray-600 transition"
                  >
                    Contact Me
                  </a>
                  <a 
                    href="#projects" 
                    className="px-6 py-3 border border-gray-700 text-gray-400 rounded hover:border-gray-500 hover:text-light transition"
                  >
                    View Projects
                  </a>
                </div>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="relative">
                  <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                    <span className="text-6xl">👨‍💻</span>
                  </div>
                    <div className="absolute -bottom-4 -right-4 bg-gray-800 rounded-full px-4 py-2 border border-gray-700 flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-light">Available for new projects</span>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-24 py-20 px-4 bg-secondary">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center">
              <span className="text-gray-400">About</span> <span className="text-light">Me</span>
            </h2>
            
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="flex-1">
                <p className="text-gray-300 mb-4">
                  I'm a passionate fullstack developer with expertise in both frontend and backend technologies. With a strong foundation in software engineering principles and a keen interest in AI and machine learning, I build scalable, maintainable, and user-friendly applications.
                </p>
                <p className="text-gray-300 mb-4">
                  My journey in tech started with a curiosity about how digital products work under the hood. This curiosity has evolved into a career where I continuously learn and apply new technologies to solve complex problems.
                </p>
                <p className="text-gray-300">
                  When I'm not coding, you can find me exploring the latest tech trends, contributing to open-source projects, or experimenting with AI models to enhance user experiences.
                </p>
              </div>
              
              <div className="flex-1 bg-gray-800 p-6 rounded-md border border-gray-700">
                <h3 className="text-xl font-semibold mb-4 text-gray-300">Quick Facts</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400">▹</span>
                    <span className="text-gray-400">Over 4 years of experience in web development</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400">▹</span>
                    <span className="text-gray-400">Specialized in React, Node.js, and Python</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400">▹</span>
                    <span className="text-gray-400">Worked with AI frameworks like TensorFlow and PyTorch</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400">▹</span>
                    <span className="text-gray-400">Delivered 20+ successful projects for various clients</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400">▹</span>
                    <span className="text-gray-400">Constantly learning and adapting to new technologies</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-24 py-20 px-4 bg-primary">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center">
              <span className="text-gray-400">My</span> <span className="text-light">Skills</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skills.map((skillGroup, index) => (
                <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-md p-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-300">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-3">
                    {skillGroup.items.map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-24 py-20 px-4 bg-secondary">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center">
              <span className="text-gray-400">My</span> <span className="text-light">Projects</span>
            </h2>
            
            <div className="space-y-16">
              {projects.map((project, index) => (
                <div 
                  key={index} 
                  className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8`}
                >
                  <div className="flex-1">
                    <ProjectScreenshot
                      slug={project.imageSlug}
                      placeholder={project.placeholder}
                      alt={project.title}
                      className="w-full h-auto rounded-md border border-gray-700 shadow-lg aspect-[800/450] object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-2xl font-semibold mb-3 text-light">{project.title}</h3>
                    <p className="text-gray-400 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, idx) => (
                        <span 
                          key={idx} 
                          className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <a 
                href="#projects" 
                className="inline-block px-6 py-3 border border-gray-700 text-gray-400 rounded hover:border-gray-500 hover:text-light transition"
              >
                View All Projects
              </a>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="scroll-mt-24 py-20 px-4 bg-primary">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center">
              <span className="text-gray-400">Work</span> <span className="text-light">Experience</span>
            </h2>
            
            <div className="relative border-l border-gray-700 pl-8 ml-4">
              {experiences.map((exp, index) => (
                <div key={index} className="mb-12 relative">
                  <div className="absolute -left-12 w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center border-4 border-primary">
                    <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-light">{exp.title}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-gray-400">{exp.company}</span>
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-500">{exp.period}</span>
                  </div>
                  <p className="text-gray-400">{exp.description}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <a 
                href="mailto:o_oluwadamilare@outlook.com?subject=Resume%20request&body=Hi%2C%20I%27d%20like%20to%20request%20your%20resume."
                className="inline-block px-6 py-3 border border-gray-700 text-gray-400 rounded hover:border-gray-500 hover:text-light transition"
              >
                Request Resume
              </a>
            </div>
          </div>
        </section>

        {/* Recently Used Technologies Section */}
        <section id="recent-tech" className="scroll-mt-24 py-20 px-4 bg-secondary">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center">
              <span className="text-gray-400">Recently Used</span> <span className="text-light">Technologies</span>
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {/* Python */}
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col items-center text-center">
                <svg className="w-12 h-12 mb-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05 z m-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09 z m13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07l.01-.13.04-.25.1-.3.16-.33.25-.34.34-.34.45-.33.59-.3.73-.26.9-.2 1.07-.14 1.26-.05 1.27.04 1.07.14 z m-2.49 6.08l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08 z m-3.97 9.96l-.3.13-.26.19-.2.24-.14.28-.07.29-.01.28.06.28.12.27.19.24.25.19.29.13.33.06.33-.06.29-.13.25-.19.18-.24.12-.27.06-.28-.01-.28-.07-.29-.14-.28-.2-.24-.26-.19-.29-.13-.33-.06-.33.06z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-300">Python</h3>
                <p className="text-gray-400 mt-2">Programming Language</p>
              </div>

              {/* OpenAI */}
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col items-center text-center">
                <svg className="w-12 h-12 mb-4 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729 z m-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944 z m-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872 z m16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667 z m2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813 z m1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.5094-2.6067-1.4998z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-300">OpenAI</h3>
                <p className="text-gray-400 mt-2">AI Services</p>
              </div>

              {/* Azure */}
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col items-center text-center">
                <svg className="w-12 h-12 mb-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5.483 21.3H24L14.025 4.013l-3.038 8.347 5.836 6.938L5.483 21.3zM13.23 2.7L6.105 8.677 0 19.253h5.505l7.725-16.553z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-300">Azure</h3>
                <p className="text-gray-400 mt-2">Cloud Platform</p>
              </div>

              {/* .NET */}
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col items-center text-center">
                <svg className="w-12 h-12 mb-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 8.77h-2.468v7.565h-1.425V8.77h-2.462V7.53H24 z m-6.852 7.565h-4.821V7.53h4.63v1.24h-3.205v2.494h2.953v1.234h-2.953v2.604h3.396 z m-6.708 0H8.882L4.78 9.863a2.896 2.896 0 0 1-.258-.51h-.036c.032.189.048.592.048 1.21v5.772H3.157V7.53h1.659l3.965 6.32c.167.261.275.442.323.54h.024c-.04-.233-.06-.629-.06-1.185V7.529h1.372 z m-8.703-.693a.868.868 0 0 1-.57-.204.705.705 0 0 1-.241-.555.705.705 0 0 1 .241-.56.869.869 0 0 1 .57-.199.834.834 0 0 1 .57.205.705.705 0 0 1 .241.554.705.705 0 0 1-.241.555.869.869 0 0 1-.57.204" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-300">.NET</h3>
                <p className="text-gray-400 mt-2">Framework</p>
              </div>

              {/* React */}
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col items-center text-center">
                <svg className="w-12 h-12 mb-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236 z m2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278 z m-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447-2.646-2.604-2.807-2.604-2.476 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494 z m4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098 z m-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386 z m7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146 z m3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964 z m-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494 z m11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18 z m-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54 z m-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438 z m4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-300">React</h3>
                <p className="text-gray-400 mt-2">Frontend Library</p>
              </div>

              {/* Supabase */}
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col items-center text-center">
                <svg className="w-12 h-12 mb-4 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.362 9.354H12V.396a.396.396 0 0 0-.716-.233L2.203 12.424l-.716.873a1.11 1.11 0 0 0 .853 1.826h9.363v8.959a.396.396 0 0 0 .716.233l9.082-12.26.716-.874a1.11 1.11 0 0 0-.853-1.826z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-300">Supabase</h3>
                <p className="text-gray-400 mt-2">Database Platform</p>
              </div>

              {/* Node.js */}
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col items-center text-center">
                <svg className="w-12 h-12 mb-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-300">Node.js</h3>
                <p className="text-gray-400 mt-2">JavaScript Runtime</p>
              </div>

              {/* MongoDB */}
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col items-center text-center">
                <svg className="w-12 h-12 mb-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.05.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218 z m-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-300">MongoDB</h3>
                <p className="text-gray-400 mt-2">NoSQL Database</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-24 py-20 px-4 bg-secondary/50 backdrop-blur-sm relative">
          <div className="container mx-auto max-w-4xl relative z-10">
            <h2 className="text-3xl font-bold mb-6 text-center">
              <span className="text-gray-400">Get In</span> <span className="text-light">Touch</span>
            </h2>
            <p className="text-gray-300 text-center mb-12 max-w-xl mx-auto">
              I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll do my best to get back to you!
            </p>
            
            <div className="bg-gray-800/70 backdrop-blur-sm border border-gray-700 rounded-lg p-8 max-w-2xl mx-auto shadow-xl">
              {formStatus.submitted ? (
                <div className="text-center py-10">
                  <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <h3 className="text-2xl font-semibold text-gray-300 mb-2">Thank You!</h3>
                  <p className="text-gray-400 mb-6">Your message has been sent successfully.</p>
                  <button 
                    onClick={() => setFormStatus({submitted: false, submitting: false, error: null})}
                    className="px-6 py-3 bg-gray-700 text-light rounded hover:bg-gray-600 transition"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-400 mb-2">Name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name" 
                        className="w-full px-4 py-3 bg-gray-700/70 border border-gray-600 rounded focus:outline-none focus:border-gray-500 text-light"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-gray-400 mb-2">Email</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email" 
                        className="w-full px-4 py-3 bg-gray-700/70 border border-gray-600 rounded focus:outline-none focus:border-gray-500 text-light"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="subject" className="block text-gray-400 mb-2">Subject</label>
                    <input 
                      type="text" 
                      id="subject"
                      name="subject" 
                      className="w-full px-4 py-3 bg-gray-700/70 border border-gray-600 rounded focus:outline-none focus:border-gray-500 text-light"
                      required
                    />
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="message" className="block text-gray-400 mb-2">Message</label>
                    <textarea 
                      id="message"
                      name="message" 
                      rows="5" 
                      className="w-full px-4 py-3 bg-gray-700/70 border border-gray-600 rounded focus:outline-none focus:border-gray-500 text-light resize-none"
                      required
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="w-full px-6 py-3 bg-gray-700 text-light rounded hover:bg-gray-600 transition"
                    disabled={formStatus.submitting}
                  >
                    {formStatus.submitting ? 'Sending...' : 'Send Message'}
                  </button>
                  
                  {formStatus.error && (
                    <div className="mt-4 p-3 bg-red-900/50 border border-red-800 rounded text-red-200 text-sm">
                      {formStatus.error}
                    </div>
                  )}
                </form>
              )}
            </div>
            
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-gray-800/70 text-gray-400 rounded-full hover:text-light transition flex items-center gap-2 backdrop-blur-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218 z m-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" /></svg>
                GitHub
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-gray-800/70 text-gray-400 rounded-full hover:text-light transition flex items-center gap-2 backdrop-blur-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5 z m-11 19h-3v-11h3v11 z m-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764 z m13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                LinkedIn
              </a>
              <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-gray-800/70 text-gray-400 rounded-full hover:text-light transition flex items-center gap-2 backdrop-blur-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                Twitter
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-gray-800/70 text-gray-400 rounded-full hover:text-light transition flex items-center gap-2 backdrop-blur-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069 z m0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.667-.014-4.947-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073 z m0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162 z m0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4 z m6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                Instagram
              </a>
            </div>
            
            {/* Contact Information */}
            <div className="mt-10 bg-gray-800/70 backdrop-blur-sm border border-gray-700 rounded-lg p-6 max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-gray-300 mb-4 text-center">Direct Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-gray-700/50 border border-gray-600">
                  <div className="bg-gray-600 p-2 rounded-full">
                    <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <a href="mailto:o_oluwadamilare@outlook.com" className="text-light hover:text-gray-300 transition">
                    o_oluwadamilare@outlook.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 rounded-lg bg-gray-700/50 border border-gray-600">
                  <div className="bg-gray-600 p-2 rounded-full">
                    <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <a href="tel:+2348142285436" className="text-light hover:text-gray-300 transition">
                      +234 814 228 5436
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex items-center gap-3 p-4 rounded-lg bg-gray-700/50 border border-gray-600">
                <div className="bg-gray-600 p-2 rounded-full">
                  <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-light">
                    Lagos, Nigeria
                  </p>
                </div>
              </div>
              
              <p className="mt-6 text-center text-gray-400 text-sm">
                Prefer using the contact form? Feel free to send me a message above and I'll get back to you as soon as possible!
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-10 px-4 bg-primary/80 backdrop-blur-md border-t border-gray-800">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <a href="#hero" className="text-xl font-bold text-light">O_<span className="text-gray-400">Oluwadamilare</span></a>
              <p className="text-gray-500 mt-2">Fullstack Developer | Software Engineer | AI Enthusiast</p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-gray-500">&copy; {new Date().getFullYear()} - All Rights Reserved</p>
              <p className="text-gray-600 mt-1">Designed and built with ❤️</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  </div>
)
}

export default App