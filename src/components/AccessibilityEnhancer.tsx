import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { 
  Eye, 
  EyeOff, 
  Volume2, 
  VolumeX, 
  Type, 
  Contrast, 
  MousePointer, 
  Accessibility,
  X
} from 'lucide-react';

interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  focusIndicator: boolean;
  textSpacing: boolean;
  cursorEnhancement: boolean;
  soundEffects: boolean;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  dyslexiaFriendly: boolean;
  colorBlindSupport: boolean;
  keyboardNavigation: boolean;
  screenReaderOptimized: boolean;
}

export const AccessibilityEnhancer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState<AccessibilitySettings>({
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    focusIndicator: false,
    textSpacing: false,
    cursorEnhancement: false,
    soundEffects: false,
    fontSize: 16,
    lineHeight: 1.5,
    letterSpacing: 0,
    dyslexiaFriendly: false,
    colorBlindSupport: false,
    keyboardNavigation: false,
    screenReaderOptimized: false,
  });

  // Apply accessibility settings to the document
  useEffect(() => {
    const root = document.documentElement;
    
    // High contrast
    if (settings.highContrast) {
      root.style.setProperty('--background', '#000000');
      root.style.setProperty('--foreground', '#ffffff');
      root.style.setProperty('--card', '#1a1a1a');
      root.style.setProperty('--card-foreground', '#ffffff');
      root.style.setProperty('--border', '#404040');
    } else {
      root.style.removeProperty('--background');
      root.style.removeProperty('--foreground');
      root.style.removeProperty('--card');
      root.style.removeProperty('--card-foreground');
      root.style.removeProperty('--border');
    }

    // Large text
    if (settings.largeText) {
      root.style.setProperty('--font-size-base', '18px');
      root.style.setProperty('--font-size-lg', '20px');
      root.style.setProperty('--font-size-xl', '24px');
    } else {
      root.style.removeProperty('--font-size-base');
      root.style.removeProperty('--font-size-lg');
      root.style.removeProperty('--font-size-xl');
    }

    // Reduced motion
    if (settings.reducedMotion) {
      root.style.setProperty('--transition-duration', '0.1s');
      root.style.setProperty('--animation-duration', '0.1s');
    } else {
      root.style.removeProperty('--transition-duration');
      root.style.removeProperty('--animation-duration');
    }

    // Focus indicator
    if (settings.focusIndicator) {
      root.style.setProperty('--focus-ring', '0 0 0 3px rgba(59, 130, 246, 0.5)');
    } else {
      root.style.removeProperty('--focus-ring');
    }

    // Text spacing
    if (settings.textSpacing) {
      root.style.setProperty('--line-height', `${settings.lineHeight}`);
      root.style.setProperty('--letter-spacing', `${settings.letterSpacing}px`);
    } else {
      root.style.removeProperty('--line-height');
      root.style.removeProperty('--letter-spacing');
    }

    // Dyslexia friendly font
    if (settings.dyslexiaFriendly) {
      root.style.setProperty('--font-family', 'OpenDyslexic, Arial, sans-serif');
      root.style.setProperty('--font-weight', '400');
    } else {
      root.style.removeProperty('--font-family');
      root.style.removeProperty('--font-weight');
    }

    // Color blind support
    if (settings.colorBlindSupport) {
      root.style.setProperty('--color-blind-mode', 'true');
      root.style.setProperty('--accent-color', '#007acc');
      root.style.setProperty('--success-color', '#28a745');
      root.style.setProperty('--warning-color', '#ffc107');
      root.style.setProperty('--error-color', '#dc3545');
    } else {
      root.style.removeProperty('--color-blind-mode');
      root.style.removeProperty('--accent-color');
      root.style.removeProperty('--success-color');
      root.style.removeProperty('--warning-color');
      root.style.removeProperty('--error-color');
    }

    // Keyboard navigation enhancement
    if (settings.keyboardNavigation) {
      root.style.setProperty('--keyboard-nav', 'true');
      root.style.setProperty('--tab-highlight', '2px solid #007acc');
    } else {
      root.style.removeProperty('--keyboard-nav');
      root.style.removeProperty('--tab-highlight');
    }

    // Screen reader optimization
    if (settings.screenReaderOptimized) {
      root.style.setProperty('--sr-only', 'block');
      root.style.setProperty('--sr-focus', 'visible');
    } else {
      root.style.removeProperty('--sr-only');
      root.style.removeProperty('--sr-focus');
    }

    // Cursor enhancement
    if (settings.cursorEnhancement) {
      root.style.setProperty('--cursor-size', '24px');
      root.style.setProperty('--cursor-color', '#3b82f6');
    } else {
      root.style.removeProperty('--cursor-size');
      root.style.removeProperty('--cursor-color');
    }

    // Font size
    root.style.setProperty('--font-size', `${settings.fontSize}px`);

  }, [settings]);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem('accessibility-settings', JSON.stringify(settings));
  }, [settings]);

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('accessibility-settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (error) {
        console.warn('Failed to load accessibility settings:', error);
      }
    }
  }, []);

  const toggleSetting = (key: keyof AccessibilitySettings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const updateSlider = (key: keyof AccessibilitySettings, value: number[]) => {
    setSettings(prev => ({
      ...prev,
      [key]: value[0]
    }));
  };

  const resetSettings = () => {
    const defaultSettings: AccessibilitySettings = {
      highContrast: false,
      largeText: false,
      reducedMotion: false,
      focusIndicator: false,
      textSpacing: false,
      cursorEnhancement: false,
      soundEffects: false,
      fontSize: 16,
      lineHeight: 1.5,
      letterSpacing: 0,
    };
    setSettings(defaultSettings);
  };

  return (
    <>
      {/* Floating button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="icon"
        className="fixed bottom-4 right-64 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-gray-200 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Accessibility Settings"
      >
        <Accessibility className="w-5 h-5" />
      </Button>

      {/* Accessibility Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="sticky top-0 bg-white border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Accessibility className="w-5 h-5" />
                    Accessibility Settings
                  </CardTitle>
                  <CardDescription>
                    Customize your browsing experience for better accessibility
                  </CardDescription>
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
              {/* Visual Enhancements */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Visual Enhancements
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">High Contrast</div>
                      <div className="text-sm text-gray-500">Increase color contrast for better visibility</div>
                    </div>
                    <Switch
                      checked={settings.highContrast}
                      onCheckedChange={() => toggleSetting('highContrast')}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Large Text</div>
                      <div className="text-sm text-gray-500">Increase text size for better readability</div>
                    </div>
                    <Switch
                      checked={settings.largeText}
                      onCheckedChange={() => toggleSetting('largeText')}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Focus Indicator</div>
                      <div className="text-sm text-gray-500">Highlight focused elements clearly</div>
                    </div>
                    <Switch
                      checked={settings.focusIndicator}
                      onCheckedChange={() => toggleSetting('focusIndicator')}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Cursor Enhancement</div>
                      <div className="text-sm text-gray-500">Make cursor more visible</div>
                    </div>
                    <Switch
                      checked={settings.cursorEnhancement}
                      onCheckedChange={() => toggleSetting('cursorEnhancement')}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Dyslexia Friendly Font</div>
                      <div className="text-sm text-gray-500">Use OpenDyslexic font for better readability</div>
                    </div>
                    <Switch
                      checked={settings.dyslexiaFriendly}
                      onCheckedChange={() => toggleSetting('dyslexiaFriendly')}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Color Blind Support</div>
                      <div className="text-sm text-gray-500">Optimize colors for color vision deficiency</div>
                    </div>
                    <Switch
                      checked={settings.colorBlindSupport}
                      onCheckedChange={() => toggleSetting('colorBlindSupport')}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Enhanced Keyboard Navigation</div>
                      <div className="text-sm text-gray-500">Improve keyboard navigation experience</div>
                    </div>
                    <Switch
                      checked={settings.keyboardNavigation}
                      onCheckedChange={() => toggleSetting('keyboardNavigation')}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Screen Reader Optimization</div>
                      <div className="text-sm text-gray-500">Optimize for screen readers</div>
                    </div>
                    <Switch
                      checked={settings.screenReaderOptimized}
                      onCheckedChange={() => toggleSetting('screenReaderOptimized')}
                    />
                  </div>
                </div>
              </div>

              {/* Motion & Interaction */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <MousePointer className="w-4 h-4" />
                  Motion & Interaction
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Reduced Motion</div>
                      <div className="text-sm text-gray-500">Minimize animations and transitions</div>
                    </div>
                    <Switch
                      checked={settings.reducedMotion}
                      onCheckedChange={() => toggleSetting('reducedMotion')}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Sound Effects</div>
                      <div className="text-sm text-gray-500">Enable audio feedback for interactions</div>
                    </div>
                    <Switch
                      checked={settings.soundEffects}
                      onCheckedChange={() => toggleSetting('soundEffects')}
                    />
                  </div>
                </div>
              </div>

              {/* Typography */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Type className="w-4 h-4" />
                  Typography
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Text Spacing</div>
                      <div className="text-sm text-gray-500">Increase spacing between text elements</div>
                    </div>
                    <Switch
                      checked={settings.textSpacing}
                      onCheckedChange={() => toggleSetting('textSpacing')}
                    />
                  </div>

                  {settings.textSpacing && (
                    <>
                      <div>
                        <div className="font-medium mb-2">Font Size: {settings.fontSize}px</div>
                        <Slider
                          value={[settings.fontSize]}
                          onValueChange={(value) => updateSlider('fontSize', value)}
                          min={12}
                          max={24}
                          step={1}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <div className="font-medium mb-2">Line Height: {settings.lineHeight}</div>
                        <Slider
                          value={[settings.lineHeight]}
                          onValueChange={(value) => updateSlider('lineHeight', value)}
                          min={1.2}
                          max={2.5}
                          step={0.1}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <div className="font-medium mb-2">Letter Spacing: {settings.letterSpacing}px</div>
                        <Slider
                          value={[settings.letterSpacing]}
                          onValueChange={(value) => updateSlider('letterSpacing', value)}
                          min={0}
                          max={2}
                          step={0.1}
                          className="w-full"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={resetSettings}
                  className="flex-1"
                >
                  Reset to Default
                </Button>
                <Button
                  onClick={() => setIsOpen(false)}
                  className="flex-1"
                >
                  Apply Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};
