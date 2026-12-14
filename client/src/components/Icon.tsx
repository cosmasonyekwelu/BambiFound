import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Brain,
  Check,
  CircleAlert,
  CircleCheck,
  CircleCheckBig,
  CirclePlus,
  Compass,
  CornerDownLeft,
  Eye,
  EyeOff,
  Flame,
  GraduationCap,
  Handshake,
  IdCard,
  Info,
  Key,
  KeyRound,
  Layers,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  Mail,
  MailCheck,
  MapPin,
  Network,
  NotebookPen,
  PenLine,
  Pencil,
  Plus,
  Radar,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  SquareTerminal,
  Unlink,
  User,
  UserPlus,
  UsersRound,
  Zap,
  type LucideIcon,
} from 'lucide-react';

/**
 * Name-based inline SVG icon for app screens (dashboard, onboarding, auth).
 *
 * Replaces the old Material Symbols icon font: every icon is an inline SVG,
 * so nothing depends on a font download and no ligature text can leak onto
 * the page on slow or blocked networks. Names keep the old Material Symbols
 * identifiers so existing data (e.g. `icon: 'rocket_launch'`) keeps working.
 *
 * The landing page does not use this module (it imports the tiny hand-written
 * set in `icons.tsx`), so this map never ships in the landing chunk.
 */
const ICONS: Record<string, LucideIcon> = {
  add: Plus,
  add_circle: CirclePlus,
  arrow_back: ArrowLeft,
  arrow_forward: ArrowRight,
  auto_awesome: Sparkles,
  badge: IdCard,
  bolt: Zap,
  check: Check,
  check_circle: CircleCheck,
  domain_verification: BadgeCheck,
  draw: PenLine,
  east: ArrowRight,
  edit: Pencil,
  edit_note: NotebookPen,
  error: CircleAlert,
  exit_to_app: LogOut,
  explore: Compass,
  group_add: UsersRound,
  handshake: Handshake,
  hub: Network,
  info: Info,
  key: Key,
  layers: Layers,
  link_off: Unlink,
  local_fire_department: Flame,
  location_on: MapPin,
  lock_reset: KeyRound,
  mail: Mail,
  mark_email_read: MailCheck,
  person: User,
  person_add: UserPlus,
  progress_activity: LoaderCircle,
  psychology: Brain,
  radar: Radar,
  rocket_launch: Rocket,
  school: GraduationCap,
  search: Search,
  send: Send,
  shield_lock: LockKeyhole,
  subdirectory_arrow_left: CornerDownLeft,
  task_alt: CircleCheckBig,
  terminal: SquareTerminal,
  tune: SlidersHorizontal,
  verified: BadgeCheck,
  verified_user: ShieldCheck,
  visibility: Eye,
  visibility_off: EyeOff,
  west: ArrowLeft,
};

interface IconProps {
  name: string;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, className = '' }) => {
  const Svg = ICONS[name] ?? Info;
  // `1em` sizing keeps the old `text-[18px]` style classes working.
  return (
    <Svg
      size="1em"
      strokeWidth={1.75}
      aria-hidden="true"
      focusable="false"
      className={`inline-block shrink-0 ${className}`.trim()}
    />
  );
};
