
import { Heart } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-chart-2 rounded-lg blur-sm opacity-75"></div>
        <div className="relative bg-gradient-to-br from-primary to-chart-2 p-2 rounded-lg">
          <Heart className="h-6 w-6 text-white fill-white" />
        </div>
      </div>
      <span className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
        BlackMatch
      </span>
    </div>
  );
}
