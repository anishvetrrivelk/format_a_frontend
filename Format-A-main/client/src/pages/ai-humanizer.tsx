import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Sparkles, Download } from "lucide-react";
import { saveAs } from 'file-saver';

// A simplified version of the main navigation for this page
const SimpleNav = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-purple-200 shadow-lg">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <a href="/" className="flex items-center gap-3 group">
          <img
            src="/Format A.png"
            alt="Format A Logo"
            className="h-12 w-auto object-contain group-hover:scale-110 transition-transform"
          />
        </a>
        <Button
          onClick={() => window.location.href = "/try"}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold"
        >
          Go to Formatter
        </Button>
      </div>
    </div>
  </nav>
);

export default function AiHumanizerPage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleHumanize = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setOutputText("This is a placeholder for the humanized text. The real process would involve an API call to a backend service that performs the text transformation.");
      setIsLoading(false);
    }, 1500);
  };

  const handleDownload = () => {
    if (outputText) {
      const blob = new Blob([outputText], { type: "text/plain;charset=utf-8" });
      saveAs(blob, "humanized_text.txt");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <SimpleNav />

      <main className="pt-32 pb-20 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 leading-tight">
            AI to Human Text Converter
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-light">
            Paste your AI-generated text below to make it sound more natural and bypass AI detectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Input Area */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Text</h2>
            <Textarea
              placeholder="Paste your AI-generated text here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full h-96 text-base resize-none"
            />
          </div>

          {/* Output Area */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Humanized Text</h2>
            <Textarea
              placeholder="Your human-like text will appear here..."
              value={outputText}
              readOnly
              className="w-full h-96 text-base resize-none bg-gray-50"
            />
          </div>
        </div>

        <div className="flex justify-center items-center gap-4 mt-12">
          <Button
            onClick={handleHumanize}
            disabled={isLoading || !inputText}
            size="lg"
            className="px-8 py-7 text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl shadow-lg hover:scale-105 transition-transform"
          >
            {isLoading ? (
              "Humanizing..."
            ) : (
              <>
                <Sparkles className="w-6 h-6 mr-3" />
                Humanize Text
              </>
            )}
          </Button>
          <Button
            onClick={handleDownload}
            disabled={!outputText}
            size="lg"
            variant="outline"
            className="px-8 py-7 text-xl font-bold border-2 border-green-500 text-green-700 hover:bg-green-50 hover:border-green-600 rounded-xl shadow-lg hover:scale-105 transition-transform"
          >
            <Download className="w-6 h-6 mr-3" />
            Download Result
          </Button>
        </div>
      </main>
    </div>
  );
}
