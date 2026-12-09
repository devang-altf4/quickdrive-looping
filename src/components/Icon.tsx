const paths = {
  'up-right': 'M7 17 17 7M9 7h8v8',
  down: 'M12 5v14M6 13l6 6 6-6',
  up: 'M12 19V5M6 11l6-6 6 6',
  left: 'M19 12H5M11 6l-6 6 6 6',
  right: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  search: 'M10.5 17.5a7 7 0 1 1 0-14 7 7 0 0 1 0 14ZM20 20l-4.5-4.5',
  chevron: 'M6 9l6 6 6-6',
  sliders: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 4v6M10 14v6',
  pin: 'M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  calendar: 'M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4',
  seat: 'M8 4h5a2 2 0 0 1 2 2v6H8zM6 12h11l1 5H7zM8 17v3M16 17v3',
  gear: 'M6 5v14M12 5v14M18 5v7M6 12h12',
  fuel: 'M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M4 20h11M5 10h9M14 9l3 2v6a1.5 1.5 0 0 0 3 0V8l-3-3',
  bag: 'M5 8h14v12H5zM9 8V5h6v3',
  door: 'M6 20V4h12v16M14 12h1',
  road: 'M8 4 5 20M16 4l3 16M12 5v2M12 11v2M12 17v2',
} as const;
export type IconName = keyof typeof paths;
export default function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[name]} /></svg>
  );
}
