import type { TrackIconKey } from "@/data/types";
import { Code2, Cpu, ShieldCheck, Trophy } from "lucide-react";

interface TrackIconProps {
  icon: TrackIconKey;
  className?: string;
}

export function TrackIcon({ icon, className = "h-5 w-5" }: TrackIconProps) {
  switch (icon) {
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "trophy":
      return <Trophy className={className} aria-hidden="true" />;
  }
}
