import { MapPin, Phone, Clock } from "lucide-react";

export default function VisitUs() {
  return (
    <section id="visit" className="py-24 bg-[#0B1120] border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Information Side */}
            <div className="p-10 lg:p-16 flex flex-col justify-center relative">
              {/* Subtle background glow */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-[#f97316] rounded-full mix-blend-screen filter blur-[100px] opacity-10 pointer-events-none"></div>
              
              <h2 className="text-3xl font-extrabold text-white mb-8 tracking-tight">
                Drop By The Shop
              </h2>
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-start">
                  <MapPin className="w-8 h-8 text-[#06b6d4] mr-4 flex-shrink-0 mt-1 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                  <div>
                    <h3 className="font-bold text-xl mb-1 text-white uppercase tracking-wider">Location</h3>
                    <p className="text-slate-400 leading-relaxed">
                      13 Market St<br />
                      Ulverston LA12 7AY<br />
                      United Kingdom
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-8 h-8 text-[#06b6d4] mr-4 flex-shrink-0 mt-1 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                  <div>
                    <h3 className="font-bold text-xl mb-1 text-white uppercase tracking-wider">Contact</h3>
                    <a href="tel:01229494163" className="text-slate-400 hover:text-[#06b6d4] transition-colors font-mono text-lg">
                      01229 494163
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="w-8 h-8 text-[#06b6d4] mr-4 flex-shrink-0 mt-1 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-white uppercase tracking-wider">Opening Hours</h3>
                    <table className="text-slate-400 w-full max-w-xs font-mono text-sm">
                      <tbody>
                        <tr className="border-b border-slate-700/50"><td className="py-2">Mon - Thu</td><td className="text-right text-[#06b6d4]">08:00 - 22:00</td></tr>
                        <tr className="border-b border-slate-700/50"><td className="py-2">Friday</td><td className="text-right text-[#06b6d4]">08:00 - 22:00</td></tr>
                        <tr className="border-b border-slate-700/50"><td className="py-2">Saturday</td><td className="text-right text-[#f97316]">10:00 - 22:00</td></tr>
                        <tr><td className="py-2">Sunday</td><td className="text-right text-[#f97316]">10:00 - 20:00</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual/Map Side */}
            <div className="bg-[#0f172a] p-10 lg:p-16 flex flex-col justify-center items-center text-center border-t lg:border-t-0 lg:border-l border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-6">
                Need Directions?
              </h3>
              <p className="text-slate-400 mb-8 max-w-sm leading-relaxed">
                We are conveniently located right on Market Street. Swing by for daily restocks of the best vapes, American candy, and drinks. 
              </p>
              <a 
                href="https://maps.google.com/?q=13+Market+St,+Ulverston+LA12+7AY,+UK" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center px-8 py-3.5 font-bold rounded-md text-[#0f172a] bg-[#f97316] hover:bg-[#ea580c] transition-colors shadow-[0_0_15px_rgba(249,115,22,0.4)]"
              >
                Open in Google Maps
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}