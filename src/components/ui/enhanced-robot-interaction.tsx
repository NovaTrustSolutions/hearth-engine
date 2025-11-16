import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Zap, 
  Eye, 
  EyeOff, 
  Settings, 
  X, 
  Minimize2,
  Sparkles,
  Target,
  Heart,
  Battery,
  Wifi,
  Cpu,
  HardDrive,
  Activity,
  Lightbulb,
  Music,
  Volume2,
  VolumeX,
  Palette,
  Camera,
  Video,
  Download,
  Upload,
  Share2,
  Lock,
  Unlock,
  Shield,
  Star,
  Trophy,
  Gift,
  Rocket
} from 'lucide-react';

interface RobotState {
  isPlaying: boolean;
  rotationSpeed: number;
  isVisible: boolean;
  energyLevel: number;
  mood: 'happy' | 'excited' | 'calm' | 'focused' | 'playful';
  currentAction: string;
  performance: {
    cpu: number;
    memory: number;
    battery: number;
    temperature: number;
  };
  features: {
    voiceEnabled: boolean;
    colorMode: 'default' | 'rainbow' | 'stealth' | 'party';
    soundEffects: boolean;
    autoRotate: boolean;
    responsiveMode: boolean;
  };
}

interface EnhancedRobotInteractionProps {
  onRobotAction?: (action: string, value?: number | string) => void;
  className?: string;
}

