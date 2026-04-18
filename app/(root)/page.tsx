import { CTA, Features, Footer, Header, Hero } from "./components";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-surface">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
