import { BookOpen, Box, Gamepad2, Gauge, Monitor, Terminal, Trophy, type LucideIcon } from "lucide-react";

export interface Project {
  issue: string;
  title: string;
  subtitle: string;
  price: string;
  desc: string;
  color: string;
  icon: LucideIcon;
  href: string;
}

export const PROJECTS: Project[] = [
  {
    issue: "#001",
    title: "Femtocom",
    subtitle: "Dispatches from the serial line",
    price: "C / POSIX",
    desc: "A tiny serial terminal in C, tested on Linux, FreeBSD, and NuttX.",
    color: "bg-comic-blue",
    icon: Terminal,
    href: "https://github.com/sid314/femtocom",
  },
  {
    issue: "#002",
    title: "Pyfyle",
    subtitle: "The case of the missing milliseconds",
    price: "GO / PYTHON",
    desc: "Our team gave Python’s cProfile a terminal UI and a web dashboard to show where runtime goes.",
    color: "bg-comic-green",
    icon: Gauge,
    href: "https://github.com/mahwish-dev/pyfyle",
  },
  {
    issue: "#003",
    title: "Sugarcoated",
    subtitle: "Trouble in pixel paradise",
    price: "GODOT",
    desc: "Cheery pixels hide a dark twist in our 48-hour platformer. First place at the Vercera Game Jam.",
    color: "bg-comic-purple",
    icon: Gamepad2,
    href: "https://sid314.itch.io/sugarcoated",
  },
  {
    issue: "#004",
    title: "SoME 2025",
    subtitle: "An ant takes a shortcut",
    price: "PYTHON / MANIM",
    desc: "What’s the shortest walk between opposite corners of a cube? This animation unfolds the cube so you can see the ant’s route.",
    color: "bg-comic-blue",
    icon: Box,
    href: "https://github.com/sid314/SoME-2025",
  },
  {
    issue: "#005",
    title: "Terminal Blog",
    subtitle: "SSH in. Read a post.",
    price: "GO / SSH",
    desc: "A blog you read from the command line. Drop in a Markdown post and readers can SSH into the Go server to browse it.",
    color: "bg-comic-green",
    icon: BookOpen,
    href: "https://github.com/sid314/terminal-blog",
  },
  {
    issue: "#006",
    title: "Nitch Clone",
    subtitle: "System stats in ten color schemes",
    price: "GO / TOML",
    desc: "My take on nitch prints system info in the terminal. Pick a theme in a TOML file or override it for a single run.",
    color: "bg-comic-red",
    icon: Monitor,
    href: "https://github.com/sid314/nitch-clone",
  },
  {
    issue: "#008",
    title: "Rank Thing",
    subtitle: "Chocolate enters the Elo league",
    price: "RUBY / RAILS",
    desc: "I wanted to rank chocolates, cars, and planes. Pick a favorite in each matchup and the app updates the ratings.",
    color: "bg-comic-blue",
    icon: Trophy,
    href: "https://github.com/sid314/rank-thing",
  },
];
