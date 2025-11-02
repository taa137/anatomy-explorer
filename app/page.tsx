import { ThemeProvider } from "@/components/theme-provider"
import HeroSection from "@/components/hero-section"
import AnatomyExplorer from "@/components/anatomy-explorer"
import AnatomyInfo from "@/components/anatomy-info"
import NavigationBar from "@/components/navigation-bar"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="anatomy-theme">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-teal-50">
        <NavigationBar />
        <HeroSection />
        <AnatomyExplorer />
        <AnatomyInfo />
        <Footer />
      </div>
    </ThemeProvider>
  )
}
