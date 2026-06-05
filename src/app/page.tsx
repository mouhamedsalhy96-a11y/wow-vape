import Image from "next/image";
import Link from "next/link";
import Products from "@/components/Products";
import Reviews from "@/components/Reviews";
import VisitUs from "@/components/VisitUs";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0f172a]">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800">
        
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#06b6d4] rounded-full mix-blend-screen filter blur-[128px] opacity-20 z-0"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#f97316] rounded-full mix-blend-screen filter blur-[128px] opacity-20 z-0"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 mb-6 backdrop-blur-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-[#06b6d4] animate-pulse"></span>
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Open 7 Days a Week</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
                Your Go-To Stop For <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#f97316]">
                  Vapes & Snacks.
                </span>
              </h1>
              
              <p className="text-lg text-slate-400 mb-10 max-w-lg leading-relaxed">
                From the latest e-liquids and disposable vapes to hard-to-find international snacks and premium CBD products. We have got everything you need under one roof right here in Ulverston.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="#products" 
                  className="inline-flex justify-center items-center px-8 py-3.5 rounded-md font-bold text-[#0f172a] bg-[#06b6d4] hover:bg-[#0891b2] transition-colors shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                >
                  Explore Products
                </Link>
                <a 
                  href="#visit" 
                  className="inline-flex justify-center items-center px-8 py-3.5 rounded-md font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
                >
                  Find The Shop
                </a>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative rounded-2xl border-2 border-slate-700/50 overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.15)] group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent z-10 opacity-40"></div>
              <Image
                src="/image_7cd7fb.png"
                alt="WOW Vape & Snacks Storefront"
                width={800}
                height={600}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                unoptimized
                priority
              />
            </div>
            
          </div>
        </div>
      </section>

      {/* Products Section */}
      <Products />

      {/* Reviews Section */}
      <Reviews />

      {/* Visit Us Section */}
      <VisitUs />

    </div>
  );
}