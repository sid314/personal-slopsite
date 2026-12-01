import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Cpu, Zap, Shield } from "lucide-react";
import Workbench from "./components/Workbench";
import StoryReader from "./components/StoryReader";
import AboutFooter from "./components/AboutFooter";
import { socialProfiles } from "./data/contact";

export default function About() {
  return (
    <main className="min-h-screen max-w-5xl mx-auto font-sans text-ink border-x-2 border-black/5 bg-paper shadow-2xl">
      {/* 1. TOP BAR */}
      <nav className="p-6 border-b-4 border-black bg-white sticky top-0 z-50 flex justify-between items-center shadow-md">
        <Link
          to="/"
          className="flex items-center gap-2 font-black uppercase hover:text-comic-blue transition-colors group"
        >
          <ArrowLeft
            size={24}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span>Back to Shop</span>
        </Link>
        <div className="bg-black text-white px-3 py-1 text-xs font-bold -rotate-1 shadow-[2px_2px_0px_white]">
          CLASSIFIED FILE #892
        </div>
      </nav>

      {/* 2. HEADER */}
      <header className="p-8 md:p-12 bg-comic-yellow border-b-4 border-black text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,black_1px,transparent_1px)] bg-[length:10px_10px]" />

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative z-10"
        >
          <div className="inline-block bg-white border-2 border-black px-4 py-1 text-xs font-black mb-4 shadow-[4px_4px_0px_0px_black] rotate-2">
            SECRET ORIGIN STORY
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase italic leading-[0.85] text-black drop-shadow-[3px_3px_0px_white]">
            Behind <br /> the Mask
          </h1>
        </motion.div>
      </header>

      {/* 3. PROFILE CONTENT */}
      <div className="p-8 md:p-12 grid md:grid-cols-2 gap-12 border-b-4 border-black bg-white">
        {/* LEFT COL: Stats & Image */}
        <div>
          {/* "Mugshot" Frame */}
          <div className="comic-cover bg-white p-4 mb-8 -rotate-1 hover:rotate-0 transition-transform duration-300">
            <div className="aspect-square bg-comic-blue border-2 border-black flex items-center justify-center mb-4 relative overflow-hidden group">
              <Cpu
                size={80}
                className="text-white relative z-10 group-hover:scale-110 transition-transform duration-300"
                strokeWidth={1.5}
              />
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,black_25%,transparent_25%,transparent_50%,black_50%,black_75%,transparent_75%,transparent)] bg-[length:20px_20px]" />
            </div>
            <div className="text-center">
              <h2 className="font-black text-2xl uppercase">Abdullah Ahmad Siddiqui</h2>
              <p className="font-mono text-xs font-bold bg-black text-white inline-block px-2">
                COMPUTER ENGINEERING · ZHCET, AMU
              </p>

              {/* FIXED: Using Devicons classes instead of BrandIcons.tsx */}
              <div className="flex justify-center gap-4 mt-4">
                {socialProfiles.map(({ label, href, icon }) => (
                  <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="hover:opacity-70 transition-opacity">
                    <i className={`${icon} text-2xl`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Power Stats */}
          <div className="bg-white border-2 border-black p-6 shadow-[6px_6px_0px_0px_black]">
            <h3 className="font-black text-xl mb-4 border-b-2 border-black pb-2 flex items-center gap-2">
              <Zap size={20} className="fill-comic-yellow text-black" /> TROPHY SHELF
            </h3>
            <ul className="space-y-2 font-mono text-sm">
              <li><strong>MTS Nanda Award 2025</strong> · Team award, MTS-AUV ZHCET</li>
              <li><strong>Vercera Game Jam</strong> · 1st place</li>
              <li><strong>GDGC Winter of Code</strong> · 2nd place and Best Freshers Team</li>
            </ul>
          </div>
        </div>

        {/* RIGHT COL: The Story */}
        <div className="space-y-8">
          {/* Narration Box 1 */}
          <div className="bg-gray-50 border-2 border-black p-6 relative">
            <div className="absolute -top-3 left-6 bg-comic-yellow px-2 font-black text-xs border-2 border-black">
              PANEL 1: ALIGARH, INDIA
            </div>
            <p className="font-medium text-lg leading-relaxed">
              I’m studying Computer Engineering at Zakir Husain College of Engineering
              and Technology. At SS AMU SAT, I debug communication between payload
              boards. At MTS-AUV, I work with images taken underwater.
            </p>
          </div>

          {/* "Gadgets" / Skills List */}
          <div>
            <h3 className="font-black text-2xl uppercase mb-4 flex items-center gap-2">
              <Shield className="fill-black text-white" /> KNOWN GADGETS
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                "Embedded C / C++", "Python / Go", "STM32 / ESP32",
                "Raspberry Pi CM4 / Pico", "CAN / UART / RS485", "HackRF / RTL-SDR",
                "OpenCV / COLMAP", "NeRF / Gaussian Splatting", "ROS / ArduPilot",
                "Linux / FreeBSD / NuttX", "Neovim / tmux", "Oscilloscopes",
              ].map((tech) => (
                <div
                  key={tech}
                  className="border-2 border-black bg-white px-3 py-2 font-bold text-sm hover:bg-black hover:text-white transition-colors cursor-default shadow-[2px_2px_0px_0px_black]"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Workbench />
      <div className="relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black text-white px-6 py-2 font-black uppercase text-xl border-2 border-white rotate-[-2deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] z-10">
          The Timeline
        </div>
        <StoryReader />
      </div>
      <AboutFooter />
    </main>
  );
}
