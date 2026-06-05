import Link from "next/link";
import { Zap } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-[#0f172a] border-b-2 border-[#06b6d4] shadow-[0_4px_20px_rgba(6,182,212,0.15)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <Zap className="w-8 h-8 text-[#f97316] group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
              <div className="flex flex-col">
                <span className="font-extrabold text-3xl tracking-tight text-[#06b6d4] drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] leading-none">
                  WOW
                </span>
                <span className="font-bold text-xs tracking-widest text-slate-300 uppercase mt-1">
                  Vape & Snacks
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="#products" className="text-slate-300 hover:text-[#06b6d4] font-semibold transition-colors uppercase tracking-wide text-sm">Our Range</Link>
            <Link href="#reviews" className="text-slate-300 hover:text-[#06b6d4] font-semibold transition-colors uppercase tracking-wide text-sm">Reviews</Link>
            <Link href="#visit" className="text-slate-300 hover:text-[#06b6d4] font-semibold transition-colors uppercase tracking-wide text-sm">Find Us</Link>
          </div>

          {/* Call to Action Button */}
          <div className="hidden md:flex items-center">
            <a 
              href="#visit" 
              className="inline-flex items-center justify-center px-6 py-2 border-2 border-[#f97316] text-sm font-bold rounded-md text-[#f97316] hover:bg-[#f97316] hover:text-white transition-all shadow-[0_0_10px_rgba(249,115,22,0.3)] hover:shadow-[0_0_20px_rgba(249,115,22,0.6)] uppercase tracking-wider"
            >
              Open Until 10PM
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
}