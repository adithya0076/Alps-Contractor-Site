import { AlertTriangle } from "lucide-react";

export function ConstructionBanner() {
  return (
    <div className="bg-yellow-400 text-yellow-950 px-4 py-3 text-center border-b border-yellow-500/20 relative z-[60]">
      <div className="container mx-auto flex items-center justify-center gap-3 font-medium">
        <AlertTriangle className="h-5 w-5 shrink-0 animate-pulse" />
        <span>
          <span className="font-bold uppercase">New Website Under Construction</span>
          <span className="hidden sm:inline"> — We are fully operational and accepting new projects!</span>
        </span>
      </div>
    </div>
  );
}
