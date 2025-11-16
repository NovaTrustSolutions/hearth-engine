import { useEffect, useState } from "react";

interface AIRobotProps {
  isAnalyzing?: boolean;
  className?: string;
}

export const AIRobot = ({ isAnalyzing = false, className = "" }: AIRobotProps) => {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <div className={`relative transition-all duration-300 ${isAnalyzing ? 'animate-bounce' : 'hover:scale-110'}`}>
        {/* Robot body */}
        <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--brand-rose))] rounded-2xl shadow-lg relative overflow-hidden">
          {/* Animated glow effect */}
          <div className={`absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl transition-opacity duration-500 ${isAnalyzing ? 'opacity-100' : 'opacity-60'}`} />
          
          {/* Eyes */}
          <div className="absolute top-4 left-3 right-3 flex justify-between">
            <div className={`w-2 h-2 bg-white rounded-full transition-transform duration-150 ${blink ? 'scale-y-0' : 'scale-y-100'}`} />
            <div className={`w-2 h-2 bg-white rounded-full transition-transform duration-150 ${blink ? 'scale-y-0' : 'scale-y-100'}`} />
          </div>
          
          {/* Mouth */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <div className={`w-3 h-1.5 border-2 border-white rounded-full border-t-0 transition-all duration-300 ${isAnalyzing ? 'animate-pulse' : ''}`} />
          </div>
          
          {/* Processing indicator */}
          {isAnalyzing && (
            <div className="absolute inset-x-2 bottom-1">
              <div className="flex justify-center space-x-0.5">
                <div className="w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
                <div className="w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '200ms' }} />
                <div className="w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '400ms' }} />
              </div>
            </div>
          )}
        </div>
        
        {/* Floating particles when analyzing */}
        {isAnalyzing && (
          <div className="absolute -top-2 -right-2 w-3 h-3">
            <div className="w-full h-full bg-[hsl(var(--brand-rose))] rounded-full animate-ping opacity-75" />
            <div className="absolute inset-0 w-full h-full bg-[hsl(var(--brand-rose))] rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
};

export default AIRobot;