import {
  Camera,
  Clock,
  DoorOpen,
  Network,
  PhoneCall,
  Radio,
  Satellite,
  ShieldCheck,
  Wifi,
  Wind,
} from 'lucide-react';
import type { SolutionSlug } from '../data/solutionCatalog';

interface SolutionGlyphProps {
  slug: SolutionSlug;
  className?: string;
}

export function SolutionGlyph({ slug, className = 'h-5 w-5' }: SolutionGlyphProps) {
  switch (slug) {
    case 'starlink':
      return <Satellite className={className} />;
    case 'cctv':
      return <Camera className={className} />;
    case 'networking':
      return <Network className={className} />;
    case 'air-conditioning':
      return <Wind className={className} />;
    case 'automatic-doors':
      return <DoorOpen className={className} />;
    case 'access-control':
      return <ShieldCheck className={className} />;
    case 'pbx':
      return <PhoneCall className={className} />;
    case 'wifi':
      return <Wifi className={className} />;
    case 'time-attendance':
      return <Clock className={className} />;
    case 'radio':
      return <Radio className={className} />;
  }
}
