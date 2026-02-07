import Link from "next/link";
import { BookOpen, PenLine, Lock, Sparkles, ArrowRight, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen font-[family-name:var(--font-geist-sans)]">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">Journal</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-4 py-2"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors px-4 py-2 rounded-full"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-20 pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-muted px-4 py-1.5 rounded-full text-sm text-muted-foreground mb-8">
              <Sparkles className="h-4 w-4" />
              <span>Your thoughts, beautifully organized</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
              Write freely.
              <br />
              <span className="text-muted-foreground">Reflect deeply.</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              A beautiful, private space to capture your thoughts, track your
              journey, and find clarity through daily journaling.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/register"
                className="group flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-all px-8 py-3.5 rounded-full text-base font-medium shadow-lg shadow-primary/20"
              >
                Start Journaling
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/login"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors px-6 py-3.5 text-base font-medium"
              >
                I already have an account
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Preview Card */}
          <div className="mt-20 max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-2xl shadow-2xl shadow-black/5 p-8 relative">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/80" />
              </div>
              <div className="space-y-3">
                <div className="text-xs text-muted-foreground font-[family-name:var(--font-geist-mono)]">
                  February 8, 2025
                </div>
                <div className="text-lg font-medium">A Good Day</div>
                <div className="text-muted-foreground leading-relaxed text-sm">
                  Today I realized that the small moments are what make life
                  beautiful. The morning coffee, the quiet walk, the conversation
                  with a friend. I want to hold onto these feelings and remember
                  them on harder days...
                </div>
                <div className="flex gap-2 pt-2">
                  <span className="px-2.5 py-0.5 bg-primary/10 text-primary text-xs rounded-full font-medium">
                    gratitude
                  </span>
                  <span className="px-2.5 py-0.5 bg-primary/10 text-primary text-xs rounded-full font-medium">
                    reflection
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Everything you need to journal
            </h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Simple, thoughtful features designed for your daily writing
              practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                <PenLine className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Distraction-Free Writing
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                A clean, minimal editor that lets you focus on what matters most
                — your thoughts and words.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Private & Secure
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Your entries are protected with secure authentication. Your
                journal is yours alone.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Beautiful Experience
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Crafted with care for a delightful experience that makes you
                want to write every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Begin your journaling journey
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8">
            Join and start capturing the moments that matter to you.
          </p>
          <Link
            href="/register"
            className="group inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-all px-8 py-3.5 rounded-full text-base font-medium shadow-lg shadow-primary/20"
          >
            Create Free Account
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span className="text-sm">Journal</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Journal. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
