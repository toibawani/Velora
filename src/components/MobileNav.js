import React from 'react';
import { NavLink } from 'react-router-dom';
import { MOBILE_DESTINATIONS } from '../navigation';

/**
 * The five destinations at the bottom of a phone screen.
 *
 * Labels are always visible. Five is the cap: a sixth item would push each
 * target below the 48px marking, and the layout audit measures overflow at
 * 375px.
 */
export default function MobileNav() {
  return (
    <nav className="ui-bottom" aria-label="Mobile Navigation">
      {MOBILE_DESTINATIONS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => `ui-bottom-item${isActive ? ' is-active' : ''}`}
          >
            <Icon size={20} weight="regular" aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
