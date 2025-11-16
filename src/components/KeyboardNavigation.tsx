import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Keyboard, 
  Search, 
  Home, 
  Settings, 
  HelpCircle, 
  ArrowUp, 
  ArrowDown,
  Command,
  X
} from 'lucide-react';

interface KeyboardShortcut {
  key: string;
  description: string;
  category: 'navigation' | 'actions' | 'accessibility' | 'system';
  modifier?: 'Ctrl' | 'Cmd' | 'Shift' | 'Alt';
}

const shortcuts: KeyboardShortcut[] = [
  // Navigation
  { key: 'h', description: 'Go to Home', category: 'navigation' },
  { key: 's', description: 'Go to Services', category: 'navigation' },
  { key: 'w', description: 'Go to Work/Results', category: 'navigation' },
  { key: 'a', description: 'Go to Website Analyzer', category: 'navigation' },
  { key: 'c', description: 'Go to Contact', category: 'navigation' },
  { key: 'g', description: 'Go to AI Services', category: 'navigation' },
  
  // Actions
  { key: 'Enter', description: 'Activate focused element', category: 'actions' },
  { key: 'Space', description: 'Toggle focused element', category: 'actions' },
  { key: 'Tab', description: 'Navigate between elements', category: 'actions' },
  { key: 'Escape', description: 'Close modals/dropdowns', category: 'actions' },
  
  // Accessibility
  { key: '?', description: 'Show this help dialog', category: 'accessibility' },
  { key: 'm', description: 'Toggle mobile menu', category: 'accessibility' },
  { key: 'f', description: 'Focus search/analyzer', category: 'accessibility' },
  
  // System
  { key: 'r', description: 'Refresh page', category: 'system', modifier: 'Ctrl' },
  { key: 'l', description: 'Focus address bar', category: 'system', modifier: 'Ctrl' },
  { key: 't', description: 'New tab', category: 'system', modifier: 'Ctrl' },
  { key: 'w', description: 'Close tab', category: 'system', modifier: 'Ctrl' },
];

export const KeyboardNavigation: React.FC = () => {
  const [activeElement, setActiveElement] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [lastKeyPress, setLastKeyPress] = useState<string>('');

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't handle shortcuts when typing in input fields
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      const key = event.key.toLowerCase();
      const isCtrl = event.ctrlKey || event.metaKey;
      const isShift = event.shiftKey;
      const isAlt = event.altKey;

      // Show help dialog
      if (key === '?') {
        event.preventDefault();
        setShowHelp(true);
        return;
      }

      // Handle navigation shortcuts
      if (!isCtrl && !isShift && !isAlt) {
        switch (key) {
          case 'h':
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setActiveElement('home');
            setTimeout(() => setActiveElement(null), 1000);
            break;
          case 's':
            event.preventDefault();
            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            setActiveElement('services');
            setTimeout(() => setActiveElement(null), 1000);
            break;
          case 'w':
            if (isCtrl) {
              event.preventDefault();
              window.close();
            } else {
              event.preventDefault();
              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
              setActiveElement('work');
              setTimeout(() => setActiveElement(null), 1000);
            }
            break;
          case 'a':
            event.preventDefault();
            document.getElementById('analyzer')?.scrollIntoView({ behavior: 'smooth' });
            setActiveElement('analyzer');
            setTimeout(() => setActiveElement(null), 1000);
            break;
          case 'c':
            event.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            setActiveElement('contact');
            setTimeout(() => setActiveElement(null), 1000);
            break;
          case 'g':
            event.preventDefault();
            window.location.href = '/ai-services';
            break;
          case 'm':
            event.preventDefault();
            // Toggle mobile menu (you can implement this)
            console.log('Toggle mobile menu');
            break;
          case 'f': {
            event.preventDefault();
            const searchInput = document.querySelector('input[type="text"], input[type="url"]') as HTMLInputElement;
            if (searchInput) {
              searchInput.focus();
            }
            break;
          }
          case 'r':
            if (isCtrl) {
              event.preventDefault();
              window.location.reload();
            }
            break;
          case 'l':
            if (isCtrl) {
              event.preventDefault();
              window.focus();
            }
            break;
          case 't':
            if (isCtrl) {
              event.preventDefault();
              window.open('', '_blank');
            }
            break;

        }
      }

      // Update last key press for visual feedback
      setLastKeyPress(key);
      setTimeout(() => setLastKeyPress(''), 500);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'navigation':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'actions':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'accessibility':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'system':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'navigation':
        return <ArrowUp className="w-4 h-4" />;
      case 'actions':
        return <Command className="w-4 h-4" />;
      case 'accessibility':
        return <HelpCircle className="w-4 h-4" />;
      case 'system':
        return <Settings className="w-4 h-4" />;
      default:
        return <Command className="w-4 h-4" />;
    }
  };

  return (
    <>
      {/* Help trigger button */}
      <Dialog open={showHelp} onOpenChange={setShowHelp}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="fixed bottom-4 left-80 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-gray-200 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-300"
            aria-label="Keyboard shortcuts help"
          >
            <Keyboard className="w-5 h-5" />
          </Button>
        </DialogTrigger>
        
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Keyboard className="w-5 h-5" />
              Keyboard Shortcuts
            </DialogTitle>
            <DialogDescription>
              Use these keyboard shortcuts to navigate and interact with the website quickly.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {['navigation', 'actions', 'accessibility', 'system'].map((category) => (
              <div key={category}>
                <div className="flex items-center gap-2 mb-3">
                  {getCategoryIcon(category)}
                  <h3 className="font-semibold capitalize">{category}</h3>
                </div>
                
                <div className="grid gap-2">
                  {shortcuts
                    .filter(shortcut => shortcut.category === category)
                    .map((shortcut) => (
                      <div
                        key={shortcut.key}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <span className="text-sm text-gray-700">{shortcut.description}</span>
                        <div className="flex items-center gap-1">
                          {shortcut.modifier && (
                            <Badge variant="outline" className="text-xs">
                              {shortcut.modifier}
                            </Badge>
                          )}
                          <Badge variant="secondary" className="text-xs font-mono">
                            {shortcut.key}
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-4" />
          
          <div className="text-center text-sm text-gray-500">
            <p>Press <kbd className="px-2 py-1 bg-gray-200 rounded text-xs">?</kbd> anytime to show this help</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Visual feedback for active navigation */}
      {activeElement && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-pulse">
          Navigated to: {activeElement}
        </div>
      )}

      {/* Last key press indicator */}
      {lastKeyPress && (
        <div className="fixed top-4 right-4 z-50 bg-blue-500 text-white px-3 py-2 rounded-lg shadow-lg text-sm font-mono">
          Key: {lastKeyPress}
        </div>
      )}
    </>
  );
};
