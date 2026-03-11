import { motion } from 'framer-motion';

const SERVICES = [
  { n:'01', icon:'⬡', title:'Full Stack Development', desc:'End-to-end MERN apps — from DB schema design to cloud deployment. Secure, scalable, production-ready.', tags:['React','Node.js','MongoDB'] },
  { n:'02', icon:'🎨', title:'Frontend Development', desc:'Pixel-perfect, responsive UIs with React and Next.js. Framer Motion animations and Tailwind CSS.', tags:['React','Next.js','Tailwind'] },
  { n:'03', icon:'⚙', title:'Backend Development', desc:'Robust Node.js/Express APIs. Clean MVC architecture, error handling, rate limiting, and security middleware.', tags:['Node.js','Express','MVC'] },
  { n:'04', icon:'🔌', title:'API Development', desc:'RESTful APIs with JWT auth, RBAC, input validation, rate limiting, and complete Postman documentation.', tags:['REST API','JWT','Postman'] },
  { n:'05', icon:'🚀', title:'SaaS Development', desc:'Multi-tenant SaaS products with subscription flows, analytics dashboards, and Vercel/Render deployment.', tags:['SaaS','Atlas','Vercel'] },
  { n:'06', icon:'✦', title:'UI / UX Design', desc:'Clean interfaces in Figma — wireframes to high-fidelity prototypes. Accessibility and mobile-first.', tags:['Figma','UI/UX','A11y'] },
];

export default function ServicesPage() {
  return (
    <section className="pt-28 pb-16 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color:'#00d4c8' }}>// What I Offer</p>
        <h2 className="font-head font-extrabold mb-12" style={{ fontSize:'clamp(2rem,5vw,3.5rem)' }}>
          My <span style={{ color:'#00d4c8' }}>Services</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s,i) => (
            <motion.div key={s.n}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.1 }}
              whileHover={{ y:-6, boxShadow:'0 20px 50px rgba(0,212,200,0.1)' }}
              className="rounded-xl p-8 relative overflow-hidden transition-all cursor-default"
              style={{ background:'#131d35', border:'1px solid #1e2d4a' }}>
              <div className="absolute top-4 right-5 font-head font-extrabold pointer-events-none select-none"
                style={{ fontSize:'4rem', color:'#1e2d4a', lineHeight:1 }}>{s.n}</div>
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-head font-bold text-lg mb-3">{s.title}</h3>
              <p className="text-xs leading-loose mb-4" style={{ color:'#6b8caa' }}>{s.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map(t => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded"
                    style={{ color:'#00a8a0', background:'rgba(0,168,160,.1)', border:'1px solid rgba(0,168,160,.2)' }}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}