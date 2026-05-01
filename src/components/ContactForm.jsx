import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! We will get back to you shortly.');
  };

  return (
    <section
      id="contact"
      className="relative py-24"
      style={{ background: 'linear-gradient(180deg, #0d1229, #0a0e1a)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left info */}
          <div className="reveal-left">
            <span className="font-poppins text-xs text-[#c2090a] uppercase tracking-widest">Get In Touch</span>
            <h2 className="font-cinzel text-4xl lg:text-5xl font-bold text-white mt-3 mb-6">
              Start Your<br />Creative Journey
            </h2>
            <p className="font-poppins text-white/60 text-sm leading-relaxed mb-8">
              Take the first step toward a career in animation and VFX. Fill out the enquiry form and our admissions team will reach out with all the details you need.
            </p>

            <div className="space-y-6">
              {[
                { icon: '📍', label: 'Campus', value: 'Sanskriti University Campus' },
                { icon: '📞', label: 'Phone', value: '+91 XXXXX XXXXX' },
                { icon: '✉️', label: 'Email', value: 'admissions@sanskriti.edu.in' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#c2090a]/10 border border-[#c2090a]/30 flex items-center justify-center text-lg">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-poppins text-xs text-white/40 uppercase tracking-wider">{item.label}</p>
                    <p className="font-poppins text-white/80 text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div
            className="reveal-right p-8 border border-[#13296e]/40"
            style={{ background: 'linear-gradient(135deg, rgba(19,41,110,0.1), rgba(0,0,0,0.5))' }}
          >
            <h3 className="font-cinzel text-2xl font-bold text-white mb-6">Enquiry Form</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-poppins text-xs text-white/40 uppercase tracking-wider block mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#13296e]/10 border border-[#13296e]/40 focus:border-[#c2090a] text-white font-poppins text-sm px-4 py-3 outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="font-poppins text-xs text-white/40 uppercase tracking-wider block mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full bg-[#13296e]/10 border border-[#13296e]/40 focus:border-[#c2090a] text-white font-poppins text-sm px-4 py-3 outline-none transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="font-poppins text-xs text-white/40 uppercase tracking-wider block mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#13296e]/10 border border-[#13296e]/40 focus:border-[#c2090a] text-white font-poppins text-sm px-4 py-3 outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="font-poppins text-xs text-white/40 uppercase tracking-wider block mb-2">Stream / Background</label>
                <select
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  className="w-full bg-[#0d1229] border border-[#13296e]/40 focus:border-[#c2090a] text-white/70 font-poppins text-sm px-4 py-3 outline-none transition-colors"
                >
                  <option value="">Select your stream</option>
                  <option>Arts</option>
                  <option>Science</option>
                  <option>Commerce</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="font-poppins text-xs text-white/40 uppercase tracking-wider block mb-2">Message (Optional)</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-[#13296e]/10 border border-[#13296e]/40 focus:border-[#c2090a] text-white font-poppins text-sm px-4 py-3 outline-none transition-colors resize-none"
                  placeholder="Any questions or specific interests..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#c2090a] hover:bg-[#9b0c0a] text-white font-poppins font-semibold py-4 transition-all duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10">Submit Enquiry</span>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              <p className="font-poppins text-xs text-white/30 text-center mt-4">
                Or{' '}
                <a href="#" className="text-[#c2090a] hover:underline">
                  Download our Brochure
                </a>{' '}
                for more information
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
