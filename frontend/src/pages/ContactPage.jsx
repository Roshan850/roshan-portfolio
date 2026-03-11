import Contact from '../components/Contact/Contact';

export default function ContactPage() {
  return (
    <section className="pt-28 pb-16 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color:'#00d4c8' }}>// Get In Touch</p>
        <h2 className="font-head font-extrabold mb-12" style={{ fontSize:'clamp(2rem,5vw,3.5rem)' }}>
          Got a Project in <span style={{ color:'#00d4c8' }}>Mind?</span>
        </h2>
        <Contact />
      </div>
    </section>
  );
}