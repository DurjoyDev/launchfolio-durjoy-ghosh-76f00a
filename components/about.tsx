"use client";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="p-10 md:p-16 rounded-3xl border text-center shadow-2xl relative overflow-hidden" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <div className="absolute top-0 left-0 w-full h-2" style={{background: "linear-gradient(90deg, #10b981, transparent)"}} />
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "#10b981" }}>Biography</span>
          <h2 className="text-4xl font-bold mb-8" style={{color:"var(--color-heading)"}}>Hello, I'm Durjoy Ghosh</h2>
          <p className="text-lg leading-relaxed mb-8 max-w-2xl mx-auto" style={{color:"var(--color-body)"}}>I am a passionate photographer dedicated to capturing authentic moments, genuine emotions, and meaningful stories through my lens. With a keen eye for detail and a creative approach to every project, I strive to create timeless images that preserve memories and reflect the unique personality of every subject. From portraits and lifestyle photography to events and creative shoots, my goal is to transform fleeting moments into lasting visual narratives. I believe that every photograph has a story to tell, and I am committed to delivering images that inspire, connect, and leave a lasting impression. Through a blend of artistic vision, technical expertise, and a deep appreciation for human connection, I aim to create photographs that are both beautiful and meaningful.</p>
          <div className="flex flex-wrap justify-center gap-8 pt-8 border-t" style={{borderColor:"var(--color-border)"}}>
            <div className="text-center"><p className="text-xs uppercase tracking-wider mb-1" style={{color:"var(--color-text-muted)"}}>Location</p><p className="font-medium" style={{color:"var(--color-heading)"}}>Dhaka, Bangladesh</p></div>
            <div className="text-center"><p className="text-xs uppercase tracking-wider mb-1" style={{color:"var(--color-text-muted)"}}>Email</p><a href="mailto:tarinprosadghosh@gmail.com" className="font-medium hover:underline" style={{color:"var(--color-heading)"}}>tarinprosadghosh@gmail.com</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}