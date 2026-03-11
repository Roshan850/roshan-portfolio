import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PROJECTS = [
  { id:1, title:'Attendance Analytics Platform', desc:'Full-stack analytics for real-time attendance tracking with visual dashboards and reporting.', category:'fullstack', tags:['fullstack','react'], stack:['React','Node.js','MongoDB','Chart.js'], emoji:'📊', github:'https://github.com/Roshan850', live:'#' },
  { id:2, title:'Spotify Clone', desc:'Music streaming UI with playback controls, playlist management, and responsive Spotify-like design.', category:'react', tags:['react'], stack:['React','JavaScript','CSS3'], emoji:'🎵', github:'https://github.com/Roshan850', live:'#' },
  { id:3, title:'AI Chat App', desc:'Intelligent chat with real-time messaging, conversation history, and context-aware AI responses.', category:'ai', tags:['ai','fullstack'], stack:['React','Node.js','MongoDB','AI API'], emoji:'🤖', github:'https://github.com/Roshan850', live:'#' },
  { id:4, title:'Auth & Access Control System', desc:'Production auth with JWT, MFA, session handling, password hashing, and role-based access control.', category:'backend', tags:['backend','fullstack'], stack:['Node.js','Express','JWT','MongoDB'], emoji:'🔐', github:'https://github.com/Roshan850', live:'#' },
  { id:5, title:'Contact Management REST API', desc:'RESTful API with CRUD operations, modular architecture, centralized error handling, Postman docs.', category:'backend', tags:['backend'], stack:['Node.js','Express','MongoDB'], emoji:'📋', github:'https://github.com/Roshan850', live:'#' },
  { id:6, title:'SaaS Dashboard', desc:'Multi-tenant SaaS dashboard with analytics, user management, and subscription flows.', category:'fullstack', tags:['fullstack','react'], stack:['React','Next.js','MongoDB Atlas'], emoji:'🚀', github:'https://github.com/Roshan850', live:'#' },
];
const FILTERS = ['all','fullstack','react','backend','ai'];

export default function ProjectsPage() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? PROJECTS : PROJECTS.filter(p => p.tags.includes(active));

  return (
    <section className="pt-28 pb-16 px-6 lg:px-16" style={{ background:'#0f1629' }}>
      <div className="max-w-6xl mx-auto">
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color:'#00d4c8' }}>// Portfolio</p>
        <h2 className="font-head font-extrabold mb-8" style={{ fontSize:'clamp(2rem,5vw,3.5rem)' }}>
          Recent <span style={{ color:'#00d4c8' }}>Works</span>
        </h2>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap mb-10">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setActive(f)}
              className="px-5 py-2 rounded text-xs tracking-widest uppercase transition-all duration-300"
              style={active===f
                ? { background:'#00d4c8', color:'#0a0e1a', fontWeight:700, border:'1px solid #00d4c8' }
                : { background:'#131d35', border:'1px solid #1e2d4a', color:'#6b8caa' }}>
              {f}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p,i) => (
              <motion.div key={p.id}
                initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, scale:0.95 }}
                transition={{ duration:0.4, delay:i*0.07 }} layout
                whileHover={{ y:-6 }}
                className="rounded-xl overflow-hidden cursor-default"
                style={{ background:'#131d35', border:'1px solid #1e2d4a' }}>
                <div className="h-44 flex items-center justify-center text-6xl"
                  style={{ background:'linear-gradient(135deg,#0a0e1a,#131d35)' }}>{p.emoji}</div>
                <div className="p-6">
                  <p className="text-xs tracking-widest uppercase mb-1.5" style={{ color:'#00d4c8' }}>{p.category}</p>
                  <h3 className="font-head font-bold text-base mb-2">{p.title}</h3>
                  <p className="text-xs leading-loose mb-4" style={{ color:'#6b8caa' }}>{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.stack.map(s => (
                      <span key={s} className="text-xs px-2 py-0.5 rounded"
                        style={{ color:'#00a8a0', background:'rgba(0,168,160,.1)', border:'1px solid rgba(0,168,160,.2)' }}>{s}</span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <a href={p.github} target="_blank" rel="noreferrer"
                      className="flex-1 text-center py-2 rounded text-xs tracking-widest uppercase transition-all"
                      style={{ background:'#0a0e1a', border:'1px solid #1e2d4a', color:'#6b8caa' }}>⎇ GitHub</a>
                    <a href={p.live} target="_blank" rel="noreferrer"
                      className="flex-1 text-center py-2 rounded text-xs tracking-widest uppercase font-bold"
                      style={{ background:'#00d4c8', color:'#0a0e1a' }}>↗ Live</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}