import { Cpu, Gamepad2, Gauge, GraduationCap, Satellite, Trophy, Waves, Flag, Palette, Users, type LucideIcon } from "lucide-react";

export interface TimelineEvent {
  year: string;
  title: string;
  role: string;
  company: string;
  desc: string;
  icon: LucideIcon;
  color: string;
}

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2025 – 2029 (expected)",
    title: "The Academy",
    role: "B.Tech, Computer Engineering",
    company: "ZHCET, Aligarh Muslim University",
    desc: "From Don Bosco Senior Secondary School in Gorakhpur to the engineering labs in Aligarh. Current CPI: 8.68/10.",
    icon: GraduationCap,
    color: "bg-comic-blue",
  },
  {
    year: "Aug 2025 – present",
    title: "32 MICROSECONDS",
    role: "Payload Subsystem Team Member",
    company: "SS AMU SAT",
    desc: "The payload gets 32 microseconds per slot. I worked on the STM32 and Raspberry Pi CM4 boards and verified timing and data integrity on the prototype at IN-SPACe.",
    icon: Satellite,
    color: "bg-comic-yellow",
  },
  {
    year: "Sep 2025",
    title: "Operation: Deep Dive",
    role: "CS Team Member",
    company: "MTS-AUV ZHCET",
    desc: "I joined the CS team at MTS-AUV ZHCET to work on how robots see, navigate, and communicate underwater.",
    icon: Waves,
    color: "bg-comic-purple",
  },
  {
    year: "Joined Sep 2025",
    title: "Graphic design at CodeChef",
    role: "Former graphic designer",
    company: "CodeChef ZHCET Chapter",
    desc: "I worked on graphic design for the ZHCET chapter of CodeChef.",
    icon: Palette,
    color: "bg-comic-red",
  },
  {
    year: "Joined Oct 2025",
    title: "Volunteering at GDGC",
    role: "Former volunteer",
    company: "Google Developer Groups on Campus ZHCET",
    desc: "I volunteered with the student developer community at ZHCET.",
    icon: Users,
    color: "bg-comic-green",
  },
  {
    year: "2025",
    title: "MTS Nanda Student Innovation Award",
    role: "First prize",
    company: "MTS-AUV ZHCET",
    desc: "Our team won first prize in Chennai for proposing a way for autonomous underwater vehicles to build 3D maps. Our idea used a physics-informed neural radiance field to account for how light travels through water.",
    icon: Trophy,
    color: "bg-comic-yellow",
  },
  {
    year: "Jan – Jun 2026",
    title: "The Big Squeeze",
    role: "Intern",
    company: "Nexcope Private Limited",
    desc: "At Nexcope I optimized a low-power image codec that reached 80× compression on satellite images. Next came color, then video, then the jump from a Raspberry Pi to an ESP32-S3 camera streaming over UART.",
    icon: Cpu,
    color: "bg-comic-red",
  },
  {
    year: "Jan 2026",
    title: "GDGC Winter of Code",
    role: "Second place · Best Freshers Team",
    company: "Pyfyle",
    desc: "We built Pyfyle so you can see which functions take up the most time in a Python program. It displays cProfile results in a terminal or a browser.",
    icon: Gauge,
    color: "bg-comic-green",
  },
  {
    year: "Feb 2026",
    title: "AMU ROVC 4.0",
    role: "Organizing team",
    company: "MTS-AUV ZHCET",
    desc: "I helped organize the fourth AMU Remotely Operated Underwater Vehicle Challenge in Aligarh. Teams from across India brought their robots to the pool to test how precisely they could maneuver and handle objects underwater.",
    icon: Flag,
    color: "bg-comic-blue",
  },
  {
    year: "Apr 2026",
    title: "Vercera Game Jam",
    role: "First place",
    company: "Sugarcoated",
    desc: "We had 48 hours to make a game. Our team built Sugarcoated in Godot: a platformer whose cheerful pixel art hides a dark turn in the story. It took first place at Vercera.",
    icon: Gamepad2,
    color: "bg-comic-purple",
  },
];
