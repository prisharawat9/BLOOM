import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function BaseIcon({ className, children, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? "h-[18px] w-[18px] shrink-0"}
      {...props}
    >
      {children}
    </svg>
  );
}

export function BloomLogoMark(props: IconProps) {
  return (
    <BaseIcon className={props.className ?? "h-5 w-5 shrink-0"} {...props}>
      <path d="M12 21v-9" />
      <path d="M12 12c0-4.5 3.5-8 8-8 0 4.5-3.5 8-8 8Z" />
      <path d="M12 14c0-3.5-2.8-6.5-6.5-6.5 0 3.5 2.8 6.5 6.5 6.5Z" />
    </BaseIcon>
  );
}

export function DashboardIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
    </BaseIcon>
  );
}

export function GardenIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21v-7" />
      <path d="M12 14c0-4 3-7 7-7 0 4-3 7-7 7Z" />
      <path d="M12 16c0-3-2.5-5.5-5.5-5.5 0 3 2.5 5.5 5.5 5.5Z" />
      <path d="M7 21h10" />
    </BaseIcon>
  );
}

export function HabitsIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.5 12.2 2.4 2.4 4.8-5.1" />
    </BaseIcon>
  );
}

export function AnalyticsIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 20h16" />
      <path d="M7.5 20v-6" />
      <path d="M12 20V8" />
      <path d="M16.5 20v-9" />
    </BaseIcon>
  );
}

export function FocusTimerIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="13" r="7.5" />
      <path d="M12 9.5v3.5l2.5 1.5" />
      <path d="M9.5 3h5" />
      <path d="M12 3v2.5" />
    </BaseIcon>
  );
}

export function JournalIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6.5 4.5h11a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V6a1.5 1.5 0 0 1 1.5-1.5Z" />
      <path d="M9 9h6" />
      <path d="M9 12.5h6" />
      <path d="M9 16h3.5" />
    </BaseIcon>
  );
}

export function ChallengesIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 21V4.5" />
      <path d="M5 5h11.5l-2.5 4 2.5 4H5" />
    </BaseIcon>
  );
}

export function ShopIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5.5 8.5h13l-1 11a1.5 1.5 0 0 1-1.5 1.5H8a1.5 1.5 0 0 1-1.5-1.5l-1-11Z" />
      <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
    </BaseIcon>
  );
}

export function AchievementsIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="9.5" r="5.5" />
      <path d="m9.2 14.5-1 6 3.8-2.1 3.8 2.1-1-6" />
    </BaseIcon>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2" />
      <path d="M12 18.5v2" />
      <path d="m5.99 5.99 1.42 1.42" />
      <path d="m16.59 16.59 1.42 1.42" />
      <path d="M3.5 12h2" />
      <path d="M18.5 12h2" />
      <path d="m5.99 18.01 1.42-1.42" />
      <path d="m16.59 7.41 1.42-1.42" />
    </BaseIcon>
  );
}

export function SidebarToggleIcon({ collapsed, ...props }: IconProps & { collapsed?: boolean }) {
  return (
    <BaseIcon {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
      <path d="M9 4.5v15" />
      {collapsed ? (
        <path d="m13 10 2 2-2 2" />
      ) : (
        <path d="m15 10-2 2 2 2" />
      )}
    </BaseIcon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </BaseIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </BaseIcon>
  );
}
