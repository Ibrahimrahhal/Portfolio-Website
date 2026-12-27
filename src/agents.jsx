// The sixteen agents in the pentest scene, their groups and icons.
import React from 'react';

// Read off the screenshot: name, tool calls, finished or still working, last tool used.
export const AGENTS = [
  ['Authenticated workflow discovery', 38, 0, 'browser'], ['JSON structure injection', 37, 0, 'proxy'], ['Parameter discovery', 36, 0, 'python'], ['Unauthenticated crawl discovery', 36, 0, 'proxy'],
  ['Card API injection', 34, 1], ['Error and response mapping', 34, 1], ['File and path surface discovery', 33, 1], ['SSTI validation', 33, 1],
  ['XXE validation', 31, 1], ['Path traversal validation', 27, 1], ['Search SQL injection', 27, 1], ['Basket injection', 26, 1],
  ['Complaint injection', 26, 0, 'proxy'], ['Chat injection', 25, 0, 'python'], ['Admin REST injection', 24, 1], ['Catalogue SQL injection', 24, 1],
];
export const GROUPS = [
  { name: ['Authentication /', 'Authorization'], short: 'Auth', n: 845, icon: 'shield' },
  { name: ['Business Logic'], short: 'Logic', n: 904, icon: 'flow' },
  { name: ['Injection'], short: 'Injection', n: 966, icon: 'bug' },
  { name: ['Unauthenticated /', 'External'], short: 'External', n: 992, icon: 'globe' },
];
export const ICONS = {
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5" /></>,
  shield: <path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6zM8.5 12l2.5 2.5 4.5-5" />,
  flow: <><rect x="3" y="3" width="6" height="6" rx="1.5" /><rect x="15" y="3" width="6" height="6" rx="1.5" /><rect x="9" y="15" width="6" height="6" rx="1.5" /><path d="M9 6h6M6 9v3h12V9M12 12v3" /></>,
  bug: <><rect x="7.5" y="8" width="9" height="12" rx="4.5" /><path d="M9 8a3 3 0 0 1 6 0M12 12v8M7.5 11L3.5 8.5M16.5 11l4-2.5M7.5 14.5h-4.5M16.5 14.5h4.5M8 17.5L4.5 20.5M16 17.5l3.5 3" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18" /></>,
  robot: <><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 8V4M1.8 12v3.5M22.2 12v3.5M9.5 16h5" /><circle cx="12" cy="3.2" r="1" /><circle cx="9" cy="12.5" r=".8" /><circle cx="15" cy="12.5" r=".8" /></>,
};
export const down = (a, b) => `M${a[0]} ${a[1]}C${a[0]} ${(a[1] + b[1]) / 2} ${b[0]} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}`;
