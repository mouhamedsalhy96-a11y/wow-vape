import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0B1120] text-slate-400 border-t border-[#06b6d4]/30 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#f97316]" />
          <span className="font-extrabold text-xl tracking-tight text-white">
            WOW <span className="font-normal text-sm text-slate-500 uppercase tracking-widest ml-1">Vape & Snacks</span>
          </span>
        </div>

        <div className="text-xs text-slate-500 flex flex-col items-center md:items-end gap-1">
          <p>Age verification (Challenge 25) in effect. 18+ only.</p>
          <p>&copy; {new Date().getFullYear()} WOW Vape & Snacks Ulverston. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}