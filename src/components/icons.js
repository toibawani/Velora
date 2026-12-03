import React from 'react';
import PropTypes from 'prop-types';
import {
  ArrowCounterClockwise,
  ArrowDown as PhArrowDown,
  ArrowLeft as PhArrowLeft,
  ArrowRight as PhArrowRight,
  ArrowUUpLeft,
  Atom as PhAtom,
  Bank,
  BookOpen as PhBookOpen,
  Brain as PhBrain,
  Briefcase,
  CalendarBlank,
  CalendarDots,
  CaretDown,
  CaretUp,
  ChartBar,
  ChatCircle,
  ChatText,
  Check as PhCheck,
  CheckCircle,
  Circle as PhCircle,
  CircleDashed,
  Clock as PhClock,
  ClockCounterClockwise,
  Command as PhCommand,
  Compass as PhCompass,
  Disc as PhDisc,
  Dna as PhDna,
  DownloadSimple,
  Eraser as PhEraser,
  Eye as PhEye,
  FileText as PhFileText,
  FilmSlate,
  Fire,
  Flask,
  FloppyDisk,
  ForkKnife,
  GameController,
  Globe as PhGlobe,
  GraduationCap as PhGraduationCap,
  HardDrives,
  Headphones as PhHeadphones,
  Hourglass as PhHourglass,
  Info as PhInfo,
  Leaf as PhLeaf,
  Lightbulb as PhLightbulb,
  Lightning,
  Link,
  List as PhList,
  ListChecks,
  MagnifyingGlass,
  MapTrifold,
  Microscope as PhMicroscope,
  Monitor as PhMonitor,
  Moon as PhMoon,
  Notebook,
  Planet as PhOrbit,
  Palette as PhPalette,
  PaperPlaneTilt,
  Pause as PhPause,
  Pen as PhPen,
  Pencil as PhPencil,
  PencilSimpleLine,
  Play as PhPlay,
  Plus as PhPlus,
  PuzzlePiece,
  Question,
  Quotes,
  Rocket as PhRocket,
  Ruler as PhRuler,
  Scroll,
  ShareNetwork,
  Shield as PhShield,
  SignOut,
  Sparkle as PhSparkle,
  Stack,
  Star as PhStar,
  Sun as PhSun,
  SunHorizon,
  Target as PhTarget,
  Binoculars as PhTelescope,
  TextT,
  Timer as PhTimer,
  Trash,
  TrendUp as PhTrendingUp,
  UploadSimple,
  UserCheck as PhUserCheck,
  Users as PhUsers,
  Warning,
  WarningCircle,
  Waves as PhWaves,
  Wind as PhWind,
  X as PhX,
  XCircle as PhXCircle,
} from '@phosphor-icons/react';

/**
 * Compatibility layer for the icon names the older screens still use.
 *
 * The new pages import Phosphor directly. Forty-six older files were written
 * against lucide's names, and rewriting every one in the same commit as the
 * design reset would have hidden real changes among mechanical ones. This module
 * maps those names to their Phosphor equivalents at the regular weight and
 * 20px, then the dependency is removed, so no lucide code ships.
 *
 * `strokeWidth` is accepted and ignored: Phosphor draws weights, not strokes.
 */
function shim(Icon) {
  function LegacyIcon({ size = 20, strokeWidth, ...rest }) {
    void strokeWidth;
    return <Icon size={size} weight="regular" {...rest} />;
  }
  LegacyIcon.propTypes = { size: PropTypes.number, strokeWidth: PropTypes.number };
  LegacyIcon.displayName = `Icon(${Icon.displayName || 'Phosphor'})`;
  return LegacyIcon;
}

