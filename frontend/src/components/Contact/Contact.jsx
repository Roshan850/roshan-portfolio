import { useState } from 'react';
import { motion } from 'framer-motion';
import { contactAPI } from "/utils/api";

const INPUT_STYLE = {
  width:'100%', background:'#0a0e1a', border:'1px solid #1e2d4a',
  borderRadius:'6px', padding:'.75rem 1rem', color:'#e8f4f8',
  fontFamily:'inherit', fontSize:'.82rem', outline:'none',
};

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [status, setStatus] = useState(null);
  const [errMsg, setErrMsg] = useState('');

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onFocus = e => (e.target.style.borderColor = '#00d4c8');
  const onBlur  = e => (e.target.style.borderColor = '#1e2d4a');

  const submit = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('error'); setErrMsg('Please fill in all required fields.'); return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus('error'); setErrMsg('Please enter a valid email address.'); return;
    }
    setStatus('loading');
    try {
      await contactAPI.submit(form);
      setStatus('success');
      setForm({ name:'', email:'', subject:'', message:'' });
    } catch (err) {
      setStatus('error');
      setErrMsg(err.message || 'Failed to send. Please try again.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
      {/* Info */}
      <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} transition={{ duration:.7 }} viewport={{ once:true }}>
        <h3 className="font-head font-bold text-2xl mb-4">Let's work together</h3>
        <p className="text-sm leading-loose mb-8" style={{ color:'#6b8caa' }}>
          I'm open to freelance projects and full-time opportunities.
          Whether you have a project or just want to say hi — my inbox is always open.
        </p>
        {[
          { icon:'✉', label:'Email', value:'jharoshankumar850@gmail.com' },
          { icon:'📍', label:'Location', value:'India' },
          { icon:'⚡', label:'Response', value:'Within 24 hours' },
        ].map(({ icon, label, value }) => (
          <div key={label} className="flex items-center gap-4 mb-5">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background:'#131d35', border:'1px solid #1e2d4a' }}>{icon}</div>
            <div>
              <strong className="block text-sm mb-0.5">{label}</strong>
              <span className="text-xs" style={{ color:'#6b8caa' }}>{value}</span>
            </div>
          </div>
        ))}
        <div className="flex gap-3 mt-8">
          {[
            { label:'⎇', href:'https://github.com/Roshan850', title:'GitHub' },
            { label:'in', href:'https://www.linkedin.com/in/roshan-kumar-jha-ab0687325', title:'LinkedIn' },
            { label:'✉', href:'mailto:jharoshankumar850@gmail.com', title:'Email' },
          ].map(b => (
            <a key={b.title} href={b.href} target="_blank" rel="noreferrer" title={b.title}
              className="w-11 h-11 rounded-xl flex items-center justify-center text-sm transition-all hover:-translate-y-1"
              style={{ background:'#131d35', border:'1px solid #1e2d4a', color:'#6b8caa', textDecoration:'none' }}>{b.label}</a>
          ))}
        </div>
      </motion.div>

      {/* Form */}
      <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} transition={{ duration:.7 }} viewport={{ once:true }}>
        <form onSubmit={submit} className="rounded-xl p-8" style={{ background:'#131d35', border:'1px solid #1e2d4a' }}>
          <div className="grid grid-cols-2 gap-4 mb-4">
            {[['name','Your Name *','Roshan Jha','text'],['email','Your Email *','hello@example.com','email']].map(([n,l,ph,t]) => (
              <div key={n}>
                <label className="block text-xs tracking-widest uppercase mb-2" style={{ color:'#6b8caa' }}>{l}</label>
                <input type={t} name={n} value={form[n]} onChange={onChange} placeholder={ph}
                  style={INPUT_STYLE} onFocus={onFocus} onBlur={onBlur} required />
              </div>
            ))}
          </div>
          <div className="mb-4">
            <label className="block text-xs tracking-widest uppercase mb-2" style={{ color:'#6b8caa' }}>Subject</label>
            <input type="text" name="subject" value={form.subject} onChange={onChange}
              placeholder="Let's build something together" style={INPUT_STYLE} onFocus={onFocus} onBlur={onBlur} />
          </div>
          <div className="mb-6">
            <label className="block text-xs tracking-widest uppercase mb-2" style={{ color:'#6b8caa' }}>Message *</label>
            <textarea name="message" value={form.message} onChange={onChange} rows={5}
              placeholder="Tell me about your project..." required
              style={{ ...INPUT_STYLE, resize:'vertical' }} onFocus={onFocus} onBlur={onBlur} />
          </div>
          <button type="submit" disabled={status==='loading'}
            className="w-full py-3.5 rounded font-bold text-sm tracking-widest uppercase transition-all hover:-translate-y-0.5 disabled:opacity-60"
            style={{ background:'#00d4c8', color:'#0a0e1a' }}>
            {status==='loading' ? 'Sending...' : 'Send Message ➤'}
          </button>
          {status==='success' && (
            <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }}
              className="mt-4 text-center text-sm p-3 rounded"
              style={{ background:'rgba(0,212,200,.1)', border:'1px solid rgba(0,212,200,.3)', color:'#00d4c8' }}>
              ✓ Message sent! I'll get back to you within 24 hours.
            </motion.p>
          )}
          {status==='error' && (
            <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }}
              className="mt-4 text-center text-sm p-3 rounded"
              style={{ background:'rgba(255,107,107,.1)', border:'1px solid rgba(255,107,107,.3)', color:'#ff6b6b' }}>
              ⚠ {errMsg}
            </motion.p>
          )}
        </form>
      </motion.div>
    </div>
  );
}