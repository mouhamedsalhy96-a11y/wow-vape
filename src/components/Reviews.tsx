import { Star } from "lucide-react";

const reviews = [
  {
    name: "Danny Burgess",
    status: "Local Expert",
    quote: "Great customer service. Got exactly what me and my partner needed. Thanks again!",
  },
  {
    name: "Mike O'Rourke",
    status: "Local Expert",
    quote: "Carries excellent stock, staff are knowledgeable and helpful.",
  },
  {
    name: "Marie Rogers",
    status: "Verified Customer",
    quote: "Excellent customer service and great deal too. Love my new mod.",
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-[#0f172a] relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-[#06b6d4] rounded-full mix-blend-screen filter blur-[150px] opacity-10 z-0"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <span className="text-4xl font-extrabold text-white">4.9</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-[#06b6d4] text-[#06b6d4] drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]" />
              ))}
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Highly Rated by Ulverston.
          </h2>
          <p className="text-slate-400 text-lg">
            We pride ourselves on offering unbeatable customer service and the best product knowledge in town.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-slate-800/80 backdrop-blur-md p-8 rounded-xl border border-slate-700 shadow-xl relative">
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#f97316] text-[#f97316]" />
                ))}
              </div>
              
              <p className="text-slate-300 leading-relaxed mb-6 italic">
                &quot;{review.quote}&quot;
              </p>
              
              <div className="border-t border-slate-700 pt-4 mt-auto">
                <p className="font-bold text-white tracking-wide">{review.name}</p>
                <p className="text-[#06b6d4] text-xs font-bold uppercase tracking-widest">{review.status}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}