import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useButtonManager } from '@/hooks/useButtonManager';
import { 
  Settings, 
  X, 
  Grid3X3, 
  Eye, 
  EyeOff, 
  Move,
  Smartphone,
  Monitor,
  Tablet
} from 'lucide-react';

interface FloatingButton {
  id: string;
  name: string;
  icon: React.ReactNode;
  position: 'top-right' | 'bottom-right' | 'bottom-left' | 'top-left';
  offset: number;
  zIndex: number;
  isVisible: boolean;
  component: React.ReactNode;
}

interface SmartFloatingButtonManagerProps {
  children: React.ReactNode;
}

export const SmartFloatingButtonManager: React.FC<SmartFloatingButtonManagerProps> = ({ 
  children 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [autoArrange, setAutoArrange] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [showLabels, setShowLabels] = useState(false);
  const [screenSize, setScreenSize] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [buttons, setButtons] = useState<FloatingButton[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Detect screen size
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setScreenSize('mobile');
      } else if (width < 1024) {
        setScreenSize('tablet');
      } else {
        setScreenSize('desktop');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

    // Auto-arrange buttons to prevent overlapping
  useEffect(() => {
    if (!autoArrange) return;

    const arrangeButtons = () => {
      setButtons(prevButtons => {
        const newButtons = [...prevButtons];

        // Group buttons by position
        const topRight = newButtons.filter(b => b.position === 'top-right');
        const bottomRight = newButtons.filter(b => b.position === 'bottom-right');
        const bottomLeft = newButtons.filter(b => b.position === 'bottom-left');
        const topLeft = newButtons.filter(b => b.position === 'top-left');

        // Arrange top-right buttons (Robot Panel)
        topRight.forEach((button, index) => {
          button.offset = 6 + (index * 16);
          button.zIndex = 40 + index;
        });

        // Arrange bottom-right buttons with proper spacing
        bottomRight.forEach((button, index) => {
          if (compactMode) {
            button.offset = 4 + (index * 14);
          } else {
            button.offset = 4 + (index * 16);
          }
          button.zIndex = 50 + index;
        });

        // Arrange bottom-left buttons
        bottomLeft.forEach((button, index) => {
          button.offset = 4 + (index * 16);
          button.zIndex = 50 + index;
        });

        // Arrange top-left buttons
        topLeft.forEach((button, index) => {
          button.offset = 6 + (index * 16);
          button.zIndex = 40 + index;
        });

        return newButtons;
      });
    };

    arrangeButtons();
  }, [autoArrange, compactMode]);

  // Register floating buttons
  const registerButton = (button: Omit<FloatingButton, 'id'>) => {
    const id = `${button.name}-${Date.now()}`;
    const newButton = { ...button, id };
    
    setButtons(prev => {
      const exists = prev.find(b => b.name === button.name);
      if (exists) {
        return prev.map(b => b.name === button.name ? newButton : b);
      }
      return [...prev, newButton];
    });

    return id;
  };

  // Unregister floating buttons
  const unregisterButton = (id: string) => {
    setButtons(prev => prev.filter(b => b.id !== id));
  };

  // Toggle button visibility
  const toggleButtonVisibility = (id: string) => {
    setButtons(prev => 
      prev.map(b => b.id === id ? { ...b, isVisible: !b.isVisible } : b)
    );
  };

  // Get position classes
  const getPositionClasses = (position: string, offset: number) => {
    switch (position) {
      case 'top-right':
        return `top-6 right-${offset}`;
      case 'bottom-right':
        return `bottom-4 right-${offset}`;
      case 'bottom-left':
        return `bottom-4 left-${offset}`;
      case 'top-left':
        return `top-6 left-${offset}`;
      default:
        return `bottom-4 right-${offset}`;
    }
  };

  // Get screen size icon
  const getScreenSizeIcon = () => {
    switch (screenSize) {
      case 'mobile':
        return <Smartphone className="w-4 h-4" />;
      case 'tablet':
        return <Tablet className="w-4 h-4" />;
      case 'desktop':
        return <Monitor className="w-4 h-4" />;
      default:
        return <Monitor className="w-4 h-4" />;
    }
  };

  return (
    <>
      {/* Smart Manager Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-[70] w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Smart Button Manager"
      >
        <Grid3X3 className="w-5 h-5" />
      </Button>

      {/* Manager Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="sticky top-0 bg-white border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Grid3X3 className="w-5 h-5 text-blue-600" />
                    Smart Floating Button Manager
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    Intelligently manage all floating buttons to prevent overlapping
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Auto-arrangement</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Automatically arrange buttons</span>
                      <Switch
                        checked={autoArrange}
                        onCheckedChange={setAutoArrange}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Compact Mode</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Reduce button spacing</span>
                      <Switch
                        checked={compactMode}
                        onCheckedChange={setCompactMode}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Show Labels</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Display button labels</span>
                      <Switch
                        checked={showLabels}
                        onCheckedChange={setShowLabels}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Screen Size</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      {getScreenSizeIcon()}
                      <span className="text-sm text-gray-600 capitalize">{screenSize}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Button Layout Preview */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Button Layout Preview</h3>
                <div className="relative h-80 bg-white border-2 border-gray-300 rounded-lg">
                  {/* Screen representation */}
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm">
                    Screen Layout Preview
                  </div>
                  
                  {/* Render button positions */}
                  {buttons.map((button) => (
                    <div
                      key={button.id}
                      className={`absolute w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold transition-all duration-300 ${
                        button.isVisible ? 'opacity-100' : 'opacity-30'
                      }`}
                      style={{
                        [button.position.includes('top') ? 'top' : 'bottom']: `${button.offset * 4}px`,
                        [button.position.includes('right') ? 'right' : 'left']: `${button.offset * 4}px`,
                        zIndex: button.zIndex,
                        backgroundColor: button.isVisible ? '#3b82f6' : '#9ca3af'
                      }}
                      title={`${button.name} - ${button.position} (${button.offset})`}
                    >
                      {button.icon}
                    </div>
                  ))}
                </div>
              </div>

              {/* Button List */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Registered Buttons</h3>
                <div className="space-y-3">
                  {buttons.map((button) => (
                    <Card key={button.id} className={button.isVisible ? '' : 'opacity-60'}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                              {button.icon}
                            </div>
                            <div>
                              <div className="font-medium">{button.name}</div>
                              <div className="text-sm text-gray-500">
                                {button.position} • offset: {button.offset} • z-index: {button.zIndex}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleButtonVisibility(button.id)}
                              className="h-8 w-8 p-0"
                            >
                              {button.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 cursor-move"
                              title="Drag to reposition"
                            >
                              <Move className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Best Practices */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-blue-800">Smart Layout Best Practices</h3>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Auto-arrangement prevents button overlapping</li>
                  <li>• Compact mode reduces spacing on smaller screens</li>
                  <li>• Z-index hierarchy ensures proper layering</li>
                  <li>• Responsive positioning adapts to screen size</li>
                  <li>• Visual feedback shows button status and position</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Render children with button registration context */}
      <div ref={containerRef}>
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child, {
              registerButton,
              unregisterButton,
              showLabels,
              compactMode
            });
          }
          return child;
        })}
      </div>
    </>
  );
};