export const AlertCircle = shim(WarningCircle);
export const AlertTriangle = shim(Warning);
export const ArrowDown = shim(PhArrowDown);
export const ArrowLeft = shim(PhArrowLeft);
export const ArrowRight = shim(PhArrowRight);
export const Atom = shim(PhAtom);
export const BarChart3 = shim(ChartBar);
export const BookOpen = shim(PhBookOpen);
export const Brain = shim(PhBrain);
export const BriefcaseBusiness = shim(Briefcase);
export const Calendar = shim(CalendarBlank);
export const CalendarClock = shim(CalendarDots);
export const Check = shim(PhCheck);
export const CheckCircle2 = shim(CheckCircle);
export const ChevronDown = shim(CaretDown);
export const ChevronUp = shim(CaretUp);
export const Circle = shim(PhCircle);
export const CircleDot = shim(CircleDashed);
export const CircleHelp = shim(Question);
export const Clapperboard = shim(FilmSlate);
export const Clock = shim(PhClock);
export const Command = shim(PhCommand);
export const Compass = shim(PhCompass);
export const Disc = shim(PhDisc);
export const Dna = shim(PhDna);
export const Download = shim(DownloadSimple);
export const Edit3 = shim(PencilSimpleLine);
export const Eraser = shim(PhEraser);
export const Eye = shim(PhEye);
export const FileText = shim(PhFileText);
export const Flame = shim(Fire);
export const FlaskConical = shim(Flask);
export const Gamepad2 = shim(GameController);
export const Globe = shim(PhGlobe);
export const GraduationCap = shim(PhGraduationCap);
export const HardDrive = shim(HardDrives);
export const Headphones = shim(PhHeadphones);
export const HelpCircle = shim(Question);
export const History = shim(ClockCounterClockwise);
export const Hourglass = shim(PhHourglass);
export const Info = shim(PhInfo);
export const Landmark = shim(Bank);
export const Layers = shim(Stack);
export const Leaf = shim(PhLeaf);
export const Lightbulb = shim(PhLightbulb);
export const Link2 = shim(Link);
export const List = shim(PhList);
export const ListTodo = shim(ListChecks);
export const LogOut = shim(SignOut);
export const Map = shim(MapTrifold);
export const MessageCircle = shim(ChatCircle);
export const MessageSquare = shim(ChatText);
export const MessageSquareQuote = shim(Quotes);
export const Microscope = shim(PhMicroscope);
export const Monitor = shim(PhMonitor);
export const Moon = shim(PhMoon);
export const NotebookPen = shim(Notebook);
export const Orbit = shim(PhOrbit);
export const Palette = shim(PhPalette);
export const Pause = shim(PhPause);
export const Pen = shim(PhPen);
export const Pencil = shim(PhPencil);
export const Play = shim(PhPlay);
export const Plus = shim(PhPlus);
export const Puzzle = shim(PuzzlePiece);
export const Rocket = shim(PhRocket);
export const RotateCcw = shim(ArrowCounterClockwise);
export const Ruler = shim(PhRuler);
export const Save = shim(FloppyDisk);
export const ScrollText = shim(Scroll);
export const Search = shim(MagnifyingGlass);
export const Send = shim(PaperPlaneTilt);
export const Share2 = shim(ShareNetwork);
export const Shield = shim(PhShield);
export const Sparkle = shim(PhSparkle);
export const Sparkles = shim(PhSparkle);
export const Star = shim(PhStar);
export const Sun = shim(PhSun);
export const Sunrise = shim(SunHorizon);
export const Target = shim(PhTarget);
export const Telescope = shim(PhTelescope);
export const Timer = shim(PhTimer);
export const Trash2 = shim(Trash);
export const TrendingUp = shim(PhTrendingUp);
export const Type = shim(TextT);
export const Undo2 = shim(ArrowUUpLeft);
export const Upload = shim(UploadSimple);
export const UserCheck = shim(PhUserCheck);
export const Users = shim(PhUsers);
export const Utensils = shim(ForkKnife);
export const Waves = shim(PhWaves);
export const Wind = shim(PhWind);
export const X = shim(PhX);
export const XCircle = shim(PhXCircle);
export const Zap = shim(Lightning);
