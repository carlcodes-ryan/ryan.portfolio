"use client";

import { motion, Variants } from "framer-motion";
import { Terminal, ShieldAlert, Cpu, Network, Briefcase, Code2, Database, Gamepad2, Wrench, Mail } from "lucide-react";

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-[#00ff41] p-4 sm:p-8 lg:p-16">
      <main className="max-w-4xl mx-auto flex flex-col gap-24">
        
        {/* --- Navbar / Header --- */}
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-6 text-sm md:text-base mb-8 border-b border-[#008f11] pb-4"
        >
          <a href="#home" className="hover:text-white transition-colors">[HOME]</a>
          <a href="#fuels" className="hover:text-white transition-colors">[INTERESTS]</a>
          <a href="#toolbox" className="hover:text-white transition-colors">[TOOLBOX]</a>
          <a href="#projects" className="hover:text-white transition-colors">[PROJECTS]</a>
          <a href="#experience" className="hover:text-white transition-colors">[EXPERIENCE]</a>
          <a href="#connect" className="hover:text-white transition-colors">[CONNECT]</a>
        </motion.nav>

        {/* --- Hero Section --- */}
        <motion.section 
          id="home"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          <motion.div variants={itemVariants} className="uppercase text-xs tracking-widest text-[#008f11]">
            sysadmin@localhost:~$ whoami
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-6xl font-bold tracking-tight terminal-shadow">
            Hello, World! I&apos;m MarkRyan
          </motion.h1>
          
          <motion.h2 variants={itemVariants} className="text-xl sm:text-3xl font-semibold text-white mt-2">
            A Developer who loves to architect fun, secure, and interactive experiences.
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-neutral-400 mt-4 leading-relaxed max-w-3xl text-sm sm:text-base italic border-l-4 border-[#00ff41] pl-4">
            &quot;I don&apos;t always write code, but when I do, I prefer to sudo make me a sandwich.&quot; 🥪
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
            <a href="#projects" className="terminal-border px-6 py-3 hover:bg-[#00ff41] hover:text-black transition-colors font-bold tracking-wide">
              ./view_projects.sh
            </a>
            <a href="https://github.com/carlcodes-ryan" target="_blank" className="terminal-border px-6 py-3 terminal-border-hover transition-colors flex items-center gap-2">
              <Code2 size={18}/> GitHub Profile
            </a>
          </motion.div>
        </motion.section>

        {/* --- What Fuels My Code --- */}
        <motion.section 
          id="fuels"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-8"
        >
          <motion.h3 variants={itemVariants} className="text-2xl font-bold flex items-center gap-3 terminal-shadow">
            <Gamepad2 className="text-[#008f11]" /> WHAT FUELS MY CODE
          </motion.h3>
          <motion.p variants={itemVariants} className="text-neutral-400">
            I&apos;m passionate about the entire digital playground. My interests are a fun fusion of:
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: "Game Programming", desc: "Crafting immersive worlds and mechanics, one sprite at a time 🎯" },
              { title: "System Design", desc: "Architecting the backbone - because every great game needs a solid engine 🏗️" },
              { title: "Cyber Security", desc: "Playing defense so the bad guys can't crash the party 🛡️" },
              { title: "Writing Fun Code", desc: "Because if code isn't fun to write, is it even worth reading? 😄" }
            ].map((fuel, i) => (
              <motion.div key={i} variants={itemVariants} className="border border-[#008f11]/30 p-4 hover:border-[#00ff41] transition-colors bg-black/40">
                <h4 className="text-lg font-bold text-white mb-2">{fuel.title}</h4>
                <p className="text-sm text-neutral-400">{fuel.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* --- My Tech Toolbox --- */}
        <motion.section 
          id="toolbox"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-8"
        >
          <motion.h3 variants={itemVariants} className="text-2xl font-bold flex items-center gap-3 terminal-shadow">
            <Wrench className="text-[#008f11]" /> MY TECH TOOLBOX
          </motion.h3>
          
          <motion.p variants={itemVariants} className="text-neutral-400">
            Here&apos;s the arsenal I wield to bring ideas to life:
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <motion.div variants={itemVariants} className="bg-black/50 p-6 terminal-border">
              <div className="flex items-center gap-3 text-white mb-6 border-b border-[#008f11] pb-3 font-bold">
                <Cpu size={20} className="text-[#00ff41]"/> MY GO-TO SQUAD
              </div>
              <ul className="flex flex-col gap-4 text-sm text-neutral-300 font-mono">
                <li className="flex items-center gap-2"><span className="text-[#00ff41] text-xs">■</span> Python</li>
                <li className="flex items-center gap-2"><span className="text-[#00ff41] text-xs">■</span> HTML & CSS</li>
                <li className="flex items-center gap-2"><span className="text-[#00ff41] text-xs">■</span> JavaScript</li>
              </ul>
            </motion.div>
            
            <motion.div variants={itemVariants} className="bg-black/50 p-6 terminal-border">
              <div className="flex items-center gap-3 text-white mb-6 border-b border-[#008f11] pb-3 font-bold">
                <Network size={20} className="text-[#00ff41]"/> LEARNING THE ROPES
              </div>
              <ul className="flex flex-col gap-4 text-sm text-neutral-300 font-mono">
                <li className="flex items-center gap-2"><span className="text-[#00ff41] text-xs">■</span> C</li>
                <li className="flex items-center gap-2"><span className="text-[#00ff41] text-xs">■</span> C++ (Greetings, #include &lt;stdio.h&gt;! 👋)</li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* --- Current Projects & Adventures --- */}
        <motion.section 
          id="projects"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-8"
        >
          <motion.h3 variants={itemVariants} className="text-2xl font-bold flex items-center gap-3 terminal-shadow">
            <Terminal className="text-[#008f11]" /> CURRENT PROJECTS & ADVENTURES
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "🎲 Building a Roguelike",
                desc: "Because what's more fun than permadeath and procedural generation?"
              },
              {
                title: "🔐 Exploring Security CTFs",
                desc: "Sharpening my skills to think like a hacker (the good kind!)"
              },
              {
                title: "🌐 Interactive Web Experiences",
                desc: "Making the web a more fun place, one animation at a time."
              }
            ].map((proj, i) => (
              <motion.div key={i} variants={itemVariants} className="terminal-border p-6 flex flex-col gap-3 terminal-border-hover transition-all duration-300 group bg-black hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-bold text-white group-hover:text-[#00ff41] transition-colors">{proj.title}</h4>
                </div>
                <p className="text-neutral-400 text-sm mt-auto border-t border-neutral-900 pt-4 leading-relaxed">
                  {proj.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* --- Experience Section --- */}
        <motion.section 
          id="experience"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-8"
        >
          <motion.h3 variants={itemVariants} className="text-2xl font-bold flex items-center gap-3 terminal-shadow">
            <Briefcase className="text-[#008f11]" /> EDUCATION & TRAINING
          </motion.h3>
          
          <div className="flex flex-col gap-10 border-l border-[#008f11] pl-6 ml-3">
            {[
              {
                title: "ZETECH UNIVERSITY",
                role: "Diploma in Computer Science | 2025 - 2026",
                desc: "Foundation in software architecture, full-stack development, and SDLC. Learned to build production systems, not just write code. Major project: Verba real-time audio transcription platform with WebSocket streaming achieving sub-100ms latency."
              },
              {
                title: "JOMO KENYATTA UNIVERSITY",
                role: "Python Fundamentals",
                desc: "Comprehensive training and certification in Python programming fundamentals, algorithm design, and software problem-solving methodologies."
              },
              {
                title: "GOOGLE DEVELOPER PROGRAM",
                role: "Program Member | Google I/O Attendee",
                desc: "Active member of the Google Developer Program. Participated in Google I/O, gaining insights into cutting-edge modern development practices and AI technologies."
              }
            ].map((xp, index) => (
              <motion.div key={index} variants={itemVariants} className="relative">
                <span className="absolute -left-[33px] top-1 w-4 h-4 bg-black border-2 border-[#00ff41] rounded-full"></span>
                <h4 className="text-xl font-bold text-white mb-1">{xp.title}</h4>
                <div className="text-sm text-[#008f11] mb-3">{xp.role}</div>
                <p className="text-neutral-400 text-sm leading-relaxed max-w-2xl">{xp.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* --- Connect --- */}
        <motion.section 
          id="connect"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-8"
        >
          <motion.h3 variants={itemVariants} className="text-2xl font-bold flex items-center gap-3 terminal-shadow">
            <Mail className="text-[#008f11]" /> LET&apos;S CONNECT & COLLABORATE!
          </motion.h3>
          <motion.p variants={itemVariants} className="text-neutral-400 border-l border-[#008f11] pl-4">
            I&apos;m always up for talking about new projects, fun coding challenges, or the coolest CTF you&apos;ve participated in. Let&apos;s build something awesome together!
          </motion.p>
        </motion.section>

        {/* --- Footer --- */}
        <motion.footer 
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-[#008f11]/40 pt-8 pb-12 flex flex-col sm:flex-row justify-between items-center text-sm text-[#008f11]"
        >
          <div className="flex items-center text-white/80">
            open_ports=false <span className="mx-3">|</span> sys_status=optimal <span className="caret-blink ml-2 h-4 border-r-4"></span>
          </div>
          <div className="mt-6 sm:mt-0 opacity-60">
            © {new Date().getFullYear()} markryan. All rights reserved.
          </div>
        </motion.footer>

      </main>
    </div>
  );
}
