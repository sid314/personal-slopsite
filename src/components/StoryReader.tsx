import { BookOpen, ArrowDown } from "lucide-react";
import StoryPage from "./StoryPage";
import { TIMELINE } from "../data/timeline";

export default function StoryReader() {
  return (
    <section className="py-20 px-4 md:px-0 relative bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')]">
      {/* HEADER */}
      <div className="max-w-2xl mx-auto text-center mb-16 relative z-10">
        <h2 className="text-4xl font-black uppercase italic flex items-center justify-center gap-3">
          <BookOpen className="text-comic-red" size={40} /> Origin Stories
        </h2>
        <p className="font-bold text-gray-500 mt-2 flex items-center justify-center gap-2">
          SCROLL TO READ <ArrowDown size={16} className="animate-bounce" />
        </p>
      </div>

      {/* THE TIMELINE STACK */}
      <div className="max-w-3xl mx-auto relative">
        {/* The Spine Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-2 bg-black -translate-x-1/2 z-0 opacity-20"></div>

        <div className="space-y-24 pb-12">
          {TIMELINE.map((event, i) => (
            <StoryPage
              key={event.title}
              data={event}
              pageIndex={i}
              totalPages={TIMELINE.length}
            />
          ))}
        </div>

        {/* --- THE ENDING: BLUEPRINT MODE --- */}
        <div className="relative z-10 flex flex-col items-center">
          {/* 1. Spine Terminator (CMYK Registration Marks) */}
          <div className="bg-white border-2 border-black p-2 mb-8 rotate-45 shadow-[4px_4px_0px_black] z-20">
            <div className="grid grid-cols-2 gap-1">
              <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
              <div className="w-3 h-3 bg-magenta-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-black rounded-full"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
