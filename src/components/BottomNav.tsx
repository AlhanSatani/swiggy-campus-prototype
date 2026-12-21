import { GraduationCap, RotateCcw } from 'lucide-react';
import type { BottomTab } from '../types/campus';

interface BottomNavProps {
  activeTab: BottomTab;
  campusVerified: boolean;
  onSelectTab: (tab: BottomTab) => void;
}

function FoodBowlIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.2 12.2H19.8C19.6 16.5 16.3 19.6 12 19.6C7.7 19.6 4.4 16.5 4.2 12.2Z"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinejoin="round"
      />
      <path
        d="M6.8 12.2C7.6 9.6 9.6 8.2 12 8.2C14.4 8.2 16.4 9.6 17.2 12.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path d="M12 5.4V6.8M9 6.2L9.5 7.4M15 6.2L14.5 7.4" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </svg>
  );
}

function Bolt15Icon({ active }: { active: boolean }) {
  return (
    <svg width="26" height="22" viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <path
        d="M15.4 1.8L9.6 10.6H14.4L13.5 13.8L18.4 7.8H14L15.4 1.8Z"
        fill={active ? '#FF5200' : 'none'}
        stroke={active ? '#FF5200' : 'currentColor'}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <rect x="2.2" y="14.2" width="23.6" height="8.2" rx="4.1" fill="#E5433B" />
      <text x="14" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="6.1" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
        15 MIN
      </text>
    </svg>
  );
}

function Store99Icon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="22" viewBox="0 0 26 24" fill="none" aria-hidden="true">
      <text
        x="13"
        y="17.5"
        textAnchor="middle"
        fill={active ? '#FF5200' : 'none'}
        stroke={active ? '#FF5200' : 'currentColor'}
        strokeWidth={active ? '0.6' : '1.45'}
        fontSize="15"
        fontWeight="900"
        fontFamily="Poppins, Plus Jakarta Sans, sans-serif"
        letterSpacing="-1"
      >
        99
      </text>
    </svg>
  );
}

function EatRightHeartIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.2C12 20.2 4 15.2 4 9.5C4 6.6 6.2 4.5 8.8 4.5C10.3 4.5 11.4 5.3 12 6.3C12.6 5.3 13.7 4.5 15.2 4.5C17.8 4.5 20 6.6 20 9.5C20 15.2 12 20.2 12 20.2Z"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 11.6L11 13.8L15.4 9.4"
        stroke={active ? '#FFFFFF' : 'currentColor'}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const NAV_ITEMS: Array<{
  id: BottomTab;
  label: string;
  renderIcon: (active: boolean) => React.ReactNode;
}> = [
  { id: 'food', label: 'Food', renderIcon: active => <FoodBowlIcon active={active} /> },
  { id: 'bolt', label: 'Bolt', renderIcon: active => <Bolt15Icon active={active} /> },
  { id: 'store99', label: '99 store', renderIcon: active => <Store99Icon active={active} /> },
  { id: 'eatright', label: 'EatRight', renderIcon: active => <EatRightHeartIcon active={active} /> },
  { id: 'reorder', label: 'Reorder', renderIcon: active => <RotateCcw size={20} strokeWidth={active ? 2.3 : 1.85} aria-hidden="true" /> },
  { id: 'campus', label: 'Campus', renderIcon: active => <GraduationCap size={21} strokeWidth={active ? 2.3 : 1.85} aria-hidden="true" /> },
];

export function BottomNav({ activeTab, campusVerified, onSelectTab }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Primary Swiggy navigation">
      {NAV_ITEMS.map(item => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className="nav-slot"
            aria-current={isActive ? 'page' : undefined}
            aria-label={item.id === 'campus' && campusVerified ? 'Campus, verified' : undefined}
            onClick={() => onSelectTab(item.id)}
          >
            <span className="nav-slot-icon" aria-hidden="true" style={{ position: 'relative' }}>
              {item.renderIcon(isActive)}
              {item.id === 'campus' && campusVerified && !isActive && <span className="nav-campus-dot" aria-hidden="true" />}
            </span>
            <span className="nav-slot-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
