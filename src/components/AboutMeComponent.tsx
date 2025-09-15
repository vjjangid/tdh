import { useState } from 'react';

export default function AboutMeComponent() {
  const [currentSection, setCurrentSection] = useState<'overview' | 'experience' | 'skills' | 'contact'>('overview');

  const sections = {
    overview: {
      title: 'About Me',
      icon: '👤',
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center text-6xl">
              👨‍💻
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Vijay Jangid</h2>
            <p className="text-lg text-gray-600 mb-4">Full Stack Developer</p>
          </div>
          
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              Hello! I'm a passionate full-stack developer with expertise in modern web technologies. 
              I love building beautiful, functional applications that solve real-world problems.
            </p>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              Currently working with React, TypeScript, Node.js, and various other technologies 
              to create amazing user experiences. I'm always eager to learn new technologies 
              and take on challenging projects.
            </p>
            
            <p className="text-gray-700 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to 
              open source projects, or sharing knowledge through blog posts and tutorials.
            </p>
          </div>
        </div>
      )
    },
    experience: {
      title: 'Experience',
      icon: '💼',
      content: (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Professional Experience</h3>
          
          <div className="space-y-6">
            <div className="border-l-4 border-orange-500 pl-4">
              <h4 className="font-semibold text-gray-900">Senior Full Stack Developer</h4>
              <p className="text-orange-600 font-medium">Tech Company • 2022 - Present</p>
              <ul className="text-gray-700 mt-2 space-y-1">
                <li>• Led development of modern web applications using React and TypeScript</li>
                <li>• Architected scalable backend services with Node.js and PostgreSQL</li>
                <li>• Mentored junior developers and established coding best practices</li>
                <li>• Improved application performance by 40% through optimization techniques</li>
              </ul>
            </div>
            
            <div className="border-l-4 border-yellow-500 pl-4">
              <h4 className="font-semibold text-gray-900">Full Stack Developer</h4>
              <p className="text-yellow-600 font-medium">Startup Inc • 2020 - 2022</p>
              <ul className="text-gray-700 mt-2 space-y-1">
                <li>• Built responsive web applications with modern JavaScript frameworks</li>
                <li>• Developed RESTful APIs and integrated third-party services</li>
                <li>• Collaborated with design team to implement pixel-perfect UIs</li>
                <li>• Participated in agile development processes and code reviews</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    skills: {
      title: 'Skills',
      icon: '🛠️',
      content: (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Technical Skills</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Frontend</h4>
              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Next.js', 'Vue.js'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Backend</h4>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST APIs', 'Docker'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Tools & Others</h4>
              <div className="flex flex-wrap gap-2">
                {['Git', 'AWS', 'Linux', 'CI/CD', 'Jest', 'Webpack', 'Vite', 'Figma'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Soft Skills</h4>
              <div className="flex flex-wrap gap-2">
                {['Problem Solving', 'Team Leadership', 'Communication', 'Agile/Scrum', 'Mentoring', 'Code Review'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )
    },
    contact: {
      title: 'Contact',
      icon: '📧',
      content: (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Get In Touch</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-orange-600">vijay@example.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                <span className="text-2xl">💼</span>
                <div>
                  <p className="font-medium text-gray-900">LinkedIn</p>
                  <p className="text-yellow-600">linkedin.com/in/vijayjangid</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-2xl">🐙</span>
                <div>
                  <p className="font-medium text-gray-900">GitHub</p>
                  <p className="text-gray-600">github.com/vijayjangid</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-3">Let's Work Together!</h4>
              <p className="text-gray-700 mb-4">
                I'm always interested in new opportunities and exciting projects. 
                Whether you have a project in mind or just want to chat about technology, 
                feel free to reach out!
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white bg-opacity-70 text-gray-700 rounded-full text-sm">
                  💡 Available for freelance
                </span>
                <span className="px-3 py-1 bg-white bg-opacity-70 text-gray-700 rounded-full text-sm">
                  🚀 Open to collaboration
                </span>
              </div>
            </div>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">About Me</h2>
            <p className="text-gray-600">Get to know me better</p>
          </div>
          <div className="text-2xl">👤</div>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-b border-gray-200 px-6 py-2 bg-white">
        <div className="flex space-x-6">
          {Object.entries(sections).map(([key, section]) => (
            <button
              key={key}
              onClick={() => setCurrentSection(key as keyof typeof sections)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentSection === key
                  ? 'bg-orange-100 text-orange-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <span>{section.icon}</span>
              <span>{section.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-4xl mx-auto">
          {sections[currentSection].content}
        </div>
      </div>
    </div>
  );
}