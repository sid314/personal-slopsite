const currentWork = [
  {
    title: "Underwater reconstruction & crack detection",
    label: "Research in progress",
    description: "Are cracks easier to spot in raw underwater footage or in a reconstructed view? I’m comparing detections on camera frames with those on views rendered using physics-based 3D Gaussian splatting.",
  },
  {
    title: "Agent-guided AGV",
    label: "Research in progress",
    description: "I’m working to shorten the delay between what an automated guided vehicle sees and how it moves. The system pairs a vision-language-action model with simultaneous localization and mapping (SLAM).",
  },
  {
    title: "AMU ROVC 5.0",
    label: "Competition team",
    description: "I’m part of the MTS-AUV ZHCET team working on the fifth edition of AMU’s Remotely Operated Underwater Vehicle Challenge.",
  },
];

export default function Workbench() {
  return (
    <section aria-labelledby="workbench-title" className="border-b-4 border-black bg-comic-yellow px-8 py-12 md:p-12">
      <h2 id="workbench-title" className="mb-6 text-3xl md:text-4xl font-black uppercase italic tracking-tighter leading-none">
        Meanwhile, on the workbench…
      </h2>
      <div className="grid gap-5 md:grid-cols-3">
        {currentWork.map(({ title, label, description }) => (
          <article key={title} className="border-2 border-black bg-paper p-4 shadow-[4px_4px_0px_0px_black]">
            <span className="bg-black px-1 font-mono text-xs font-bold uppercase tracking-widest text-white">{label}</span>
            <h3 className="my-3 text-xl font-black uppercase italic tracking-tighter leading-none">{title}</h3>
            <p className="leading-relaxed">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
