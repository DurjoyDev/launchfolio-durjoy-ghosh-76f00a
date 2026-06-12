"use client";

export default function Hobbies() {
  return (
    <section id="hobbies" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "#10b981" }}>Personal</span>
          <h2 className="text-4xl font-bold" style={{color:"var(--color-heading)"}}>Interests & Hobbies</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
        <div key={0} className="flex items-start gap-4 p-6 rounded-2xl border" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <span className="text-3xl">✨</span>
          <div>
            <h3 className="text-lg font-bold mb-1" style={{color:"var(--color-heading)"}}>Capturing Photo</h3>
            <p className="text-sm" style={{color:"var(--color-text-muted)"}}>I love it very much</p>
          </div>
        </div>

        <div key={1} className="flex items-start gap-4 p-6 rounded-2xl border" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <span className="text-3xl">✨</span>
          <div>
            <h3 className="text-lg font-bold mb-1" style={{color:"var(--color-heading)"}}>Watching Nature</h3>
            <p className="text-sm" style={{color:"var(--color-text-muted)"}}>Love for specially my photography passion</p>
          </div>
        </div>

        <div key={2} className="flex items-start gap-4 p-6 rounded-2xl border" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <span className="text-3xl">✨</span>
          <div>
            <h3 className="text-lg font-bold mb-1" style={{color:"var(--color-heading)"}}>Capturing Photo</h3>
            <p className="text-sm" style={{color:"var(--color-text-muted)"}}>I love it very much</p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}