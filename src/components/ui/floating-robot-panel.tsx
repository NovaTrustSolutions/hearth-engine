import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Play, Pause, RotateCcw, Zap, Eye, EyeOff, Settings, X, Minimize2 } from 'lucide-react';

interface FloatingRobotPanelProps {
  onRobotAction?: (action: string, value?: number) => void;
  className?: string;
}

export const FloatingRobotPanel: React.FC<FloatingRobotPanelProps> = ({ 
  onRobotAction, 
  className 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [rotationSpeed, setRotationSpeed] = useState([50]);
  const [isVisible, setIsVisible] = useState(true);
  const [energyLevel, setEnergyLevel] = useState([75]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    onRobotAction?.(isPlaying ? 'pause' : 'play');
  };

  const handleReset = () => {
    onRobotAction?.('reset');
  };

  const handleSpecialAction = () => {
    onRobotAction?.('special');
  };

  const handleVisibilityToggle = () => {
    setIsVisible(!isVisible);
    onRobotAction?.('visibility', isVisible ? 0 : 1);
  };

  if (!isExpanded) {
    return (
      <div className={`fixed top-24 right-6 z-40 ${className}`}>
        <Button
          onClick={() => setIsExpanded(true)}
          variant="default"
          size="sm"
          className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Settings className="w-4 h-4 mr-2" />
          Robot Controls
        </Button>
      </div>
    );
  }

  return (
    <div className={`fixed top-24 right-6 z-40 ${className}`}>
      <Card className="w-80 bg-white/95 backdrop-blur-md border-0 shadow-2xl">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-500" />
              Robot Control Panel
            </CardTitle>
            <div className="flex gap-1">
              <Button
                onClick={() => setIsExpanded(false)}
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:bg-gray-100"
              >
                <Minimize2 className="w-4 h-4" />
              </Button>
              <Button
                onClick={() => setIsExpanded(false)}
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Play/Pause Controls */}
          <div className="flex gap-2">
            <Button
              onClick={handlePlayPause}
              variant={isPlaying ? "outline" : "default"}
              size="sm"
              className="flex-1"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? 'Pause' : 'Play'}
            </Button>
            <Button
              onClick={handleReset}
              variant="outline"
              size="sm"
              className="flex-1"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>

          {/* Special Action */}
          <Button
            onClick={handleSpecialAction}
            variant="default"
            size="sm"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
          >
            <Zap className="w-4 h-4 mr-2" />
            Special Action
          </Button>

          {/* Rotation Speed Control */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Rotation Speed: {rotationSpeed[0]}%
            </label>
            <Slider
              value={rotationSpeed}
              onValueChange={setRotationSpeed}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          {/* Energy Level */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Energy Level: {energyLevel[0]}%
            </label>
            <Slider
              value={energyLevel}
              onValueChange={setEnergyLevel}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          {/* Visibility Toggle */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              Robot Visible
            </label>
            <Switch
              checked={isVisible}
              onCheckedChange={handleVisibilityToggle}
            />
          </div>

          {/* Status Indicators */}
          <div className="pt-2 border-t border-gray-200">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Status: {isPlaying ? 'Active' : 'Paused'}</span>
              <span>Mode: Interactive</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FloatingRobotPanel;
