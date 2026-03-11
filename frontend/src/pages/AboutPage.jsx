import { motion } from 'framer-motion';

const SKILLS = [
  { name:'React / Next.js', pct:88 }, { name:'Node.js / Express', pct:85 },
  { name:'MongoDB / Mongoose', pct:82 }, { name:'JavaScript (ES6+)', pct:90 },
  { name:'SQL Server / MySQL', pct:78 }, { name:'Python', pct:72 },
  { name:'Docker / Git', pct:75 }, { name:'REST APIs', pct:88 },
];

const TECH = [
  '⚛ React','🟢 Node.js','🍃 MongoDB','⚡ Express',
  '🟨 JS','🐍 Python','🐳 Docker','☁ AWS',
  '🔀 Git','🗄 SQL','🎨 Figma','📮 Postman',
];

const TIMELINE = [
  { date:'2023 — Present', title:'B.Tech CSE — AKTU, Lucknow', sub:'Dr. A.P.J. Abdul Kalam Technical University', desc:'Relevant coursework: Web Development, Database Systems, JavaScript, Software Engineering.' },
  { date:'2025', title:'Full Stack Training', sub:'Angular, Next.js, Node.js, SQL Server', desc:'Intensive full-stack training — REST APIs, JWT auth, Git workflows, production deployment.' },
  { date:'2024', title:'🏆 Winner — Coding Competition', sub:'HackerRank, R.D. Engineering College', desc:'Won competitive programming contest demonstrating algorithmic problem-solving skills.' },
  { date:'2025', title:'Hackathon Participant', sub:'Tech Fest 2025 — Meerut Institute of Technology', desc:'Built and deployed a functional prototype under time constraints in a team.' },
];

export default function AboutPage() {
  return (
    <section className="pt-28 pb-16 px-6 lg:px-16" style={{ background:'#0f1629' }}>
      <div className="max-w-6xl mx-auto">
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color:'#00d4c8' }}>// About</p>
        <h2 className="font-head font-extrabold mb-12" style={{ fontSize:'clamp(2rem,5vw,3.5rem)' }}>
          About <span style={{ color:'#00d4c8' }}>Me</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }} transition={{ duration:0.7 }} viewport={{ once:true }}>
            <p className="text-sm leading-loose mb-4" style={{ color:'#6b8caa' }}>
              I'm a Full-Stack Developer pursuing B.Tech CSE at Dr. A.P.J. Abdul Kalam Technical University (2023–2027).
              Skilled in the MERN stack with hands-on experience building secure, scalable web applications.
            </p>
            <p className="text-sm leading-loose mb-6" style={{ color:'#6b8caa' }}>
              Proficient in REST API development, JWT authentication, and modern deployment workflows.
              Comfortable working in UK/US time zones.
            </p>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-3 mb-6 text-sm">
              {[['Location','India'],['Email','jharoshankumar850@gmail.com'],['Degree','B.Tech CSE (2027)'],['Status','● Open to Work']].map(([k,v]) => (
                <div key={k}>
                  <div className="text-xs mb-0.5" style={{ color:'#00d4c8' }}>// {k}</div>
                  <div style={{ color: k==='Status' ? '#00d4c8' : '#e8f4f8', fontSize:'.78rem' }}>{v}</div>
                </div>
              ))}
            </div>

            {/* Tech chips */}
            <div className="grid grid-cols-4 gap-2">
              {TECH.map(t => (
                <div key={t} className="rounded-lg p-2 text-center text-xs cursor-default transition-all hover:-translate-y-1"
                  style={{ background:'#131d35', border:'1px solid #1e2d4a', color:'#6b8caa' }}>{t}</div>
              ))}
            </div>

            {/* Timeline */}
            <div className="mt-8 pl-4 border-l" style={{ borderColor:'#1e2d4a' }}>
              {TIMELINE.map((t,i) => (
                <div key={i} className="relative mb-6 pl-5">
                  <div className="absolute left-0 top-1 w-2 h-2 rounded-full -translate-x-1/2" style={{ background:'#00d4c8' }} />
                  <div className="text-xs mb-0.5" style={{ color:'#00d4c8' }}>{t.date}</div>
                  <div className="font-bold text-sm mb-0.5">{t.title}</div>
                  <div className="text-xs mb-1" style={{ color:'#6b8caa' }}>{t.sub}</div>
                  <div className="text-xs leading-loose" style={{ color:'#6b8caa' }}>{t.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: skill bars */}
          <motion.div initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }} transition={{ duration:0.7 }} viewport={{ once:true }}>
            <p className="text-xs tracking-widest uppercase mb-6" style={{ color:'#00d4c8' }}>// Skills</p>
            {SKILLS.map(({ name, pct }) => (
              <div key={name} className="mb-5">
                <div className="flex justify-between text-xs mb-1.5">
                  <span>{name}</span>
                  <span style={{ color:'#00d4c8' }}>{pct}%</span>
                </div>
                <div className="h-1 rounded-full" style={{ background:'#1e2d4a' }}>
                  <motion.div className="h-full rounded-full"
                    style={{ background:'linear-gradient(90deg,#00a8a0,#00d4c8)' }}
                    initial={{ width:0 }}
                    whileInView={{ width:`${pct}%` }}
                    viewport={{ once:true }}
                    transition={{ duration:1.5, ease:'easeOut', delay:0.2 }} />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}