export default function TechAyaanWebsite() {
  const services = [
    {
      title: 'Cyber Cafe Services',
      desc: 'Online form filling, Aadhaar services, PAN card, photocopy, printout aur internet services.',
      icon: '💻',
    },
    {
      title: 'Mobile Repairing',
      desc: 'Software update, display change, battery replacement, charging issue aur mobile repairing.',
      icon: '📱',
    },
    {
      title: 'Laptop & Desktop Services',
      desc: 'Windows install, software installation, formatting, antivirus aur speed optimization.',
      icon: '🖥️',
    },
    {
      title: 'Ticket Booking',
      desc: 'Train booking, bus booking, flight ticket aur online reservation ki suvidha.',
      icon: '🎫',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      {/* Hero Section */}
      <section className="px-6 py-16 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              TECH <span className="text-cyan-400">AYAAN</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-200 leading-relaxed">
              Aapke shehar ka trusted Cyber Cafe aur Mobile Repairing Center.
              Yahan mobile repairing, laptop me Windows install, online booking,
              printout aur sabhi digital services uplabdh hain.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="bg-cyan-400 hover:bg-cyan-300 text-black font-semibold px-6 py-3 rounded-2xl shadow-xl transition-all duration-300">
                Contact Now
              </button>
              <button className="border border-white hover:bg-white hover:text-black px-6 py-3 rounded-2xl transition-all duration-300">
                Our Services
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 text-center">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 shadow-lg">
                <h2 className="text-3xl font-bold text-cyan-300">500+</h2>
                <p className="text-slate-200">Happy Customers</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 shadow-lg">
                <h2 className="text-3xl font-bold text-cyan-300">24/7</h2>
                <p className="text-slate-200">Online Support</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/10 backdrop-blur-xl rounded-[30px] p-8 border border-white/20 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop"
                alt="Cyber Cafe"
                className="rounded-2xl w-full h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 md:px-16 lg:px-24 py-16 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold">
              Hamari <span className="text-cyan-400">Services</span>
            </h2>
            <p className="text-slate-300 mt-4 text-lg">
              Sabhi digital aur repairing services ek hi jagah.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white/10 border border-white/10 rounded-3xl p-6 hover:scale-105 transition-all duration-300 shadow-xl"
              >
                <div className="text-5xl mb-5">{service.icon}</div>
                <h3 className="text-2xl font-semibold mb-3 text-cyan-300">
                  {service.title}
                </h3>
                <p className="text-slate-200 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 md:px-16 lg:px-24 py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1200&auto=format&fit=crop"
              alt="Tech Services"
              className="rounded-[30px] shadow-2xl"
            />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Kyu Chune <span className="text-cyan-400">TECH AYAAN?</span>
            </h2>

            <div className="space-y-6 mt-10">
              <div className="bg-white/10 rounded-2xl p-5">
                <h3 className="text-2xl font-semibold text-cyan-300">
                  ✔ Fast Service
                </h3>
                <p className="text-slate-200 mt-2">
                  Mobile repairing aur software installation ka quick solution.
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-5">
                <h3 className="text-2xl font-semibold text-cyan-300">
                  ✔ Affordable Price
                </h3>
                <p className="text-slate-200 mt-2">
                  Har service reasonable aur budget-friendly rates par.
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-5">
                <h3 className="text-2xl font-semibold text-cyan-300">
                  ✔ Trusted Support
                </h3>
                <p className="text-slate-200 mt-2">
                  Customer satisfaction aur quality service hamari priority hai.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 md:px-16 lg:px-24 py-20 bg-black/30">
        <div className="max-w-5xl mx-auto text-center bg-white/10 backdrop-blur-xl rounded-[35px] p-10 border border-white/10 shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold">
            Contact <span className="text-cyan-400">Us</span>
          </h2>

          <p className="mt-5 text-lg text-slate-200">
            Mobile repairing, Windows install, online booking ya kisi bhi digital service ke liye humse sampark karein.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10 text-left">
            <div className="bg-white/10 rounded-2xl p-5">
              <h3 className="text-xl font-semibold text-cyan-300">📍 Address</h3>
              <p className="text-slate-200 mt-2">
                Ibrahimpur Kheri, Malpur Road
              </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              <h3 className="text-xl font-semibold text-cyan-300">📞 Phone</h3>
              <p className="text-slate-200 mt-2">+91 8563092786</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              <h3 className="text-xl font-semibold text-cyan-300">✉ Email</h3>
              <p className="text-slate-200 mt-2">techayaan@gmail.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-300 border-t border-white/10">
        <p>
          © 2026 TECH AYAAN | Cyber Cafe & Mobile Repairing Center
        </p>
      </footer>
    </div>
  );
}
