import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  BarChart3, 
  Code2, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  ExternalLink, 
  Award, 
  Terminal, 
  Database,
  Cpu,
  GraduationCap,
  Download,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyToClipboard = (text) => {
    document.execCommand('copy'); // Fallback for iFrame environments
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const skills = [
    { name: 'UiPath (RPA)', category: 'rpa', icon: <Bot className="w-5 h-5" />, level: 'Advanced' },
    { name: 'Data Analytics', category: 'analytics', icon: <BarChart3 className="w-5 h-5" />, level: 'Intermediate' },
    { name: 'Python (Django)', category: 'dev', icon: <Terminal className="w-5 h-5" />, level: 'Intermediate' },
    { name: 'MySQL', category: 'analytics', icon: <Database className="w-5 h-5" />, level: 'Intermediate' },
    { name: 'HTML/CSS', category: 'dev', icon: <Code2 className="w-5 h-5" />, level: 'Intermediate' },
    { name: 'C / Java', category: 'dev', icon: <Cpu className="w-5 h-5" />, level: 'Basic' },
  ];

  const projects = [
    {
      title: 'Automated Loan Processing Bot',
      subtitle: '2nd Rank Hackathon Project',
      description: 'An end-to-end automation solution using OCR to extract handwritten data, validate eligibility, and auto-process bank portal entries with email triggers.',
      tech: ['UiPath', 'OCR', 'Email Automation'],
      highlight: 'Awarded 2nd Position in College Hackathon',
      icon: <Award className="text-yellow-400" />
    },
    {
      title: 'Employee Salary & Increment System',
      subtitle: 'Workflow Automation',
      description: 'Streamlined HR processes by automating data extraction from Excel, generating personalized PDF letters, and bulk distribution.',
      tech: ['UiPath', 'Excel API', 'PDF Gen'],
      highlight: 'Reduced manual effort by 90%',
      icon: <CheckCircle2 className="text-emerald-400" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Background Texture */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            KJ<span className="text-white">.</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-slate-400">
            {['About', 'Skills', 'Projects', 'Education'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-indigo-400 transition-colors">{item}</a>
            ))}
          </div>
          <a href="mailto:kunalbhamawat.05@gmail.com" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all">
            Contact Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center md:text-left flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-tighter">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Available for Internships
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
              Kunal Jain<br />
              <span className="text-indigo-400 italic">RPA Developer</span> & <span className="text-cyan-400">Data Enthusiast</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
              B.Tech CS Student at Jaipur National University. I bridge the gap between complex business processes and seamless automation. Passionate about <strong>UiPath</strong> workflows and the power of <strong>Data Analytics</strong> to drive decisions.
            </p>
            <div className="flex flex-wrap gap-4 pt-4 justify-center md:justify-start">
              <div className="flex gap-2">
                <a href="https://linkedin.com" target="_blank" className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-indigo-600/20 transition-all group">
                  <Linkedin className="w-5 h-5 group-hover:text-indigo-400" />
                </a>
                <a href="mailto:kunalbhamawat.05@gmail.com" className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-indigo-600/20 transition-all group">
                  <Mail className="w-5 h-5 group-hover:text-indigo-400" />
                </a>
              </div>
              <button 
                onClick={() => copyToClipboard('kunalbhamawat.05@gmail.com')}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl font-semibold flex items-center gap-2 hover:border-indigo-500/50 transition-all"
              >
                {copied ? <ClipboardCheck className="text-emerald-400" /> : <Download className="w-4 h-4" />}
                {copied ? 'Copied Email!' : 'Download Resume'}
              </button>
            </div>
          </div>
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 bg-indigo-600 rounded-3xl rotate-6 opacity-20 blur-xl animate-pulse"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-indigo-900 to-slate-900 border border-white/10 rounded-3xl flex items-center justify-center overflow-hidden">
              <Bot className="w-32 h-32 text-indigo-400/50" />
              <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10">
                <div className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mb-1">Current Focus</div>
                <div className="text-sm font-medium">Django & Data Analytics</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section id="skills" className="py-20 px-6 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Technical Arsenal</h2>
              <p className="text-slate-400">Tools and frameworks I use to build solutions.</p>
            </div>
            <div className="flex gap-2">
              {['all', 'rpa', 'analytics', 'dev'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === tab ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-500 hover:bg-white/10'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {skills.filter(s => activeTab === 'all' || s.category === activeTab).map((skill, idx) => (
              <div key={idx} className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/[0.03] transition-all">
                <div className="mb-4 p-3 bg-indigo-500/10 rounded-xl w-fit text-indigo-400 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <h3 className="text-white font-semibold mb-1">{skill.name}</h3>
                <div className="flex items-center gap-2">
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 transition-all duration-1000" 
                      style={{ width: skill.level === 'Advanced' ? '90%' : skill.level === 'Intermediate' ? '65%' : '35%' }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">{skill.level}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-4 bg-indigo-600/20 rounded-2xl text-indigo-400">
                      {idx === 0 ? <Cpu className="w-8 h-8" /> : <BarChart3 className="w-8 h-8" />}
                    </div>
                    {project.highlight && (
                      <div className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/20 text-xs font-bold text-white">
                        {project.icon}
                        {project.highlight}
                      </div>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                  <div className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-wider">{project.subtitle}</div>
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 rounded-md text-[10px] font-bold text-slate-300 uppercase border border-white/5">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="flex items-center gap-2 text-white font-semibold hover:text-indigo-400 transition-colors">
                    View Implementation Details <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                   <ExternalLink className="w-20 h-20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certificates */}
      <section id="education" className="py-20 px-6 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <GraduationCap className="text-indigo-400" /> Education
            </h2>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-white/10 before:to-transparent">
              <div className="relative pl-12">
                <div className="absolute left-0 top-1 w-10 h-10 bg-[#0a0a0c] border-2 border-indigo-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                </div>
                <div className="text-indigo-400 text-sm font-bold mb-1">2023 — 2027</div>
                <h3 className="text-xl font-bold text-white">B.Tech CS (RPA Specialization)</h3>
                <p className="text-slate-400">Jaipur National University, Jaipur</p>
                <div className="mt-2 text-indigo-400 font-semibold">Current CGPA: 8.1</div>
              </div>
              <div className="relative pl-12">
                <div className="absolute left-0 top-1 w-10 h-10 bg-[#0a0a0c] border-2 border-white/20 rounded-full flex items-center justify-center">
                </div>
                <div className="text-slate-500 text-sm font-bold mb-1">2023</div>
                <h3 className="text-xl font-bold text-white">Higher Secondary Education</h3>
                <p className="text-slate-400">CBSE Board, Udaipur</p>
                <div className="mt-2 text-slate-500">Percentage: 60%</div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <Award className="text-cyan-400" /> Certificates
            </h2>
            <div className="space-y-4">
              {[
                { title: 'Data Analytics Virtual Simulation', org: 'Deloitte (Forage)', date: '2024' },
                { title: 'UiPath Foundation Certifications', org: 'UiPath Academy', date: 'Ongoing' }
              ].map((cert, i) => (
                <div key={i} className="p-5 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center group hover:bg-cyan-500/[0.03] hover:border-cyan-500/30 transition-all">
                  <div>
                    <h4 className="font-bold text-white group-hover:text-cyan-400 transition-colors">{cert.title}</h4>
                    <p className="text-sm text-slate-500">{cert.org}</p>
                  </div>
                  <div className="text-xs font-bold text-slate-600 bg-white/5 px-3 py-1 rounded-md uppercase tracking-tighter">
                    {cert.date}
                  </div>
                </div>
              ))}
              <div className="mt-6 p-6 rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-center">
                <p className="text-slate-500 text-sm italic mb-2">Continuously learning new skills in</p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold rounded">DJANGO</span>
                  <span className="px-2 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold rounded">PANDAS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-2xl font-bold text-white mb-4">
              Get in Touch<span className="text-indigo-500">.</span>
            </div>
            <div className="space-y-2">
              <a href="mailto:kunalbhamawat.05@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-indigo-400 transition-colors">
                <Mail className="w-5 h-5" /> kunalbhamawat.05@gmail.com
              </a>
              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5" /> +91 82786 79377
              </div>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-slate-500 text-sm mb-4 italic">"Automating the present, analyzing the future."</p>
            <div className="flex gap-4 justify-center md:justify-end">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:text-indigo-400 transition-colors"><Linkedin /></a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:text-indigo-400 transition-colors"><Github /></a>
            </div>
            <p className="mt-6 text-[10px] text-slate-600 uppercase tracking-[0.2em]">© 2025 Kunal Jain • B.Tech CS Student</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;