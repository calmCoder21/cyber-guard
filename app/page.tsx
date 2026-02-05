export default function Home() {
  return (
    <main className="min-h-screen matrix-bg">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-800/50 bg-black/20 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-cyan-500 to-green-500"></div>
              <span className="text-xl font-bold tracking-wider text-white">
                CYBER<span className="text-cyan-400">GUARD</span>
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['Home', 'Services', 'Tools', 'Case Studies', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
            
            <button className="rounded-lg bg-gradient-to-r from-cyan-600 to-green-600 px-6 py-2 font-semibold text-white hover:opacity-90 transition-opacity">
              Secure Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center rounded-full bg-cyan-900/30 px-4 py-2 border border-cyan-500/30">
                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse mr-2"></div>
                <span className="text-cyan-300 text-sm font-medium">ACTIVE SECURITY ANALYST</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="text-white">Protecting Your</span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-green-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                  Digital Universe
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 max-w-2xl">
                Specialized in advanced threat detection, penetration testing, and 
                building impenetrable security architectures for enterprises worldwide.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 pt-4">
                <button className="px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-600 to-green-600 text-white font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300">
                  Start Security Audit
                </button>
                <button className="px-8 py-4 rounded-lg border-2 border-cyan-500/50 text-cyan-300 font-bold text-lg hover:bg-cyan-500/10 transition-all duration-300">
                  View Case Studies
                </button>
              </div>
            </div>

            {/* Right Column - Visual Element */}
            <div className="relative">
              <div className="relative h-[400px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-gradient-to-br from-black/50 to-gray-900/50">
                {/* This will be our animated cybersecurity visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Animated circles */}
                    <div className="absolute h-64 w-64 rounded-full border border-cyan-500/30 animate-ping"></div>
                    <div className="absolute h-48 w-48 rounded-full border border-green-500/30 animate-ping" style={{animationDelay: '1s'}}></div>
                    
                    {/* Center shield */}
                    <div className="relative h-32 w-32 bg-gradient-to-br from-cyan-900/50 to-green-900/50 rounded-2xl border border-cyan-500/50 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl">🛡️</div>
                        <div className="text-cyan-300 font-bold mt-2">100%</div>
                        <div className="text-sm text-green-300">Secure</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-10 left-10 h-4 w-4 rounded-full bg-cyan-400 animate-bounce"></div>
                <div className="absolute bottom-10 right-10 h-4 w-4 rounded-full bg-green-400 animate-bounce" style={{animationDelay: '0.5s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </section>
            {/* Services Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">Specialized </span>
              <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                Cybersecurity Services
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive security solutions tailored to protect against advanced threats 
              and vulnerabilities in the modern digital landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="group rounded-2xl border border-gray-800 bg-gradient-to-b from-black/40 to-gray-900/40 p-8 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500">
              <div className="mb-6 inline-flex rounded-xl bg-cyan-900/30 p-4 border border-cyan-500/30">
                <div className="text-3xl">🛡️</div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Threat Intelligence</h3>
              <p className="text-gray-300 mb-6">
                Real-time monitoring and analysis of emerging cyber threats with predictive analytics.
              </p>
              <div className="flex items-center text-cyan-400 font-medium">
                <span>Explore Service</span>
                <span className="ml-2 group-hover:ml-4 transition-all">→</span>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="group rounded-2xl border border-gray-800 bg-gradient-to-b from-black/40 to-gray-900/40 p-8 hover:border-green-500/50 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
              <div className="mb-6 inline-flex rounded-xl bg-green-900/30 p-4 border border-green-500/30">
                <div className="text-3xl">🔐</div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Penetration Testing</h3>
              <p className="text-gray-300 mb-6">
                Simulated cyber attacks to identify vulnerabilities before malicious actors do.
              </p>
              <div className="flex items-center text-green-400 font-medium">
                <span>Explore Service</span>
                <span className="ml-2 group-hover:ml-4 transition-all">→</span>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="group rounded-2xl border border-gray-800 bg-gradient-to-b from-black/40 to-gray-900/40 p-8 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500">
              <div className="mb-6 inline-flex rounded-xl bg-cyan-900/30 p-4 border border-cyan-500/30">
                <div className="text-3xl">🔒</div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Incident Response</h3>
              <p className="text-gray-300 mb-6">
                24/7 emergency response team to contain and eliminate security breaches.
              </p>
              <div className="flex items-center text-cyan-400 font-medium">
                <span>Explore Service</span>
                <span className="ml-2 group-hover:ml-4 transition-all">→</span>
              </div>
            </div>
          </div>
        </div>
      </section>
            {/* Stats Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-black/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Stat 1 */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-cyan-900/10 to-transparent border border-cyan-500/20">
              <div className="text-5xl font-bold text-cyan-400 mb-4 glow-primary">500+</div>
              <div className="text-xl text-white font-semibold">Systems Secured</div>
              <div className="text-gray-400 mt-2">Enterprise Level</div>
              <div className="mt-4 h-1 w-20 mx-auto bg-gradient-to-r from-cyan-500 to-transparent rounded-full"></div>
            </div>

            {/* Stat 2 */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-900/10 to-transparent border border-green-500/20">
              <div className="text-5xl font-bold text-green-400 mb-4 glow-secondary">99.9%</div>
              <div className="text-xl text-white font-semibold">Threat Detection</div>
              <div className="text-gray-400 mt-2">Accuracy Rate</div>
              <div className="mt-4 h-1 w-20 mx-auto bg-gradient-to-r from-green-500 to-transparent rounded-full"></div>
            </div>

            {/* Stat 3 */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-cyan-900/10 to-transparent border border-cyan-500/20">
              <div className="text-5xl font-bold text-cyan-400 mb-4 glow-primary">24/7</div>
              <div className="text-xl text-white font-semibold">Monitoring</div>
              <div className="text-gray-400 mt-2">Real-time Protection</div>
              <div className="mt-4 h-1 w-20 mx-auto bg-gradient-to-r from-cyan-500 to-transparent rounded-full"></div>
            </div>

            {/* Stat 4 */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-900/10 to-transparent border border-green-500/20">
              <div className="text-5xl font-bold text-green-400 mb-4 glow-secondary">0</div>
              <div className="text-xl text-white font-semibold">Major Breaches</div>
              <div className="text-gray-400 mt-2">For Protected Clients</div>
              <div className="mt-4 h-1 w-20 mx-auto bg-gradient-to-r from-green-500 to-transparent rounded-full"></div>
            </div>
          </div>

          {/* Tools/Technologies */}
          <div className="mt-20 text-center">
            <h3 className="text-3xl font-bold text-white mb-12">
              Trusted By <span className="text-cyan-400">Global</span> Security Teams
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-12">
              {['SIEM', 'CROWDSTRIKE', 'SPLUNK', 'METASPLOIT', 'WIRESHARK', 'NMAP'].map((tool) => (
                <div 
                  key={tool}
                  className="text-gray-400 text-xl font-mono font-bold hover:text-cyan-300 transition-colors duration-300 hover:scale-110 transform"
                >
                  {tool}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
            {/* Contact CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="rounded-3xl bg-gradient-to-br from-cyan-900/20 to-green-900/20 border border-cyan-500/30 p-12 lg:p-16 text-center relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-10 left-10 text-6xl">🔒</div>
              <div className="absolute bottom-10 right-10 text-6xl">🛡️</div>
            </div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                <span className="text-white">Ready to Fortify Your </span>
                <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                  Digital Defenses?
                </span>
              </h2>
              <p className="text-xl text-gray-300 mb-10">
                Schedule a confidential security consultation. No strings attached, just expert advice.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="px-10 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-green-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 transform hover:-translate-y-1">
                  Book Security Audit
                </button>
                <button className="px-10 py-4 rounded-xl border-2 border-cyan-500/50 text-cyan-300 font-bold text-lg hover:bg-cyan-500/10 transition-all duration-300">
                  Contact Expert
                </button>
              </div>
              
              <div className="mt-12 pt-8 border-t border-gray-800">
                <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-gray-400">
                  <div className="flex items-center">
                    <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse mr-3"></div>
                    <span className="font-medium">24/7 Emergency Response</span>
                  </div>
                  <div className="hidden md:block h-6 w-px bg-gray-700"></div>
                  <div className="flex items-center">
                    <div className="h-3 w-3 rounded-full bg-cyan-500 animate-pulse mr-3"></div>
                    <span className="font-medium">Certified Ethical Hacker</span>
                  </div>
                  <div className="hidden md:block h-6 w-px bg-gray-700"></div>
                  <div className="flex items-center">
                    <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse mr-3"></div>
                    <span className="font-medium">GDPR & Compliance Expert</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-900 py-12 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0">
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-cyan-500 to-green-500"></div>
                <span className="text-2xl font-bold tracking-wider text-white">
                  CYBER<span className="text-cyan-400">GUARD</span>
                </span>
              </div>
              <p className="text-gray-400 max-w-md">
                Advanced cybersecurity solutions for a safer digital future.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-bold mb-4">Services</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Threat Analysis</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Network Security</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Cloud Security</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Compliance</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-white font-bold mb-4">Contact</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>contact@cyberguard.security</li>
                  <li>+1 (555) 123-4567</li>
                  <li>24/7 Emergency Line</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500">
            <p>© 2024 CyberGuard Security. All rights reserved. Protecting digital assets worldwide.</p>
            <p className="mt-2 text-sm">This is a demonstration website for cybersecurity portfolio.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}