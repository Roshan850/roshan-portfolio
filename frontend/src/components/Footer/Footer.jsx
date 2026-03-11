export default function Footer() {
  return (
    <footer className="text-center py-8 text-xs border-t"
      style={{ borderColor:'#1e2d4a', color:'#6b8caa' }}>
      <p>
        Designed &amp; Built by{' '}
        <a href="/" style={{ color:'#00d4c8', textDecoration:'none' }}>Roshan Kumar Jha</a>
        {' '}· Full Stack MERN Developer · India · 2026
      </p>
    </footer>
  );
}