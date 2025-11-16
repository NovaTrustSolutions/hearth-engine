import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Info, X, Sparkles, MousePointer, Keyboard, Smartphone } from 'lucide-react';

interface RobotInteractionGuideProps {
  className?: string;
}

export const RobotInteractionGuide: React.FC<RobotInteractionGuideProps> = ({ 
  className 
}) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return (
      <div className={`fixed bottom-4 left-20 z-40 ${className}`}>
        <Button
          onClick={() => setIsVisible(true)}
          variant="outline"
          size="sm"
          className="bg-white/90 backdrop-blur-sm border-orange-300 text-orange-600 hover:bg-orange-50 shadow-lg"
        >
          <Info className="w-4 h-4 mr-2" />
          Show Robot Guide
        </Button>
      </div>
    );
  }

  return (
    <div className={`fixed bottom-4 left-20 z-40 ${className}`}>
      <Card className="w-80 bg-white/95 backdrop-blur-md border-0 shadow-2xl">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-500" />
              Robot Interaction Guide
            </CardTitle>
            <Button
              onClick={() => setIsVisible(false)}
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MousePointer className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-gray-700">Click and drag to rotate the robot</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-700">Pinch to zoom in/out on mobile</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Keyboard className="w-4 h-4 text-purple-500" />
              <span className="text-sm text-gray-700">Use control panel for advanced features</span>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-200">
            <h4 className="text-sm font-medium text-gray-800 mb-2">Control Panel Features:</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">Play/Pause</Badge>
                <span className="text-xs text-gray-600">Control robot animation</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">Reset</Badge>
                <span className="text-xs text-gray-600">Return to initial state</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">Special Action</Badge>
                <span className="text-xs text-gray-600">Trigger unique animations</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">Speed Control</Badge>
                <span className="text-xs text-gray-600">Adjust rotation speed</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              The 3D robot enhances your experience with interactive technology
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RobotInteractionGuide;
