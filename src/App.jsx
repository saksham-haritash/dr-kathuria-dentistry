import React from 'react';

const App = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100">
      <Navbar />
      <Hero />
      <TrustBar />
      <Specializations />
      <InternationalEdge />
      <TechStack />
      <PatientSuccess />
      <Process />
      <FAQ />
      <Footer />
      <StickyCTA />
    </div>
  );
};

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center">
    <div className="text-2xl font-bold tracking-tight text-blue-900">
      Dr. Kathuria's <span className="text-blue-600">Dentistry</span>
    </div>
    <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
      <a href="#services" className="hover:text-blue-600 transition-colors">Specializations</a>
      <a href="#international" className="hover:text-blue-600 transition-colors">International</a>
      <a href="#tech" className="hover:text-blue-600 transition-colors">Technology</a>
      <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
    </div>
    <button className="bg-blue-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-800 transition-all">
      Book Consultation
    </button>
  </nav>
);

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-blue-950 leading-tight">
            World-Class Dental Care in the <span className="text-blue-600">Heart of South Delhi</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg">
            Experience the fusion of luxury and medical precision. Specializing in full-mouth rehabilitations and cosmetic smile makeovers for a global clientele.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-800 transition-all shadow-lg shadow-blue-200">
              Book Your Smile Makeover
            </button>
            <button className="border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all">
              View Global Cases
            </button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
          <img 
            src="/assets/hero.jpg" 
            alt="Premium Dental Clinic Interior" 
            className="relative z-10 rounded-3xl shadow-2xl w-full object-cover aspect-square"
          />
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => (
  <div className="bg-slate-50 py-8 border-y border-slate-200">
    <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-around items-center gap-8 opacity-70">
      <div className="flex items-center gap-2 font-semibold text-slate-500">
        <span className="w-3 h-3 bg-blue-600 rounded-full" /> NABH Accredited
      </div>
      <div className="flex items-center gap-2 font-semibold text-slate-500">
        <span className="w-3 h-3 bg-blue-600 rounded-full" /> 40+ Countries Served
      </div>
      <div className="flex items-center gap-2 font-semibold text-slate-500">
        <span className="w-3 h-3 bg-blue-600 rounded-full" /> 15k+ Happy Smiles
      </div>
      <div className="flex items-center gap-2 font-semibold text-slate-500">
        <span className="w-3 h-3 bg-blue-600 rounded-full" /> ISO Certified
      </div>
    </div>
  </div>
);

const Specializations = () => {
  const services = [
    { title: 'Dental Implants', desc: 'Permanent, natural-looking tooth replacement with lifetime stability.', icon: '🦷' },
    { title: 'Porcelain Veneers', desc: 'The secret to a perfect Hollywood smile with premium aesthetics.', icon: '✨' },
    { title: 'Invisible Aligners', desc: 'Straighten your teeth discreetly without the need for metal wires.', icon: '🛡️' },
    { title: 'Root Canal Treatment', desc: 'Painless, single-visit RCT using advanced rotary endodontics.', icon: '🔬' },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif font-bold text-blue-950">Our Specializations</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Combining surgical precision with an artistic eye to deliver results that are as functional as they are beautiful.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div key={i} className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{s.icon}</div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">{s.title}</h3>
              <p className="text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InternationalEdge = () => (
  <section id="international" className="py-24 px-6 bg-blue-950 text-white overflow-hidden relative">
    <div className="absolute right-0 top-0 w-1/3 h-full bg-blue-900 opacity-20 skew-x-12 translate-x-20" />
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
      <div className="space-y-6">
        <div className="inline-block px-4 py-1 rounded-full bg-blue-800 text-blue-200 text-sm font-semibold uppercase tracking-wider">
          Global Dental Tourism
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
          Preferred by Patients from <span className="text-blue-400">USA, Canada & UK</span>
        </h2>
        <p className="text-blue-100 text-lg leading-relaxed">
          Why travel thousands of miles? We offer Swiss-grade dental technology in the heart of Delhi at a fraction of the cost, without compromising on quality.
        </p>
        <ul className="space-y-4">
          {['Concierge Airport Pickup', 'Luxury Hotel Partnerships', 'Rapid Recovery Planning', 'English-Speaking Staff'].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-blue-200">
              <span className="text-blue-400">✓</span> {item}
            </li>
          ))}
        </ul>
        <button className="bg-white text-blue-950 px-8 py-4 rounded-full font-bold hover:bg-blue-100 transition-all">
          Plan Your Dental Visit
        </button>
      </div>
      <div className="relative">
        <img src="/assets/international.jpg" alt="Global Patient" className="rounded-3xl shadow-2xl" />
        <div className="absolute -bottom-6 -left-6 bg-white text-blue-950 p-6 rounded-2xl shadow-xl max-w-xs">
          <p className="italic text-slate-600 mb-2">"The quality of care surpassed my expectations in Toronto. A true world-class experience."</p>
          <p className="font-bold">— Bill S., USA</p>
        </div>
      </div>
    </div>
  </section>
);

