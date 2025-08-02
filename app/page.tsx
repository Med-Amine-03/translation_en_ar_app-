"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Copy, RotateCcw, Languages, Loader2, ArrowRight, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function TranslatorApp() {
  const [inputText, setInputText] = useState("")
  const [outputText, setOutputText] = useState("")
  const [isTranslating, setIsTranslating] = useState(false)
  const { toast } = useToast()

const handleTranslate = async () => {
  if (!inputText.trim()) {
    toast({
      title: "Please enter text to translate",
      variant: "destructive",
    });
    return;
  }

  setIsTranslating(true);

  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: inputText.trim() }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "API error");
    }

    const data = await response.json();

    if (!data.translatedText) {
      throw new Error("Invalid response from translation API");
    }

    setOutputText(data.translatedText);

    toast({
      title: "Translation completed",
      description: "Your text has been translated successfully.",
    });
  } catch (error: any) {
    toast({
      title: "Translation failed",
      description: error.message || "Please try again later.",
      variant: "destructive",
    });
  } finally {
    setIsTranslating(false);
  }
};



  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "Copied to clipboard",
        description: "Text has been copied successfully.",
      })
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleClear = () => {
    setInputText("")
    setOutputText("")
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/20 via-black to-gray-900/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 py-6 sm:py-12 max-w-7xl">
        <div className="text-center mb-8 sm:mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="relative p-3 sm:p-4">
              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10" />
              <Languages className="relative h-8 w-8 sm:h-10 sm:w-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-thin tracking-wider text-white">AI Translator</h1>
          </div>
          <p className="text-sm sm:text-lg text-gray-300 max-w-2xl mx-auto font-light tracking-wide">
            Advanced English to Arabic translation with AI precision
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <Card className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 shadow-lg shadow-blue-500/50" />
                      <span className="text-sm font-medium text-gray-200 tracking-wide">English</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleClear}
                      className="text-gray-400 hover:text-white hover:bg-white/10 h-9 w-9 rounded-xl backdrop-blur-sm border border-white/5"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                  <Textarea
                    placeholder="Enter your English text here..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="min-h-[180px] sm:min-h-[220px] border-0 bg-transparent resize-none text-base sm:text-lg placeholder:text-gray-500 focus-visible:ring-0 text-white leading-relaxed"
                  />
                  <div className="flex items-center justify-between mt-6">
                    <span className="text-xs sm:text-sm text-gray-400 font-light">{inputText.length} characters</span>
                    {inputText && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(inputText)}
                        className="text-gray-400 hover:text-white hover:bg-white/10 h-9 px-3 rounded-xl backdrop-blur-sm border border-white/5"
                      >
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <Card className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/50" />
                      <span className="text-sm font-medium text-gray-200 tracking-wide">العربية</span>
                    </div>
                    {outputText && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(outputText)}
                        className="text-gray-400 hover:text-white hover:bg-white/10 h-9 px-3 rounded-xl backdrop-blur-sm border border-white/5"
                      >
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </Button>
                    )}
                  </div>
                  <div className="min-h-[180px] sm:min-h-[220px] text-base sm:text-lg text-right" dir="rtl">
                    {isTranslating ? (
                      <div className="flex items-center justify-center h-full">
                        <div className="flex items-center gap-4 text-gray-300">
                          <div className="relative">
                            <Loader2 className="h-6 w-6 animate-spin" />
                            <div className="absolute inset-0 h-6 w-6 animate-ping rounded-full bg-white/20" />
                          </div>
                          <span className="text-sm sm:text-base font-light">Translating...</span>
                        </div>
                      </div>
                    ) : outputText ? (
                      <p className="leading-relaxed text-white">{outputText}</p>
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <p className="text-gray-500 text-sm sm:text-base font-light">Translation will appear here</p>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-6">
                    <span className="text-xs sm:text-sm text-gray-400 font-light">{outputText.length} characters</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="flex justify-center mt-8 sm:mt-16">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-2xl blur-sm opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <Button
                onClick={handleTranslate}
                disabled={isTranslating || !inputText.trim()}
                className="relative px-8 sm:px-16 py-4 sm:py-6 text-base sm:text-lg font-medium bg-gray-800/80 backdrop-blur-sm text-white hover:bg-gray-700/80 transition-all duration-300 rounded-2xl border border-white/20 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isTranslating ? (
                  <>
                    <div className="flex items-center gap-3">
                      <Sparkles className="h-5 w-5 animate-pulse" />
                      <span>Translating...</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <Languages className="h-5 w-5" />
                      <span>Translate</span>
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mt-16 sm:mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Sparkles, title: "AI-Powered", desc: "Advanced neural networks" },
              { icon: Languages, title: "Context Aware", desc: "Understands nuances" },
              { icon: ArrowRight, title: "Lightning Fast", desc: "Instant translations" },
            ].map((feature, index) => (
              <div key={index} className="relative group">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10" />
                <div className="relative p-6 text-center">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/20">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-medium text-white mb-2 tracking-wide">{feature.title}</h3>
                  <p className="text-gray-400 text-sm font-light">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16 sm:mt-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-xl rounded-full border border-white/10">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <p className="text-xs sm:text-sm text-gray-400 font-light">Powered by Hugging Face AI Models</p>
          </div>
        </div>
      </div>
    </div>
  )
}
