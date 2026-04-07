export default function Footer() {
  return (
    <footer className="py-20 px-8 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="text-2xl font-display font-bold tracking-tighter uppercase">
          Vatsal.
        </div>
        
        <div className="flex gap-12 text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
        
        <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">
          © 2026 Production
        </div>
      </div>
    </footer>
  );
}
