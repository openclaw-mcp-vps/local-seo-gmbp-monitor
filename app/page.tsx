export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          Google My Business Monitor
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Unauthorized Changes to Your&nbsp;
          <span className="text-[#58a6ff]">GMB Profile</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Instant alerts when someone edits your business name, address, hours, or spams your reviews. Protect your local SEO rankings 24/7.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Monitoring — $11/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime. No contracts.</p>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "🔔", title: "Instant Alerts", desc: "Email & SMS the moment a change is detected on your profile." },
            { icon: "📸", title: "Profile Snapshots", desc: "Full history of every change so you can revert quickly." },
            { icon: "🛡️", title: "Review Spam Guard", desc: "Detect fake or spam reviews before they hurt your ranking." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white mb-1">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$11<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to protect your GMB listing</p>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              "Monitor up to 5 GMB profiles",
              "Real-time email & SMS alerts",
              "Full change history & snapshots",
              "Review spam detection",
              "Daily summary reports",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does GMB Profile Monitor detect changes?",
              a: "We connect to the Google My Business API and take regular snapshots of your profile. Our system compares each snapshot and alerts you the moment any field changes — name, address, phone, hours, photos, or reviews."
            },
            {
              q: "How quickly will I be notified of a change?",
              a: "Alerts are sent within minutes of a change being detected. You'll receive both an email and an SMS so you can act fast before unauthorized edits impact your local SEO."
            },
            {
              q: "Can I monitor multiple business locations?",
              a: "Yes. The Pro plan supports up to 5 GMB profiles, making it perfect for multi-location businesses and digital marketing agencies managing several clients."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} GMB Profile Monitor. All rights reserved.
      </footer>
    </main>
  )
}
