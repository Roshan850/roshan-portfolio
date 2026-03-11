import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import profileImg from '../assets/images/profile.jpg';

const TECHS = ['React.js','Node.js','MongoDB','Express.js','JavaScript','Python','Docker','AWS','Git','SQL Server','Figma','Postman'];

const fadeUp = { hidden:{ opacity:0, y:40 }, visible:{ opacity:1, y:0, transition:{ duration:0.7, ease:'easeOut' } } };
const stagger = { hidden:{}, visible:{ transition:{ staggerChildren:0.12 } } };

export default function Home() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="min-h-screen flex items-center justify-center px-6 lg:px-16"
        style={{ background:'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(0,168,160,0.06) 0%, transparent 70%)' }}>
        <motion.div variants={stagger} initial="hidden" animate="visible"
          className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <motion.div variants={fadeUp}>
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color:'#00d4c8' }}></p>
            <h1 className="font-head font-extrabold leading-none tracking-tighter mb-3"
              style={{ fontSize:'clamp(2.5rem,6vw,5rem)' }}>
              Roshan
              <span className="block" style={{ color:'#00d4c8' }}>Jha</span>
            </h1>
            <p className="text-lg mb-4" style={{ color:'#6b8caa' }}>Full Stack MERN Developer</p>
            <p className="text-sm leading-loose max-w-xl mb-8" style={{ color:'#6b8caa' }}>
              Building secure, scalable web applications. Passionate about clean code,
              intuitive interfaces, and solving real problems with the MERN stack.
            </p>
            <div className="flex gap-4 flex-wrap mb-10">
              <Link to="/projects" className="px-8 py-3 rounded font-bold text-xs tracking-widest uppercase transition-all hover:-translate-y-0.5"
                style={{ background:'#00d4c8', color:'#0a0e1a' }}>⬡ View Projects</Link>
              <Link to="/contact" className="px-8 py-3 rounded text-xs tracking-widest uppercase border transition-all hover:-translate-y-0.5"
                style={{ borderColor:'#1e2d4a', color:'#e8f4f8' }}>✉ Contact Me</Link>
              <a href="https://github.com/Roshan850" target="_blank" rel="noreferrer"
                className="px-8 py-3 rounded text-xs tracking-widest uppercase border transition-all hover:-translate-y-0.5"
                style={{ borderColor:'#1e2d4a', color:'#e8f4f8' }}>⎇ GitHub</a>
            </div>
            <div className="flex gap-8">
              {[['3+','Projects'],['5+','Technologies'],['1+','Years Exp.']].map(([n,l]) => (
                <div key={l} className="text-center">
                  <div className="font-head font-extrabold text-3xl" style={{ color:'#00d4c8' }}>{n}</div>
                  <div className="text-xs tracking-widest uppercase mt-1" style={{ color:'#6b8caa' }}>{l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Avatar */}
          <motion.div variants={fadeUp} className="flex justify-center">
            <div className="relative w-72 h-72 lg:w-80 lg:h-80">
              {/* Rotating ring */}
              <div className="absolute rounded-full border border-dashed orbit-spin"
                style={{ inset:'-20px', borderColor:'rgba(0,212,200,.25)' }} />
              {/* Photo */}
              <div className="w-full h-full rounded-full overflow-hidden border-2"
                style={{ borderColor:'rgba(0,212,200,.3)', background:'#131d35' }}>
                <img src={profileImg} alt="Roshan Jha" className="w-full h-full object-cover"
                  style={{ filter:'contrast(1.15) saturate(1.3)' }}
                  onError={e => { e.target.style.display='none'; }} />
              </div>
 {/* Tech badges */}
{[
  { emoji:'⚛️', top:'-14px', left:'50%', tx:'-50%' },        // React (top)

  { emoji:'☁️', top:'18%', right:'-14px', ty:'-50%' },       // AWS (top-right)

  { emoji:'🐳', top:'50%', right:'-14px', ty:'-50%' },       // Docker (right)

  { emoji:'🚀', bottom:'18%', right:'-14px', ty:'50%' },     // Express (bottom-right)

  { emoji:'☕', bottom:'-14px', left:'50%', tx:'-50%' },     // Java (bottom)

  { emoji:'🐙', bottom:'18%', left:'-14px', ty:'50%' },      // Git (bottom-left)

  { emoji:'🍃', top:'50%', left:'-14px', ty:'-50%' },        // MongoDB (left)

  { emoji:'🟢', top:'18%', left:'-14px', ty:'-50%' }         // NodeJS (top-left)
].map((b,i) => (
  <div
    key={i}
    className="absolute w-10 h-10 rounded-full flex items-center justify-center text-lg"
    style={{
      background:'#131d35',
      border:'1px solid #1e2d4a',
      top:b.top,
      bottom:b.bottom,
      left:b.left,
      right:b.right,
      transform:`translate(${b.tx||0},${b.ty||0})`
    }}
  >
    {b.emoji}
  </div>
))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Tech Ticker ── */}
      <div className="overflow-hidden py-4 border-y" style={{ borderColor:'#1e2d4a' }}>
        <div className="flex gap-10 animate-scroll-left" style={{ width:'max-content' }}>
          {[...TECHS,...TECHS].map((t,i) => (
            <span key={i} className="flex items-center gap-2 text-xs tracking-widest whitespace-nowrap"
              style={{ color:'#6b8caa' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background:'#00d4c8' }} />{t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}