import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { 
  Plus, 
  MessageCircle, 
  Phone, 
  Mail, 
  Calendar,
  X,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

interface FloatingActionItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  color?: string;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
}

interface EnhancedFloatingActionButtonProps {
  items: FloatingActionItem[];
  mainIcon?: React.ReactNode;
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
  variant?: 'default' | 'expanded' | 'minimal';
  className?: string;
  showLabels?: boolean;
  autoClose?: boolean;
}

export const EnhancedFloatingActionButton: React.FC<EnhancedFloatingActionButtonProps> = ({
  items,
  mainIcon = <Plus className="w-6 h-6" />,
  position = 'bottom-right',
  variant = 'default',
  className,
  showLabels = true,
  autoClose = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        if (autoClose) {
          setIsOpen(false);
        }
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, autoClose]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = (item: FloatingActionItem) => {
    item.onClick();
    if (autoClose) {
      setIsOpen(false);
    }
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'bottom-center':
        return 'bottom-4 left-1/2 transform -translate-x-1/2';
      case 'bottom-right':
      default:
        return 'bottom-4 right-4';
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'expanded':
        return 'bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] text-white';
      case 'minimal':
        return 'bg-gray-800 text-white';
      case 'default':
      default:
        return 'bg-gradient-to-r from-[hsl(var(--brand-beacon-blue))] to-[hsl(var(--brand-shield-blue))] text-white';
    }
  };

  const getItemVariantClasses = (itemVariant?: string) => {
    switch (itemVariant) {
      case 'primary':
        return 'bg-blue-500 hover:bg-blue-600 text-white';
      case 'secondary':
        return 'bg-gray-500 hover:bg-gray-600 text-white';
      case 'success':
        return 'bg-green-500 hover:bg-green-600 text-white';
      case 'warning':
        return 'bg-yellow-500 hover:bg-yellow-600 text-white';
      case 'danger':
        return 'bg-red-500 hover:bg-red-600 text-white';
      default:
        return 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200';
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        'fixed z-50 transition-all duration-300 ease-in-out',
        getPositionClasses(),
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Action items */}
      <div className="flex flex-col-reverse items-end gap-3 mb-3">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={cn(
              'flex items-center gap-3 transition-all duration-300 ease-in-out',
              isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'
            )}
            style={{
              transitionDelay: `${index * 100}ms`,
            }}
          >
            {/* Label */}
            {showLabels && (
              <div className="bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg border border-gray-200 whitespace-nowrap">
                <span className="text-sm font-medium text-gray-700">{item.label}</span>
              </div>
            )}

            {/* Action button */}
            <Button
              onClick={() => handleItemClick(item)}
              size="icon"
              className={cn(
                'w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95',
                getItemVariantClasses(item.variant),
                item.color && `bg-[${item.color}] hover:bg-[${item.color}]/90`
              )}
              aria-label={item.label}
            >
              {item.icon}
            </Button>
          </div>
        ))}
      </div>

      {/* Main FAB button */}
      <Button
        onClick={toggleMenu}
        size="icon"
        className={cn(
          'w-16 h-16 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 active:scale-95',
          getVariantClasses()
        )}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
      >
        <div className="transition-transform duration-300">
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <div className="transition-transform duration-300">
              {isHovered ? <ChevronUp className="w-6 h-6" /> : mainIcon}
            </div>
          )}
        </div>
      </Button>
    </div>
  );
};

// Predefined FAB configurations
export const ContactFAB = () => (
  <EnhancedFloatingActionButton
    items={[
      {
        id: 'phone',
        icon: <Phone className="w-5 h-5" />,
        label: 'Call Us',
        onClick: () => window.location.href = 'tel:+1234567890',
        variant: 'success',
      },
      {
        id: 'email',
        icon: <Mail className="w-5 h-5" />,
        label: 'Send Email',
        onClick: () => window.location.href = 'mailto:info@hearthbeacon.com',
        variant: 'primary',
      },
      {
        id: 'calendar',
        icon: <Calendar className="w-5 h-5" />,
        label: 'Book Meeting',
        onClick: () => window.location.href = '#contact',
        variant: 'warning',
      },
      {
        id: 'chat',
        icon: <MessageCircle className="w-5 h-5" />,
        label: 'Live Chat',
        onClick: () => console.log('Open live chat'),
        variant: 'secondary',
      },
    ]}
    mainIcon={<MessageCircle className="w-6 h-6" />}
    variant="expanded"
    showLabels
    position="bottom-left"
  />
);

export const QuickActionsFAB = () => (
  <EnhancedFloatingActionButton
    items={[
      {
        id: 'analyzer',
        icon: <Plus className="w-5 h-5" />,
        label: 'Website Analyzer',
        onClick: () => document.getElementById('analyzer')?.scrollIntoView({ behavior: 'smooth' }),
        variant: 'primary',
      },
      {
        id: 'services',
        icon: <Plus className="w-5 h-5" />,
        label: 'Our Services',
        onClick: () => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }),
        variant: 'secondary',
      },
    ]}
    variant="default"
    showLabels={false}
  />
);
