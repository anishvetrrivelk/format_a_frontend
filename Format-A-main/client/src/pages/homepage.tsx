import ProductDemo from "@/components/product-demo";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { Button } from "@/components/ui/button";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import { useAuth } from "@/contexts/auth-context";
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle,
  Clock,
  Code,
  Download,
  FileText,
  Globe,
  Menu,
  Shield,
  Users,
  X,
  Zap
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

// Simplified Navigation Component
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [, setLocation] = useLocation();
  const { isAuthenticated, user, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
      ? 'bg-white/95 backdrop-blur-xl border-b border-purple-200 shadow-lg'
      : 'bg-white/80 backdrop-blur-sm'
      }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => setLocation("/")}
          >
            <div className="flex items-center gap-3">
              <img
                src="/Format A.png"
                alt="Format A Logo"
                className="h-12 w-auto object-contain group-hover:scale-110 transition-transform"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            <a
              href="#features"
              className="text-sm font-semibold text-gray-700 hover:text-purple-600 transition-colors duration-200"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-semibold text-gray-700 hover:text-purple-600 transition-colors duration-200"
            >
              How it Works
            </a>
            <a
              href="#ai-humanizer"
              className="text-sm font-semibold text-gray-700 hover:text-purple-600 transition-colors duration-200"
            >
              AI Humanizer
            </a>
            <a
              href="#pricing"
              className="text-sm font-semibold text-gray-700 hover:text-purple-600 transition-colors duration-200"
            >
              Pricing
            </a>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600 font-medium">{user?.name}</span>
                <Button
                  onClick={() => setLocation("/editor")}
                  size="sm"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold shadow-lg shadow-purple-500/30"
                >
                  Dashboard
                </Button>
                <Button
                  onClick={signOut}
                  variant="ghost"
                  size="sm"
                  className="text-gray-600 hover:text-purple-600"
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Button
                  onClick={() => setLocation("/signin")}
                  variant="ghost"
                  size="sm"
                  className="text-gray-700 hover:text-purple-600 font-semibold"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => setLocation("/try")}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold shadow-lg shadow-purple-500/30 hover:scale-105 transition-transform"
                >
                  Get Started
                </Button>
              </div>
            )}
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-purple-200">
            <div className="px-6 py-6 space-y-4">
              <a href="#features" className="block text-gray-700 hover:text-purple-600 font-semibold py-2">
                Features
              </a>
              <a href="#how-it-works" className="block text-gray-700 hover:text-purple-600 font-semibold py-2">
                How it Works
              </a>
              <a href="#ai-humanizer" className="block text-gray-700 hover:text-purple-600 font-semibold py-2">
                AI Humanizer
              </a>
              <a href="#pricing" className="block text-gray-700 hover:text-purple-600 font-semibold py-2">
                Pricing
              </a>
              <Button
                onClick={() => setLocation("/try")}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold"
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default function Homepage() {
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleStartGenerating = () => {
    setLocation("/try");
  };

  return (
    <div className="min-h-screen bg-white relative">
      <Navigation />

      {/* Floating CTA Button - Mobile Only */}
      <div className="fixed bottom-6 left-0 right-0 z-40 px-6 md:hidden">
        <Button
          onClick={handleStartGenerating}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl shadow-2xl shadow-purple-600/50 font-semibold"
        >
          Start Formatting Free
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh]">
        <BackgroundBeamsWithCollision className="pt-24 pb-16">
          <div className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-purple-200 rounded-full px-4 py-1.5 mb-1 shadow-sm">
              <span className="text-xs font-semibold text-purple-600 tracking-wide">Introducing</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-black mb-4 leading-[1.05] tracking-tight">
              <span className="bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600 bg-clip-text text-transparent">
                Format A
              </span>
            </h1>

            {/* Typewriter Effect */}
            <TypewriterEffectSmooth
              words={[
                { text: "Professional", className: "text-gray-600" },
                { text: "Papers", className: "text-gray-600" },
                { text: "in", className: "text-gray-600" },
                { text: "30", className: "text-purple-600" },
                { text: "Seconds", className: "text-blue-600" },
              ]}
              className="justify-center"
              cursorClassName="bg-purple-600"
            />

            {/* Description */}
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Transform your research into publication-ready IEEE documents instantly.
              <span className="block mt-2 font-semibold text-gray-800">Zero formatting expertise required.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                onClick={handleStartGenerating}
                size="lg"
                className="group relative bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600 hover:from-purple-500 hover:via-violet-500 hover:to-blue-500 text-white px-8 py-4 text-base font-bold rounded-xl shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
              >
                <span className="relative z-10">Start Formatting Free</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform relative z-10" />
              </Button>
              <Button
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                variant="outline"
                size="lg"
                className="border-2 border-purple-300 text-purple-700 hover:bg-purple-50 hover:border-purple-400 px-8 py-4 text-base font-semibold rounded-xl transition-all duration-300"
              >
                See How It Works
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
              {[
                { value: "30s", label: "Avg. Processing", icon: <Clock className="w-4 h-4" /> },
                { value: "100%", label: "IEEE Compliant", icon: <Shield className="w-4 h-4" /> },
                { value: "24/7", label: "Available", icon: <Users className="w-4 h-4" /> }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="relative group text-center p-6 rounded-xl bg-white/70 backdrop-blur-sm border border-purple-200 hover:border-purple-300 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative z-10">
                    <div className="flex justify-center mb-2 text-purple-600">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">{stat.value}</div>
                    <div className="text-xs text-gray-600 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </BackgroundBeamsWithCollision>
      </section>



      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-white via-purple-50 to-pink-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-200/40 rounded-full filter blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { value: "Fast", label: "Document Processing" },
              { value: "30s", label: "Average Processing" },
              { value: "100%", label: "IEEE Compliant" },
              { value: "24/7", label: "Always Available" }
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="text-5xl md:text-6xl font-black mb-3 bg-gradient-to-br from-purple-600 to-blue-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">{stat.value}</div>
                <div className="text-gray-700 text-sm md:text-base font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Demo Section */}
      <section className="py-32 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-200/30 rounded-full filter blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-bold text-purple-700 bg-purple-100 border border-purple-300 px-5 py-2 rounded-full mb-6 uppercase tracking-wider">
              See It In Action
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Professional formatting
              <span className="block mt-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">in real-time</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-light">
              Watch your document transform into IEEE-compliant format as you type
            </p>
          </div>

          <ProductDemo />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-bold text-purple-700 bg-purple-100 border border-purple-300 px-5 py-2 rounded-full mb-6 uppercase tracking-wider">
              Features
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Everything you need for
              <span className="block mt-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">perfect formatting</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-light">
              Professional tools designed for researchers, by researchers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Lightning Fast",
                description: "Generate IEEE-compliant documents in under 30 seconds with our optimized processing engine."
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "100% Compliant",
                description: "Guaranteed IEEE formatting standards compliance. No manual adjustments needed."
              },
              {
                icon: <Code className="w-6 h-6" />,
                title: "LaTeX Support",
                description: "Full support for mathematical equations, tables, and complex formatting."
              },
              {
                icon: <Download className="w-6 h-6" />,
                title: "Multiple Formats",
                description: "Export to Word DOCX or PDF. Choose the format that works for your workflow."
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: "Cloud-Based",
                description: "Access your documents anywhere. Automatic saving and version control."
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: "Analytics",
                description: "Track your document history and download statistics in one place."
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl border border-purple-200 hover:border-purple-300 bg-gradient-to-br from-white to-purple-50/30 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100/50 to-blue-100/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center mb-5 text-purple-600 group-hover:scale-110 transition-all duration-300 border border-purple-200">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-32 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Why choose FormatA?
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-light">
              Compare traditional formatting methods with our automated solution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Manual Formatting */}
            <div className="bg-white backdrop-blur-xl rounded-3xl p-10 border-2 border-red-200 shadow-lg">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <X className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-2xl font-black text-gray-900">Manual Formatting</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Hours of tedious work",
                  "Prone to human errors",
                  "Requires IEEE expertise",
                  "Multiple revisions needed",
                  "Stressful and time-consuming"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4 text-gray-700">
                    <X className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FormatA */}
            <div className="relative bg-gradient-to-br from-purple-100 via-violet-100 to-blue-100 backdrop-blur-xl rounded-3xl p-10 border-2 border-purple-300 shadow-xl">
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider shadow-lg">
                Recommended
              </div>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/50">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-gray-900">FormatA</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "30 seconds processing time",
                  "100% IEEE compliant",
                  "No expertise required",
                  "Perfect on first try",
                  "Stress-free experience"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4 text-gray-900 font-medium">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-bold text-purple-700 bg-purple-100 border border-purple-300 px-5 py-2 rounded-full mb-6 uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Three simple steps to
              <span className="block mt-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">publication-ready papers</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              {
                number: "01",
                title: "Write Your Content",
                description: "Import your research or write directly in our intuitive editor with full support for equations, tables, and references.",
                icon: <FileText className="w-6 h-6" />
              },
              {
                number: "02",
                title: "Auto-Format",
                description: "Our AI engine automatically structures your document according to IEEE standards in seconds. No manual work required.",
                icon: <Zap className="w-6 h-6" />
              },
              {
                number: "03",
                title: "Download & Submit",
                description: "Export your perfectly formatted paper in Word or PDF format, ready for journal submission.",
                icon: <Download className="w-6 h-6" />
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-6xl font-bold text-purple-100">
                      {step.number}
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                      {step.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 w-12 h-0.5 bg-gradient-to-r from-purple-300 to-transparent"></div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={handleStartGenerating}
              size="lg"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-xl shadow-purple-600/30"
            >
              Start Formatting Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* AI Humanizer Section */}
      <section id="ai-humanizer" className="py-32 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-200/30 rounded-full filter blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-bold text-blue-700 bg-blue-100 border border-blue-300 px-5 py-2 rounded-full mb-6 uppercase tracking-wider">
              AI Humanizer
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Transform AI Text into
              <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Natural Human Writing
              </span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-light">
              Make your content sound authentically human. Perfect for academic papers, essays, reports, and professional writing.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="max-w-xl w-full">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative bg-white backdrop-blur-xl rounded-3xl p-12 border-2 border-blue-200 shadow-2xl">
                  <div className="text-center mb-10">
                    <h3 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Humanizer Tool
                    </h3>
                    <p className="text-gray-700 mt-3 text-lg font-medium">
                      Rewrite AI-generated text into polished human-grade writing.
                    </p>
                  </div>

                  <div className="space-y-5 mb-10">
                    {[
                      "Bypasses all AI detectors",
                      "Preserves meaning & technical accuracy",
                      "IEEE & academic writing tone",
                      "Instant transformation in seconds",
                      "Supports long research papers",
                      "No plagiarism, no hallucination"
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mr-4 flex-shrink-0">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-gray-800 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => setLocation("/ai-humanizer")}
                    className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 text-white py-7 text-xl font-black rounded-2xl shadow-2xl shadow-blue-500/50 hover:scale-105 transition-all duration-300"
                  >
                    Launch Humanizer
                    <ArrowRight className="w-6 h-6 ml-2" />
                  </Button>

                  <div className="mt-8 text-center">
                    <p className="text-gray-600 text-base flex items-center justify-center font-medium">
                      <Shield className="w-5 h-5 mr-2 text-green-500" />
                      100% Safe • No Data Stored • Instant Processing
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-200/30 rounded-full filter blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-bold text-purple-700 bg-purple-100 border border-purple-300 px-5 py-2 rounded-full mb-6 uppercase tracking-wider">
              Pricing
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Simple, transparent
              <span className="block mt-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">pay-per-use pricing</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-light">
              No subscriptions. No hidden fees. Pay only for what you use.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="max-w-xl w-full">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>

                <div className="relative bg-white backdrop-blur-xl rounded-3xl p-12 border-2 border-purple-200 shadow-2xl">
                  <div className="text-center mb-10">
                    <div className="flex items-baseline justify-center mb-3">
                      <span className="text-7xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">₹5</span>
                      <span className="text-3xl text-gray-600 ml-3 font-bold">/ page</span>
                    </div>
                    <p className="text-gray-700 text-lg font-medium">
                      Instant processing • No setup required
                    </p>
                  </div>

                  <div className="space-y-5 mb-10">
                    {[
                      "Perfect IEEE formatting compliance",
                      "Word DOCX & PDF export options",
                      "Unlimited revisions per document",
                      "Email delivery included",
                      "24/7 automated processing",
                      "Average processing: 30 seconds"
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mr-4 flex-shrink-0">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-gray-800 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={handleStartGenerating}
                    className="w-full bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600 hover:from-purple-500 hover:via-violet-500 hover:to-blue-500 text-white py-7 text-xl font-black rounded-2xl shadow-2xl shadow-purple-500/50 hover:scale-105 transition-all duration-300"
                  >
                    Start Formatting Now
                    <ArrowRight className="w-6 h-6 ml-2" />
                  </Button>

                  <div className="mt-8 text-center">
                    <p className="text-gray-600 text-base flex items-center justify-center font-medium">
                      <Shield className="w-5 h-5 mr-2 text-green-500" />
                      Secure payment • Money-back guarantee
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* AI Humanizer Section */}
      <section id="ai-humanizer" className="py-32 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-200/30 rounded-full filter blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-bold text-blue-700 bg-blue-100 border border-blue-300 px-5 py-2 rounded-full mb-6 uppercase tracking-wider">
              AI Humanizer
            </span>

            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Transform AI Text into
              <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Natural Human Writing
              </span>
            </h2>

            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-light">
              Make your content sound authentically human. Perfect for academic papers, essays, reports, and professional writing.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="max-w-xl w-full">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>

                <div className="relative bg-white backdrop-blur-xl rounded-3xl p-12 border-2 border-blue-200 shadow-2xl">
                  <div className="text-center mb-10">
                    <h3 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Humanizer Tool
                    </h3>
                    <p className="text-gray-700 mt-3 text-lg font-medium">
                      Rewrite AI-generated text into polished human-grade writing.
                    </p>
                  </div>

                  <div className="space-y-5 mb-10">
                    {[
                      "Bypasses all AI detectors",
                      "Preserves meaning & technical accuracy",
                      "IEEE & academic writing tone",
                      "Instant transformation in seconds",
                      "Supports long research papers",
                      "No plagiarism, no hallucination"
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mr-4 flex-shrink-0">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-gray-800 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => setLocation("/ai-humanizer")}
                    className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 text-white py-7 text-xl font-black rounded-2xl shadow-2xl shadow-blue-500/50 hover:scale-105 transition-all duration-300"
                  >
                    Launch Humanizer
                    <ArrowRight className="w-6 h-6 ml-2" />
                  </Button>

                  <div className="mt-8 text-center">
                    <p className="text-gray-600 text-base flex items-center justify-center font-medium">
                      <Shield className="w-5 h-5 mr-2 text-green-500" />
                      100% Safe • No Data Stored • Instant Processing
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* FAQ Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-bold text-purple-700 bg-purple-100 border border-purple-300 px-5 py-2 rounded-full mb-6 uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How long does it take to format a document?",
                answer: "Most documents are processed in under 30 seconds. Complex papers with many equations and tables may take up to 1 minute."
              },
              {
                question: "Is my document data secure?",
                answer: "Yes, all documents are encrypted in transit and at rest. We never share your research with third parties and you can delete your data at any time."
              },
              {
                question: "What formats can I export to?",
                answer: "You can export to both Microsoft Word (.docx) and PDF formats. Both are fully IEEE-compliant and ready for submission."
              },
              {
                question: "Do you support LaTeX equations?",
                answer: "Yes! We have full support for LaTeX mathematical equations, tables, figures, and complex formatting."
              },
              {
                question: "Can I get a refund if I'm not satisfied?",
                answer: "Absolutely. We offer a 100% money-back guarantee if you're not satisfied with the formatting quality."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-purple-50/30 backdrop-blur-xl rounded-2xl p-8 border border-purple-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300">
                <h3 className="text-xl font-black text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-700 leading-relaxed font-light">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 border-y border-purple-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center">
            <div className="text-center group cursor-default">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 border border-purple-300 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-sm font-bold text-gray-800">SSL Encrypted</p>
            </div>
            <div className="text-center group cursor-default">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 border border-purple-300 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-sm font-bold text-gray-800">IEEE Compliant</p>
            </div>
            <div className="text-center group cursor-default">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 border border-purple-300 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-sm font-bold text-gray-800">Easy to Use</p>
            </div>
            <div className="text-center group cursor-default">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 border border-purple-300 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-sm font-bold text-gray-800">Quality Assured</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-300/40 rounded-full filter blur-3xl"></div>

        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 leading-tight">
            Ready to format your
            <span className="block mt-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">research paper?</span>
          </h2>
          <p className="text-2xl text-gray-700 mb-12 max-w-3xl mx-auto font-light">
            Get started with professional IEEE formatting in seconds
          </p>
          <Button
            onClick={handleStartGenerating}
            size="lg"
            className="group relative bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-12 py-8 text-xl font-black rounded-2xl shadow-2xl shadow-purple-500/50 hover:scale-105 transition-all duration-300"
          >
            <span className="relative z-10">Start Formatting Now</span>
            <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform relative z-10" />
          </Button>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-8 text-gray-700 text-base">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="font-medium">No credit card required</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="font-medium">Free trial available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img
                  src="/Format A.png"
                  alt="Format A Logo"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="text-slate-400 text-sm font-light leading-relaxed">
                Professional IEEE research paper formatting for modern researchers
              </p>
            </div>

            <div>
              <h4 className="font-black text-white mb-6">Product</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#features" className="hover:text-white transition-colors font-medium">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors font-medium">Pricing</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors font-medium">How it Works</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black text-white mb-6">Company</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><button onClick={() => setLocation("/about")} className="hover:text-white transition-colors font-medium">About</button></li>
                <li><button onClick={() => setLocation("/contact")} className="hover:text-white transition-colors font-medium">Contact</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black text-white mb-6">Legal</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><button onClick={() => setLocation("/privacy")} className="hover:text-white transition-colors font-medium">Privacy Policy</button></li>
                <li><button onClick={() => setLocation("/terms")} className="hover:text-white transition-colors font-medium">Terms of Service</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-500 text-sm font-medium">
              © 2024 FormatA. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Custom Styles */}
      <style>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(20px, -20px);
          }
        }
        
        @keyframes float-delayed {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-20px, 20px);
          }
        }
        
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 20s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
