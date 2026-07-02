export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 shadow-sm">
        <h1 className="text-2xl font-bold text-sky-700">
          RegenWave Foundation
        </h1>

        <div className="hidden md:flex gap-8 text-gray-700 font-medium">
          <a href="#mission">Mission</a>
          <a href="#stemwave">StemWave</a>
          <a href="#programs">Programs</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-8 py-24 bg-gradient-to-b from-cyan-50 to-white">
        <h2 className="text-5xl font-extrabold text-slate-900 max-w-4xl leading-tight">
          Relief Shouldn't Require
          <span className="text-cyan-600"> A Surgery</span>
        </h2>

        <p className="mt-8 max-w-3xl text-xl text-gray-600 leading-8">
          RegenWave Foundation is a student-powered nonprofit dedicated to
          educating seniors about non-invasive pain treatment alternatives,
          beginning with StemWave therapy.
        </p>

        <div className="mt-10 flex gap-4">
          <a href="#stemwave" className="rounded-full bg-cyan-600 px-8 py-4 text-white font-semibold hover:bg-cyan-700 transition">
            Learn About StemWave
          </a>

          <a href="#mission" className="rounded-full border-2 border-cyan-600 px-8 py-4 text-cyan-700 font-semibold hover:bg-cyan-50 transition">
            Our Mission
          </a>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="max-w-6xl mx-auto px-8 py-20">
        <h3 className="text-4xl font-bold text-center text-slate-900">
          Our Mission
        </h3>

        <p className="mt-8 text-center text-lg text-gray-600 max-w-4xl mx-auto leading-8">
          We believe every individual deserves access to information about
          safe, effective, non-invasive pain treatment options. Through
          education, outreach, and community engagement, RegenWave
          Foundation aims to help seniors make informed healthcare decisions
          alongside their providers.
        </p>
      </section>

      {/* StemWave Section */}
      <section id="stemwave" className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-8">
          <h3 className="text-4xl font-bold text-center text-slate-900">
            What Is StemWave Therapy?
          </h3>

          <p className="mt-6 text-center text-lg text-gray-600 max-w-4xl mx-auto leading-8">
            A non-invasive treatment option for joint and muscle pain, built
            for people who want relief without surgery.
          </p>

          <div className="mt-14 grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white shadow-sm">
              <h4 className="text-xl font-semibold text-cyan-700 mb-3">
                Non-Invasive
              </h4>
              <p className="text-gray-600 leading-7">
                No surgery, no incisions, no lengthy hospital recovery.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white shadow-sm">
              <h4 className="text-xl font-semibold text-cyan-700 mb-3">
                Fast Results
              </h4>
              <p className="text-gray-600 leading-7">
                Many people notice results quickly, not months later.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white shadow-sm">
              <h4 className="text-xl font-semibold text-cyan-700 mb-3">
                Broadly Applicable
              </h4>
              <p className="text-gray-600 leading-7">
                Used for a wide range of joint and muscle pain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="max-w-6xl mx-auto px-8 py-20">
        <h3 className="text-4xl font-bold text-center text-slate-900 mb-14">
          Programs &amp; Events
        </h3>

        <div className="space-y-8">
          <div className="p-8 rounded-2xl bg-slate-50">
            <h4 className="text-xl font-semibold text-cyan-700 mb-3">
              Community Health Fairs
            </h4>
            <p className="text-gray-600 leading-7">
              Local events where seniors can learn about StemWave and speak
              with our team in person.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50">
            <h4 className="text-xl font-semibold text-cyan-700 mb-3">
              Senior Center Workshops
            </h4>
            <p className="text-gray-600 leading-7">
              Educational workshops hosted at senior centers across
              Massachusetts.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50">
            <h4 className="text-xl font-semibold text-cyan-700 mb-3">
              Treatment Funding
            </h4>
            <p className="text-gray-600 leading-7">
              Once approved for nonprofit status, donations will fund
              StemWave treatment access directly.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-8">
          <h3 className="text-4xl font-bold text-center text-slate-900 mb-14">
            Our Team
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white shadow-sm text-center">
              <div className="w-20 h-20 rounded-full bg-cyan-100 border-2 border-cyan-600 mx-auto mb-5"></div>
              <h4 className="text-xl font-semibold text-slate-900">
                Co-Founder
              </h4>
              <p className="text-gray-500 text-sm mt-3 leading-6">
                High school sophomore leading outreach and community
                partnerships.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white shadow-sm text-center">
              <div className="w-20 h-20 rounded-full bg-cyan-100 border-2 border-cyan-600 mx-auto mb-5"></div>
              <h4 className="text-xl font-semibold text-slate-900">
                Co-Founder
              </h4>
              <p className="text-gray-500 text-sm mt-3 leading-6">
                High school sophomore leading education, events, and
                research.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white shadow-sm text-center">
              <div className="w-20 h-20 rounded-full bg-cyan-100 border-2 border-cyan-600 mx-auto mb-5"></div>
              <h4 className="text-xl font-semibold text-slate-900">
                Medical Advisor
              </h4>
              <p className="text-gray-500 text-sm mt-3 leading-6">
                Doctor providing clinical guidance for our education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-3xl mx-auto px-8 py-20 text-center">
        <h3 className="text-4xl font-bold text-slate-900 mb-6">
          Get In Touch
        </h3>
        <p className="text-gray-600 leading-8">
          Questions about StemWave, our mission, or upcoming events? Reach
          out at{" "}
          <span className="text-cyan-700 font-medium">
            info@regenwavefoundation.org
          </span>
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white px-8 py-12 text-center">
        <h4 className="text-xl font-bold">RegenWave Foundation</h4>
        <p className="mt-2 text-sm text-slate-400 max-w-sm mx-auto">
          A student-powered nonprofit spotlighting non-invasive pain
          treatment alternatives for communities modern healthcare often
          overlooks.
        </p>
        <p className="mt-6 text-xs text-slate-500">
          Massachusetts &middot; Founded 2026
        </p>
      </footer>
    </main>
  );
}