const TechStack = () => {
  const techs = [
    { name: 'Cerec', desc: 'Same-day crowns and veneers using CAD/CAM.' },
    { name: 'DTX Implant Studio', desc: 'Digital precision for implant placement.' },
    { name: 'Zoom Whitening', desc: 'Professional grade brightening in one hour.' },
    { name: 'Low-Radiation X-Rays', desc: 'Safety-first diagnostic imaging.' },
  ];

  return (
    <section id="tech" className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-blue-950">Medical-Grade Technology</h2>
        <p className="text-slate-500 mt-4">We invest in the future of dentistry to ensure your comfort and the longevity of your results.</p>
      </div>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {techs.map((t, i) => (
          <div key={i} className="flex gap-6 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold text-xl">
              {i+1}
            </div>
            <div>
              <h4 className="font-bold text-blue-900 text-lg">{t.name}</h4>
              <p className="text-slate-600">{t.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const PatientSuccess = () => (
  <section className="py-24 px-6 bg-white">
    <div className="max-w-7xl mx-auto text-center mb-16">
      <h2 className="text-4xl font-serif font-bold text-blue-950">Global Patient Success</h2>
      <p className="text-slate-500 mt-4">Real transformations from patients across the globe.</p>
    </div>
    <div className="flex gap-8 overflow-x-auto pb-8 snap-x">
      {[
        { name: 'Kristien V.', loc: 'Switzerland', text: 'Absolute perfection. The precision in the veneers is unmatched.' },
        { name: 'Ahmed R.', loc: 'UK', text: 'Highly professional staff and cutting-edge technology. Truly premium.' },
        { name: 'Sarah M.', loc: 'Canada', text: 'A life-changing experience. I finally have the smile I always wanted.' },
      ].map((t, i) => (
        <div key={i} className="min-w-[350px] snap-center p-8 rounded-3xl bg-slate-50 border border-slate-100 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-300 overflow-hidden">
              <img src={`/assets/patient${i+1}.jpg`} alt={t.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-bold text-blue-900">{t.name}</p>
              <p className="text-xs text-slate-500">{t.loc}</p>
            </div>
          </div>
          <p className="text-slate-600 italic leading-relaxed">"{t.text}"</p>
        </div>
      ))}
    </div>
  </section>
);

const Process = () => (
  <section className="py-24 px-6 bg-blue-50">
    <div className="max-w-7xl mx-auto text-center mb-16">
      <h2 className="text-4xl font-serif font-bold text-blue-950">Your Journey to Perfection</h2>
    </div>
    <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12 relative">
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-blue-200 -z-10 hidden md:block" />
      {[
        { step: '01', title: 'Consultation', desc: 'Detailed digital scan and aesthetic planning.' },
        { step: '02', title: 'Digital Planning', desc: '3D visualization of your final smile results.' },
        { step: '03', title: 'Transformation', desc: 'Execution with minimal discomfort and maximum precision.' },
      ].map((p, i) => (
        <div key={i} className="text-center space-y-4">
          <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto relative z-10">
            {p.step}
          </div>
          <h3 className="text-xl font-bold text-blue-900">{p.title}</h3>
          <p className="text-slate-600">{p.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

const FAQ = () => {
  const faqs = [
    { q: 'How long does a full smile makeover take?', a: 'Depending on the procedure, most makeovers are completed within 2-3 weeks of treatment.' },
    { q: 'Are you NABH accredited?', a: 'Yes, we adhere to the highest standards of safety and sterilization as per NABH guidelines.' },
    { q: 'Do you provide support for international travelers?', a: 'Absolutely. We provide full concierge services including airport pickup and hotel booking.' },
  ];

  return (
    <section id="faq" className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto space-y-8">
        <h2 className="text-4xl font-serif font-bold text-blue-950 text-center mb-12">Frequently Asked Questions</h2>
        {faqs.map((f, i) => (
          <div key={i} className="p-6 rounded-2xl border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer">
            <h4 className="font-bold text-blue-900 mb-2">{f.q}</h4>
            <p className="text-slate-600">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 px-6 bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
      <div className="space-y-6">
        <div className="text-2xl font-bold text-white">
          Dr. Kathuria's <span className="text-blue-400">Dentistry</span>
        </div>
        <p className="text-slate-400">Premier multispeciality dental care providing world-class aesthetics and oral health.</p>
      </div>
      <div className="space-y-4">
        <h4 className="font-bold text-lg">Contact</h4>
        <p className="text-slate-400">East of Kailash, New Delhi</p>
        <p className="text-slate-400">Phone: +91 [Phone Number]</p>
        <p className="text-slate-400">Email: info@drkathuria.com</p>
      </div>
      <div className="space-y-4">
        <h4 className="font-bold text-lg">Hours</h4>
        <p className="text-slate-400">Mon - Sat: 10:00 AM - 8:00 PM</p>
        <p className="text-slate-400">Sun: By Appointment</p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
      © 2026 Dr. Kathuria's Dentistry. All rights reserved.
    </div>
  </footer>
);

const StickyCTA = () => (
  <div className="fixed bottom-6 left-0 w-full px-6 z-50 pointer-events-none">
    <div className="max-w-md mx-auto pointer-events-auto">
      <button className="w-full bg-blue-600 text-white py-4 rounded-full font-bold text-lg shadow-2xl flex items-center justify-center gap-2 animate-pulse">
        <span>Book Your Smile Makeover</span>
        <span className="bg-white text-blue-600 px-2 py-1 rounded-md text-xs uppercase font-black">Now</span>
      </button>
    </div>
  </div>
);

export default App;
