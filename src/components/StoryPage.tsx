import { motion } from "framer-motion";
import type { TimelineEvent } from "../data/timeline";

interface StoryPageProps {
  data: TimelineEvent;
  pageIndex: number;
  totalPages: number;
}

export default function StoryPage({
  data,
  pageIndex,
  totalPages,
}: StoryPageProps) {
  return (
    <motion.div
      // CHANGED: Use 'whileInView' so it animates when you scroll to it
      initial={{ opacity: 0, y: 100, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-100px" }} // Triggers when 100px of the card is visible
      transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
      className="w-full max-w-2xl mx-auto bg-white border-4 border-black shadow-[8px_8px_0px_0px_black] p-4 md:p-6 relative z-10"
    >
      {/* 1. Header Strip (Narrator Box) */}
      <div className="flex justify-between items-start mb-4 border-b-2 border-black pb-2 border-dashed">
        <div className="bg-comic-yellow border-2 border-black px-3 py-1 text-xs font-black uppercase shadow-[2px_2px_0px_0px_black] rotate-[-1deg]">
          {data.year}
        </div>
        <div className="text-xs font-mono font-bold text-gray-400">
          PAGE {pageIndex + 1} OF {totalPages}
        </div>
      </div>

      <div className={`relative flex items-center gap-4 border-4 border-black p-4 mb-6 ${data.color}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle,black_1px,transparent_1px)] bg-[length:4px_4px] opacity-20 pointer-events-none z-10" />

        <data.icon aria-hidden="true" className="relative z-10 shrink-0 w-12 h-12 bg-white border-2 border-black p-2 -rotate-2" />
        <h3 className="relative z-10 bg-paper text-black px-2 py-1 border-2 border-black font-black text-2xl uppercase italic leading-none">
          {data.title}
        </h3>
      </div>

      {/* 3. The Story Text */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-1 w-8 bg-black"></div>
          <p className="font-black text-xl uppercase">
            {data.role} <span className="text-gray-400">@</span> {data.company}
          </p>
        </div>

        {/* Comic Narrative Box */}
        <div className="bg-gray-100 border-2 border-black p-4 relative">
          <p className="font-medium font-sans leading-relaxed text-lg">
            "{data.desc}"
          </p>
        </div>
      </div>

      {/* Decorative Corner */}
      <div className="absolute bottom-2 right-2 w-4 h-4 bg-black"></div>
    </motion.div>
  );
}