export const EnhancedRobotInteraction: React.FC<EnhancedRobotInteractionProps> = ({ 
  onRobotAction, 
  className 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [robotState, setRobotState] = useState<RobotState>({
    isPlaying: true,
    rotationSpeed: 50,
    isVisible: true,
    energyLevel: 85,
    mood: 'happy',
    currentAction: 'idle',
    performance: {
      cpu: 45,
      memory: 62,
      battery: 78,
      temperature: 42
    },
    features: {
      voiceEnabled: false,
      colorMode: 'default',
      soundEffects: true,
      autoRotate: true,
      responsiveMode: true
    }
  });

  // Simulate robot performance monitoring
  useEffect(() => {
    const interval = setInterval(() => {
      setRobotState(prev => ({
        ...prev,
        performance: {
          cpu: Math.max(20, Math.min(80, prev.performance.cpu + (Math.random() - 0.5) * 10)),
          memory: Math.max(30, Math.min(90, prev.performance.memory + (Math.random() - 0.5) * 8)),
          battery: Math.max(10, Math.max(100, prev.performance.battery - 0.1)),
          temperature: Math.max(35, Math.min(55, prev.performance.temperature + (Math.random() - 0.5) * 3))
        }
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Mood cycling
  useEffect(() => {
    const moodInterval = setInterval(() => {
      const moods: RobotState['mood'][] = ['happy', 'excited', 'calm', 'focused', 'playful'];
      const randomMood = moods[Math.floor(Math.random() * moods.length)];
      setRobotState(prev => ({ ...prev, mood: randomMood }));
    }, 10000);

    return () => clearInterval(moodInterval);
  }, []);

  const handlePlayPause = useCallback(() => {
    const newState = !robotState.isPlaying;
    setRobotState(prev => ({ ...prev, isPlaying: newState }));
    onRobotAction?.(newState ? 'play' : 'pause');
  }, [robotState.isPlaying, onRobotAction]);

  const handleReset = useCallback(() => {
    setRobotState(prev => ({ 
      ...prev, 
      rotationSpeed: 50,
      currentAction: 'reset'
    }));
    onRobotAction?.('reset');
  }, [onRobotAction]);

  const handleSpecialAction = useCallback(() => {
    const actions = ['dance', 'wave', 'spin', 'jump', 'glow'];
    const randomAction = actions[Math.floor(Math.random() * actions.length)];
    setRobotState(prev => ({ 
      ...prev, 
      currentAction: randomAction,
      mood: 'excited'
    }));
    onRobotAction?.('special', randomAction);
  }, [onRobotAction]);

  const handleVisibilityToggle = useCallback(() => {
    const newState = !robotState.isVisible;
    setRobotState(prev => ({ ...prev, isVisible: newState }));
    onRobotAction?.('visibility', newState ? 1 : 0);
  }, [robotState.isVisible, onRobotAction]);

  const handleRotationSpeedChange = useCallback((value: number[]) => {
    const speed = value[0];
    setRobotState(prev => ({ ...prev, rotationSpeed: speed }));
    onRobotAction?.('rotationSpeed', speed);
  }, [onRobotAction]);

  const toggleFeature = useCallback((feature: keyof RobotState['features']) => {
    setRobotState(prev => ({
      ...prev,
      features: {
        ...prev.features,
        [feature]: !prev.features[feature]
      }
    }));
  }, []);

  const changeColorMode = useCallback((mode: RobotState['features']['colorMode']) => {
    setRobotState(prev => ({
      ...prev,
      features: { ...prev.features, colorMode: mode }
    }));
    onRobotAction?.('colorMode', mode);
  }, [onRobotAction]);

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case 'happy': return '😊';
      case 'excited': return '🤩';
      case 'calm': return '😌';
      case 'focused': return '🤔';
      case 'playful': return '😄';
      default: return '😊';
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'happy': return 'bg-green-500';
      case 'excited': return 'bg-yellow-500';
      case 'calm': return 'bg-blue-500';
      case 'focused': return 'bg-purple-500';
      case 'playful': return 'bg-pink-500';
      default: return 'bg-gray-500';
    }
  };

  const getPerformanceColor = (value: number) => {
    if (value >= 80) return 'text-green-600';
    if (value >= 60) return 'text-yellow-600';
    return 'text-red-600';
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
      <Card className="w-96 bg-white/95 backdrop-blur-md border-0 shadow-2xl">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-500" />
              Enhanced Robot Control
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

        <CardContent className="space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Robot Status */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{getMoodIcon(robotState.mood)}</span>
                <div>
                  <div className="font-medium capitalize">{robotState.mood}</div>
                  <div className="text-sm text-gray-600">{robotState.currentAction}</div>
                </div>
              </div>
              <Badge className={`${getMoodColor(robotState.mood)} text-white`}>
                Active
              </Badge>
            </div>
            
            {/* Energy Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1">
                  <Battery className="w-4 h-4" />
                  Energy
                </span>
                <span>{robotState.energyLevel}%</span>
              </div>
              <Progress value={robotState.energyLevel} className="h-2" />
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <Cpu className="w-5 h-5 mx-auto mb-1 text-blue-500" />
              <div className={`text-sm font-bold ${getPerformanceColor(robotState.performance.cpu)}`}>
                {robotState.performance.cpu}%
              </div>
              <div className="text-xs text-gray-500">CPU</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <Activity className="w-5 h-5 mx-auto mb-1 text-green-500" />
              <div className={`text-sm font-bold ${getPerformanceColor(robotState.performance.memory)}`}>
                {robotState.performance.memory}%
              </div>
              <div className="text-xs text-gray-500">Memory</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <HardDrive className="w-5 h-5 mx-auto mb-1 text-purple-500" />
              <div className={`text-sm font-bold ${getPerformanceColor(robotState.performance.temperature)}`}>
                {robotState.performance.temperature}°C
              </div>
              <div className="text-xs text-gray-500">Temp</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <Activity className="w-5 h-5 mx-auto mb-1 text-orange-500" />
              <div className="text-sm font-bold text-blue-600">
                {robotState.performance.battery}%
              </div>
              <div className="text-xs text-gray-500">Battery</div>
            </div>
          </div>

          {/* Basic Controls */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-800">Basic Controls</h3>
            <div className="flex gap-2">
              <Button
                onClick={handlePlayPause}
                variant={robotState.isPlaying ? "outline" : "default"}
                size="sm"
                className="flex-1"
              >
                {robotState.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {robotState.isPlaying ? 'Pause' : 'Play'}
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
            <Button
              onClick={handleSpecialAction}
              variant="outline"
              size="sm"
              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Special Action
            </Button>
          </div>

          {/* Advanced Controls */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-800">Advanced Controls</h3>
            
            {/* Rotation Speed */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Rotation Speed</span>
                <span className="font-mono">{robotState.rotationSpeed}%</span>
              </div>
              <Slider
                value={[robotState.rotationSpeed]}
                onValueChange={handleRotationSpeedChange}
                max={100}
                step={5}
                className="w-full"
              />
            </div>

            {/* Visibility Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {robotState.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                <span className="text-sm">Visibility</span>
              </div>
              <Switch
                checked={robotState.isVisible}
                onCheckedChange={handleVisibilityToggle}
              />
            </div>
          </div>

          {/* Features */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-800">Features</h3>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Voice Commands</span>
                <Switch
                  checked={robotState.features.voiceEnabled}
                  onCheckedChange={() => toggleFeature('voiceEnabled')}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Sound Effects</span>
                <Switch
                  checked={robotState.features.soundEffects}
                  onCheckedChange={() => toggleFeature('soundEffects')}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Auto Rotate</span>
                <Switch
                  checked={robotState.features.autoRotate}
                  onCheckedChange={() => toggleFeature('autoRotate')}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Responsive Mode</span>
                <Switch
                  checked={robotState.features.responsiveMode}
                  onCheckedChange={() => toggleFeature('responsiveMode')}
                />
              </div>
            </div>
          </div>

          {/* Color Modes */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-800">Color Modes</h3>
            <div className="grid grid-cols-2 gap-2">
              {(['default', 'rainbow', 'stealth', 'party'] as const).map((mode) => (
                <Button
                  key={mode}
                  variant={robotState.features.colorMode === mode ? "default" : "outline"}
                  size="sm"
                  onClick={() => changeColorMode(mode)}
                  className="capitalize"
                >
                  <Palette className="w-4 h-4 mr-1" />
                  {mode}
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-800">Quick Actions</h3>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-10"
                onClick={() => onRobotAction?.('photo')}
              >
                <Camera className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-10"
                onClick={() => onRobotAction?.('dance')}
              >
                <Music className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-10"
                onClick={() => onRobotAction?.('share')}
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
