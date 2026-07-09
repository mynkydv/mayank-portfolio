import { useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Work from './components/Work'
import About from './components/About'
import Experience from './components/Experience'
import TechStack from './components/TechStack'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AIChat from './components/AIChat'
import './App.css'

function App() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <div>
      <Navigation onChatClick={() => setChatOpen(true)} />
      <Hero />
      <Work />
      <About />
      <Experience />
      <TechStack />
      <Contact />
      <Footer />
      <AIChat open={chatOpen} onClose={() => setChatOpen(false)} />

      {/* Floating Chat Button */}
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 bg-[#1a1a2e] text-white px-5 py-3 rounded-full font-bold text-sm hover:bg-gray-700 transition shadow-xl z-40 flex items-center gap-2"
      >
        Ask my AI 💬
      </button>
    </div>
  )
}

export default App
