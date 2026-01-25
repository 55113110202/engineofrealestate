import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Home, Search } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#2d2d2d]">
      <Header />

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center sm:py-32 relative overflow-hidden">
        {/* Animated Background Blobs matching Home */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
            style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '10%', left: '10%', animationDuration: '8s' }} />
          <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
            style={{ background: 'radial-gradient(circle, #C28E23 0%, transparent 70%)', bottom: '10%', right: '10%', animationDuration: '10s', animationDelay: '2s' }} />
        </div>

        <div className="space-y-6 max-w-2xl mx-auto relative z-10">
          {/* 404 Number Animation Effect */}
          <div className="relative">
            <h1 className="text-[120px] sm:text-[200px] font-thin leading-none tracking-tighter text-white/5 select-none font-instrument-serif">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl sm:text-5xl font-light tracking-widest text-[#D89E28] uppercase">
                Page Not Found
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <blockquote className="text-xl md:text-2xl font-light italic text-[#D89E28]/80 font-instrument-serif">
              "Not all those who wander are lost."
            </blockquote>
            <p className="text-sm text-gray-400 uppercase tracking-widest">— J.R.R. Tolkien</p>
          </div>

          <p className="text-lg font-light text-gray-300 sm:text-xl max-w-lg mx-auto leading-relaxed">
            While the page you're looking for seems to have moved or disappeared,
            your journey to finding the perfect property doesn't have to end here.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link href="/">
              <Button
                className="min-w-[180px] bg-[#D89E28] text-white hover:bg-[#b58b30] rounded-full text-base py-6 font-light shadow-lg transition-all"
              >
                <Home className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Link href="/properties">
              <Button
                variant="outline"
                className="min-w-[180px] border-[#D89E28] text-[#D89E28] hover:bg-[#D89E28]/10 rounded-full text-base py-6 font-light bg-transparent"
              >
                <Search className="mr-2 h-4 w-4" />
                Browse Properties
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
