
import React, { useState } from 'react';
import Modal from './Modal';
import { ModalType } from '../types';

const GalaxyBackground: React.FC = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#030014]">
    {/* Static Noise Texture for Space Dust feeling */}
    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

    {/* Deep Space Gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] opacity-40 mix-blend-overlay"></div>

    {/* Animated Nebula Clouds */}
    <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-purple-700/30 rounded-full blur-[100px] animate-pulse-slow mix-blend-screen"></div>
    <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-teal-700/20 rounded-full blur-[100px] animate-pulse-slow animation-delay-2000 mix-blend-screen"></div>
    <div className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] bg-pink-600/20 rounded-full blur-[120px] animate-blob mix-blend-screen"></div>

    {/* Stars - Using CSS gradients for performance and looks */}
    <div className="absolute inset-0 star-field opacity-70"></div>

    <style jsx>{`
      @keyframes blob {
        0% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(30px, -50px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
        100% { transform: translate(0px, 0px) scale(1); }
      }
      .animate-blob {
        animation: blob 20s infinite ease-in-out;
      }
      
      @keyframes pulse-slow {
        0%, 100% { opacity: 0.4; transform: scale(1); }
        50% { opacity: 0.6; transform: scale(1.1); }
      }
      .animate-pulse-slow {
        animation: pulse-slow 10s infinite ease-in-out;
      }
      .animation-delay-2000 { animation-delay: 5s; }

      .star-field {
        background-image: 
            radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 3px),
            radial-gradient(white, rgba(255,255,255,.15) 1px, transparent 2px),
            radial-gradient(white, rgba(255,255,255,.1) 2px, transparent 3px);
        background-size: 550px 550px, 350px 350px, 250px 250px;
        background-position: 0 0, 40px 60px, 130px 270px;
        animation: stars-move 120s linear infinite;
      }

      @keyframes stars-move {
        from { background-position: 0 0, 40px 60px, 130px 270px; }
        to { background-position: 550px 550px, 390px 410px, 680px 820px; }
      }
    `}</style>
  </div>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const getModalContent = () => {
    switch (activeModal) {
      case 'about':
        return { 
          title: 'About Single-Link Checker', 
          content: (
            <div className="space-y-4 text-slate-300 leading-relaxed font-light">
              <p>Welcome to <strong>Single-Link Broken Checker</strong>, a professional-grade diagnostic tool engineered for web developers, SEO specialists, and content managers who demand accuracy and efficiency.</p>
              <p>Our platform eliminates the guesswork associated with website maintenance. By simulating server-side requests, we provide exact HTTP response codes—bypassing the limitations of browser-based checkers and CORS restrictions. This ensures you see exactly what search engine crawlers see.</p>
              <p><strong>Core Philosophy:</strong> We believe in a faster, cleaner web. Broken links interrupt user journeys and degrade search rankings. Our mission is to provide a free, accessible, and powerful tool to help you maintain the integrity of your digital footprint.</p>
              <div className="mt-4 pt-4 border-t border-slate-700">
                <p><strong>Owner & Developer:</strong> HSINI MOHAMED</p>
                <p><strong>Contact:</strong> <a href="mailto:hsini.web@gmail.com" className="text-cyan-400 hover:underline">hsini.web@gmail.com</a></p>
                <p><strong>Website:</strong> <a href="https://doodax.com" className="text-cyan-400 hover:underline" target="_blank" rel="noreferrer">doodax.com</a></p>
              </div>
            </div>
          )
        };
      case 'contact':
        return { 
          title: 'Contact Information', 
          content: (
            <div className="space-y-6 text-slate-300 leading-relaxed">
              <p>We are committed to providing exceptional support and transparency. If you have questions, feedback, or business inquiries, please reach out using the details below.</p>
              
              <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-700 shadow-lg">
                <h4 className="text-white font-semibold mb-4 border-b border-slate-700 pb-2">Direct Contact</h4>
                <ul className="space-y-3">
                  <li className="flex flex-col sm:flex-row sm:items-center">
                    <span className="text-cyan-400 font-bold w-24">Email:</span>
                    <a href="mailto:hsini.web@gmail.com" className="hover:text-white transition-colors">hsini.web@gmail.com</a>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-center">
                    <span className="text-cyan-400 font-bold w-24">Website:</span>
                    <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">doodax.com</a>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-center">
                    <span className="text-cyan-400 font-bold w-24">Developer:</span>
                    <span>HSINI MOHAMED</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900/50 p-4 rounded-lg text-sm text-slate-400">
                 <p><strong>Response Time:</strong> We aim to respond to all valid inquiries within 24-48 business hours.</p>
                 <p className="mt-2"><strong>Report Abuse:</strong> If you suspect this tool is being used maliciously, please contact us immediately with the subject line "Abuse Report".</p>
              </div>
            </div>
          )
        };
      case 'guide':
        return { 
          title: 'User Guide & Documentation', 
          content: (
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <h3 className="text-white font-bold text-lg">Getting Started</h3>
              <p>Our tool is designed for simplicity without compromising on power. Follow these steps to diagnose any URL:</p>
              <ol className="list-decimal pl-5 space-y-3 marker:text-cyan-400">
                <li>
                    <strong>Input the URL:</strong> Copy the full address (including <code>http://</code> or <code>https://</code>) of the page you wish to check. Paste it into the central input field.
                </li>
                <li>
                    <strong>Run Diagnostic:</strong> Click the "Check Link Status" button. Our server will initiate a <code>HEAD</code> request to the target server.
                </li>
                <li>
                    <strong>Interpret Results:</strong>
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-slate-400">
                        <li><strong className="text-green-400">200 OK:</strong> The link is functional and accessible.</li>
                        <li><strong className="text-yellow-400">301/302 Redirect:</strong> The link forwards to another destination. We will show you the final URL.</li>
                        <li><strong className="text-red-400">404 Not Found:</strong> The page does not exist. This link should be removed or updated.</li>
                        <li><strong className="text-red-400">500 Error:</strong> The server encountered an internal error.</li>
                    </ul>
                </li>
              </ol>
            </div>
          )
        };
      case 'privacy':
        return { 
          title: 'Privacy Policy', 
          content: (
            <div className="space-y-4 text-slate-300 text-sm leading-relaxed h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              <p className="font-bold text-white">Last Updated: October 2023</p>
              
              <h4 className="text-cyan-400 font-bold mt-4">1. Introduction</h4>
              <p>At Single-Link Broken Checker (doodax.com), accessible from our application, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by us and how we use it.</p>
              
              <h4 className="text-cyan-400 font-bold mt-4">2. Information We Collect</h4>
              <p><strong>Voluntary Information:</strong> We do not require account registration. When you contact us via email (hsini.web@gmail.com), we receive your email address and message content.</p>
              <p><strong>Usage Data:</strong> We do not store the URLs you check in a permanent database. Checks are performed ephemerally. Standard server logs may record IP addresses, browser types, and timestamps for security and analytics purposes.</p>

              <h4 className="text-cyan-400 font-bold mt-4">3. How We Use Your Information</h4>
              <ul className="list-disc pl-5 space-y-1">
                  <li>To operate and maintain our website.</li>
                  <li>To improve, personalize, and expand our website.</li>
                  <li>To understand and analyze how you use our website.</li>
                  <li>To detect and prevent fraud or abuse.</li>
              </ul>

              <h4 className="text-cyan-400 font-bold mt-4">4. Cookies and Web Beacons</h4>
              <p>We use standard "cookies" to enhance user experience. You can choose to disable cookies through your individual browser options.</p>

              <h4 className="text-cyan-400 font-bold mt-4">5. GDPR & CCPA Rights</h4>
              <p>We respect your rights to access, correct, or delete your personal data. If you wish to exercise these rights, please contact HSINI MOHAMED at hsini.web@gmail.com.</p>
              
              <h4 className="text-cyan-400 font-bold mt-4">6. Contact Us</h4>
              <p>If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us.</p>
            </div>
          )
        };
      case 'terms':
        return { 
          title: 'Terms of Service', 
          content: (
             <div className="space-y-4 text-slate-300 text-sm leading-relaxed h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              <p className="font-bold text-white">Last Updated: October 2023</p>

              <h4 className="text-cyan-400 font-bold mt-4">1. Acceptance of Terms</h4>
              <p>By accessing this website (doodax.com / Single-Link Broken Checker), you agree to be bound by these Terms and Conditions of Use, all applicable laws, and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>

              <h4 className="text-cyan-400 font-bold mt-4">2. Use License</h4>
              <p>Permission is granted to temporarily use the materials (information or software) on Single-Link Broken Checker's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>

              <h4 className="text-cyan-400 font-bold mt-4">3. Prohibited Activities</h4>
              <p>You may not use this tool to:</p>
              <ul className="list-disc pl-5 space-y-1">
                  <li>Conduct high-volume automated scanning (DoS attacks).</li>
                  <li>Scan government or military websites without authorization.</li>
                  <li>Reverse engineer any software contained on the website.</li>
              </ul>

              <h4 className="text-cyan-400 font-bold mt-4">4. Disclaimer</h4>
              <p>The materials on Single-Link Broken Checker's website are provided on an 'as is' basis. HSINI MOHAMED makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability.</p>

              <h4 className="text-cyan-400 font-bold mt-4">5. Governing Law</h4>
              <p>These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction of HSINI MOHAMED and you irrevocably submit to the exclusive jurisdiction of the courts in that location.</p>
            </div>
          )
        };
      case 'dmca':
        return { 
          title: 'DMCA Policy', 
          content: (
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p><strong>Digital Millennium Copyright Act Notice</strong></p>
              <p>Single-Link Broken Checker respects the intellectual property rights of others. We expect our users to do the same.</p>
              <p>If you believe that your work has been copied in a way that constitutes copyright infringement, please provide us with the following information:</p>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>A physical or electronic signature of the copyright owner or a person authorized to act on their behalf.</li>
                  <li>Identification of the copyrighted work claimed to have been infringed.</li>
                  <li>Identification of the material that is claimed to be infringing or to be the subject of infringing activity and that is to be removed.</li>
                  <li>Your contact information, including your address, telephone number, and an email address.</li>
                  <li>A statement by you that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.</li>
              </ul>
              <p className="mt-4">Send DMCA notices to: <strong>hsini.web@gmail.com</strong></p>
            </div>
          )
        };
      default:
        return { title: '', content: null };
    }
  };

  const navLinks: { label: string, type: ModalType }[] = [
    { label: 'About', type: 'about' },
    { label: 'Contact', type: 'contact' },
    { label: 'Guide', type: 'guide' },
    { label: 'Privacy', type: 'privacy' },
    { label: 'Terms', type: 'terms' },
    { label: 'DMCA', type: 'dmca' },
  ];

  const modalData = getModalContent();

  return (
    <div className="relative min-h-screen text-slate-100 overflow-x-hidden font-inter selection:bg-cyan-500/30">
      <GalaxyBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="py-6 px-4 md:px-8 w-full backdrop-blur-md bg-[#0f0510]/40 border-b border-white/5 sticky top-0 z-40 shadow-lg shadow-black/10">
            <nav className="flex flex-wrap justify-center md:justify-end items-center gap-x-8 gap-y-3 max-w-7xl mx-auto">
                {navLinks.map(link => (
                    <button 
                        key={link.type}
                        onClick={() => setActiveModal(link.type)}
                        className="text-slate-300 hover:text-cyan-400 transition-all duration-300 text-xs md:text-sm font-medium tracking-widest uppercase hover:scale-105 relative group"
                    >
                        {link.label}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </button>
                ))}
            </nav>
        </header>
        
        <div className="flex-grow flex flex-col items-center justify-center">
          {children}
        </div>

        <footer className="text-center py-10 px-4 mt-16 border-t border-white/5 w-full bg-black/40 backdrop-blur-md">
          <div className="max-w-4xl mx-auto flex flex-col items-center space-y-6">
            <div className="flex flex-col items-center gap-2">
                <span className="text-slate-500 text-xs tracking-widest uppercase">Designed & Engineered by</span>
                <a 
                    href="https://github.com/hsinidev" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="group relative inline-flex items-center justify-center px-6 py-2 overflow-hidden font-bold text-white transition-all duration-300 bg-slate-900 rounded-full hover:bg-slate-800 ring-1 ring-white/10 hover:ring-cyan-500/50"
                >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-cyan-600 via-purple-600 to-rose-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300 ease-out"></span>
                    <span className="relative flex items-center gap-2">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                        HSINI MOHAMED
                    </span>
                </a>
            </div>
            
            <div className="flex flex-wrap justify-center items-center gap-6 text-[11px] text-slate-500 font-medium tracking-widest uppercase">
              <a href="mailto:hsini.web@gmail.com" className="hover:text-cyan-400 transition-colors">hsini.web@gmail.com</a>
              <span className="text-slate-800">|</span>
              <a href="http://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">doodax.com</a>
            </div>
            <p className="text-[10px] text-slate-700">© {new Date().getFullYear()} Single-Link Checker. All rights reserved.</p>
          </div>
        </footer>

        {activeModal && (
          <Modal
            title={modalData.title}
            onClose={() => setActiveModal(null)}
          >
            {modalData.content}
          </Modal>
        )}
      </div>
    </div>
  );
};

export default Layout;
