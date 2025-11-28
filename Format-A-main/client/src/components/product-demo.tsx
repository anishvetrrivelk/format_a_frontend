import { FileText, CheckCircle } from "lucide-react";

export default function ProductDemo() {
  return (
    <div className="relative max-w-6xl mx-auto">
      {/* Browser Window Mockup */}
      <div className="bg-slate-900 rounded-3xl shadow-2xl border-2 border-white/10 overflow-hidden backdrop-blur-xl">
        {/* Browser Chrome */}
        <div className="bg-slate-800/50 backdrop-blur-xl px-6 py-4 flex items-center gap-3 border-b border-white/10">
          <div className="flex gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-red-500 shadow-lg"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-yellow-500 shadow-lg"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-green-500 shadow-lg"></div>
          </div>
          <div className="flex-1 mx-6">
            <div className="bg-slate-900/80 backdrop-blur-xl rounded-lg px-4 py-2 text-sm text-slate-400 border border-white/10 font-mono">
              formata.app/editor
            </div>
          </div>
        </div>
        
        {/* Content Area */}
        <div className="bg-gradient-to-br from-slate-900 via-purple-950/30 to-slate-900 p-10">
          <div className="grid grid-cols-2 gap-8">
            {/* Left Side - Editor */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 text-purple-400" />
                <span className="font-black text-white text-lg">Document Editor</span>
              </div>
              <div className="space-y-4">
                <div className="h-3 bg-slate-700/50 rounded-lg w-3/4 animate-pulse"></div>
                <div className="h-3 bg-slate-700/50 rounded-lg w-full"></div>
                <div className="h-3 bg-slate-700/50 rounded-lg w-5/6"></div>
                <div className="h-3 bg-gradient-to-r from-purple-500/50 to-blue-500/50 rounded-lg w-2/3 shadow-lg shadow-purple-500/20"></div>
                <div className="h-3 bg-slate-700/50 rounded-lg w-full"></div>
                <div className="h-3 bg-slate-700/50 rounded-lg w-4/5"></div>
              </div>
            </div>
            
            {/* Right Side - Preview */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span className="font-black text-white text-lg">IEEE Preview</span>
              </div>
              <div className="space-y-4">
                <div className="h-2.5 bg-slate-600/50 rounded-lg w-2/3"></div>
                <div className="h-2.5 bg-slate-600/50 rounded-lg w-full"></div>
                <div className="h-2.5 bg-slate-600/50 rounded-lg w-5/6"></div>
                <div className="h-2.5 bg-slate-600/50 rounded-lg w-3/4"></div>
                <div className="h-2.5 bg-slate-600/50 rounded-lg w-full"></div>
                <div className="h-2.5 bg-slate-600/50 rounded-lg w-4/5"></div>
              </div>
            </div>
          </div>
          
          {/* Bottom Action Bar */}
          <div className="mt-8 bg-white/5 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
              <span className="text-sm text-slate-300 font-semibold">Auto-saving...</span>
            </div>
            <div className="flex gap-3">
              <div className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl text-sm font-black shadow-lg shadow-purple-500/30 hover:scale-105 transition-transform cursor-pointer">
                Export PDF
              </div>
              <div className="px-6 py-3 bg-white/10 backdrop-blur-xl text-white rounded-xl text-sm font-black border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
                Export DOCX
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute -top-6 -right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-2xl text-sm font-black shadow-2xl shadow-green-500/50 border-2 border-white/20">
        ✓ IEEE Compliant
      </div>
      <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-2xl text-sm font-black shadow-2xl shadow-purple-500/50 border-2 border-white/20">
        ⚡ 30s Processing
      </div>
    </div>
  );
}
