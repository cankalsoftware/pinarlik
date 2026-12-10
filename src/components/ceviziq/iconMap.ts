import {
  CalendarDays,
  Camera,
  Cpu,
  Lock,
  Radio,
  Search,
  Smartphone,
  Sparkles,
  Sprout,
  Store,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import type { CevizIQIconKey } from "@/data/cevizIQ";

/** View-layer lookup mapping serializable `CevizIQIconKey` identifiers to Lucide icons. */
export const CEVIZIQ_ICON_MAP: Record<CevizIQIconKey, LucideIcon> = {
  camera: Camera,
  search: Search,
  calendar: CalendarDays,
  radio: Radio,
  wifiOff: WifiOff,
  store: Store,
  sprout: Sprout,
  smartphone: Smartphone,
  cpu: Cpu,
  lock: Lock,
  sparkles: Sparkles,
};
