// يونس راديو v9.0 — نظام الأيقونات المتغيرة حسب الثيم (Duotone / Heritage Outline / Modern Solid)
'use strict';

(function initV9ThemeIcons() {
  const THEME_ICON_STYLE = {
    nabawi: 'duotone',
    makkah: 'duotone',
    rawdah: 'duotone',
    ramadan: 'duotone',
    'samarkand-lapis': 'duotone',
    'ottoman-iznik': 'duotone',
    'azhar-marble': 'outline',
    parchment: 'outline',
    'mughal-jade': 'outline',
    'diriyah-najd': 'outline',
    'cairo-gold': 'outline',
    oled: 'solid',
    dark: 'solid',
    light: 'solid',
    'alex-sea': 'solid',
    'nile-dusk': 'solid',
    'asir-mist': 'solid',
    'sham-jasmine': 'solid',
    'fajr-mist': 'solid',
    'malay-teak': 'solid',
    'shinqit-terra': 'solid'
  };

  const ICON_DEFS = {
    home: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20v-9.5z" fill="currentColor" opacity="0.22"/><path d="M3 10.5L12 3l9 7.5M5.5 9.5V20h13V9.5M9.5 20v-6h5v6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
      outline: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>',
      solid: '<path d="M12.64 2.25a1 1 0 0 0-1.28 0l-9 7.5A1 1 0 0 0 2 10.5V20a2 2 0 0 0 2 2h5a1 1 0 0 0 1-1v-5h4v5a1 1 0 0 0 1 1h5a2 2 0 0 0 2-2v-9.5a1 1 0 0 0-.36-.75l-9-7.5z" fill="currentColor"/>'
    },
    mushaf: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v16H4.5A2.5 2.5 0 0 0 2 21.5v-16zm20 0A2.5 2.5 0 0 0 19.5 3H12v16h7.5a2.5 2.5 0 0 1 2.5 2.5v-16z" fill="currentColor" opacity="0.22"/><path d="M12 3v16M2 5.5A2.5 2.5 0 0 1 4.5 3H12v16H4.5A2.5 2.5 0 0 0 2 21.5v-16zm20 0A2.5 2.5 0 0 0 19.5 3H12v16h7.5a2.5 2.5 0 0 1 2.5 2.5v-16z" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>',
      outline: '<path d="M12 4v15M2 6a2 2 0 0 1 2-2h8v15H4a2 2 0 0 0-2 2V6zm20 0a2 2 0 0 0-2-2h-8v15h8a2 2 0 0 1 2 2V6zM6 8h3M6 11.5h3M15 8h3M15 11.5h3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
      solid: '<path d="M4.5 3A2.5 2.5 0 0 0 2 5.5v15A1.5 1.5 0 0 0 3.5 22c.4 0 .78-.16 1.06-.44A1.5 1.5 0 0 1 5.62 21H11V3H4.5zm8.5 0v18h5.38c.4 0 .78.16 1.06.44.28.28.66.44 1.06.44a1.5 1.5 0 0 0 1.5-1.5v-15A2.5 2.5 0 0 0 19.5 3H13z" fill="currentColor"/>'
    },
    radio: {
      viewBox: '0 0 24 24',
      duotone: '<rect x="3" y="8" width="18" height="12" rx="3" fill="currentColor" opacity="0.22"/><rect x="3" y="8" width="18" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M7 8l10-4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="8.5" cy="14" r="2.3" fill="currentColor"/><path d="M14 12h3.5M14 16h3.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      outline: '<rect x="3" y="8" width="18" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M7 8l9.5-4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><circle cx="8.5" cy="14" r="2.4" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M14 12h3.5M14 16h3.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>',
      solid: '<path d="M17.4 3.4a1 1 0 0 0-.8-.3l-10 4A3 3 0 0 0 3 10v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-8a3 3 0 0 0-3-3H10.5l6.6-2.7a1 1 0 0 0 .3-.9zM8.5 16.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm9-4h-3.5a1 1 0 1 1 0-2h3.5a1 1 0 1 1 0 2zm0 4h-3.5a1 1 0 1 1 0-2h3.5a1 1 0 1 1 0 2z" fill="currentColor"/>'
    },
    worship: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M12 3c-3.2 2.4-5.5 5.2-5.5 8.5h11C17.5 8.2 15.2 5.4 12 3z" fill="currentColor" opacity="0.28"/><path d="M12 2v2M12 3c-3.2 2.4-5.5 5.2-5.5 8.5h11C17.5 8.2 15.2 5.4 12 3zM4 11.5v9h16v-9M9.5 20.5v-4.5a2.5 2.5 0 0 1 5 0v4.5" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>',
      outline: '<path d="M12 2v1.8M12 3.8c-3.2 2.2-5.2 4.8-5.2 7.7h10.4c0-2.9-2-5.5-5.2-7.7zM4.5 11.5v9h15v-9M9.5 20.5v-4a2.5 2.5 0 0 1 5 0v4M2.5 20.5h19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
      solid: '<path d="M12 2a1 1 0 0 1 .7.3C15.8 5 18 7.8 18 11v1h1.5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H14v-5a2 2 0 1 0-4 0v5H4.5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1H6v-1c0-3.2 2.2-6 5.3-8.7A1 1 0 0 1 12 2z" fill="currentColor"/>'
    },
    library: {
      viewBox: '0 0 24 24',
      duotone: '<rect x="4" y="4" width="4" height="16" rx="1.2" fill="currentColor" opacity="0.28"/><rect x="10" y="4" width="4" height="16" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.85"/><path d="M4 4h4v16H4zM15.5 5l3.8 14.5-3.2.9L12.3 5.9z" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/>',
      outline: '<path d="M4 4h4v16H4V4zm6 0h4v16h-4V4zm5.5 1l3.8 14.5-3.3.9L12.2 5.9 15.5 5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
      solid: '<path d="M4 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4zm7 0a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-3zm5.2 1.3a1 1 0 0 0-.7 1.2l3.6 14.2a1 1 0 0 0 1.2.7l2.6-.7a1 1 0 0 0 .7-1.2L20 4.3a1 1 0 0 0-1.2-.7l-2.6.7z" fill="currentColor"/>'
    },
    livetv: {
      viewBox: '0 0 24 24',
      duotone: '<rect x="3" y="5" width="18" height="13" rx="3" fill="currentColor" opacity="0.22"/><rect x="3" y="5" width="18" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><polygon points="10,9 15.5,11.5 10,14" fill="currentColor"/><path d="M8 21h8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      outline: '<rect x="3" y="5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.75"/><polygon points="10,9 15.5,11.5 10,14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M8 21h8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>',
      solid: '<path d="M5 4a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H5zm5.5 4.6l5.2 2.9a.7.7 0 0 1 0 1.2l-5.2 2.9a.7.7 0 0 1-1-.6V9.2a.7.7 0 0 1 1-.6zM8 20.5h8a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2z" fill="currentColor"/>'
    },
    tasbih: {
      viewBox: '0 0 24 24',
      duotone: '<circle cx="12" cy="11" r="6.5" fill="currentColor" opacity="0.18"/><circle cx="12" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2.5 2.5"/><circle cx="12" cy="4.5" r="1.5" fill="currentColor"/><path d="M12 17.5v3.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      outline: '<circle cx="12" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-dasharray="2 2.4"/><circle cx="12" cy="4.5" r="1.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 17.5v3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
      solid: '<circle cx="12" cy="4.5" r="2" fill="currentColor"/><circle cx="17.5" cy="7.5" r="1.7" fill="currentColor"/><circle cx="17.5" cy="14.5" r="1.7" fill="currentColor"/><circle cx="12" cy="17.5" r="1.8" fill="currentColor"/><circle cx="6.5" cy="14.5" r="1.7" fill="currentColor"/><circle cx="6.5" cy="7.5" r="1.7" fill="currentColor"/><path d="M12 18.5v3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
    },
    azkar: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5L12 14.4 7.5 16.8l.9-5L4.8 8.3l5-.7L12 3z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/>',
      outline: '<path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5L12 14.4 7.5 16.8l.9-5L4.8 8.3l5-.7L12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
      solid: '<path d="M12 2.6l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8L12 2.6z" fill="currentColor"/>'
    },
    qibla: {
      viewBox: '0 0 24 24',
      duotone: '<circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="1.85"/><polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" fill="currentColor"/>',
      outline: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.75"/><polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/>',
      solid: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.9 6.1l-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2z" fill="currentColor"/>'
    },
    myday: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor" opacity="0.25" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/>',
      outline: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>',
      solid: '<path d="M20.4 14.2a9 9 0 0 1-10.6-10.6 1 1 0 0 0-1.2-1.2A9.5 9.5 0 1 0 21.6 15.4a1 1 0 0 0-1.2-1.2z" fill="currentColor"/>'
    },
    search: {
      viewBox: '0 0 24 24',
      duotone: '<circle cx="11" cy="11" r="6.5" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="1.9"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      outline: '<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      solid: '<path d="M10.5 3a7.5 7.5 0 1 0 4.6 13.4l4.2 4.2a1.2 1.2 0 0 0 1.7-1.7l-4.2-4.2A7.5 7.5 0 0 0 10.5 3zm0 2.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" fill="currentColor"/>'
    },
    palette: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A3.6 3.6 0 0 0 21 10.8C21 6.4 17 3 12 3z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1.85"/><circle cx="7.5" cy="10.5" r="1.2" fill="currentColor"/><circle cx="11" cy="7.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/>',
      outline: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A3.6 3.6 0 0 0 21 10.8C21 6.4 17 3 12 3z" fill="none" stroke="currentColor" stroke-width="1.75"/><circle cx="7.5" cy="10.5" r="1.1" fill="currentColor"/><circle cx="11" cy="7.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/>',
      solid: '<path d="M12 2.5A9.5 9.5 0 0 0 2.5 12 9.5 9.5 0 0 0 12 21.5c1.3 0 2.3-1 2.3-2.3 0-.6-.2-1.1-.6-1.5-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6h2.6A4 4 0 0 0 21.5 11C21.5 6.2 17.2 2.5 12 2.5zM7.5 11.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm3.5-3.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm4.5 1a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z" fill="currentColor"/>'
    },
    settings: {
      viewBox: '0 0 24 24',
      duotone: '<circle cx="12" cy="12" r="3.2" fill="currentColor" opacity="0.28" stroke="currentColor" stroke-width="1.85"/><path d="M12 2.8v2.4M12 18.8v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      outline: '<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M12 3v2.3M12 18.7V21M5 5l1.6 1.6M17.4 17.4L19 19M3 12h2.3M18.7 12H21M5 19l1.6-1.6M17.4 6.6L19 5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>',
      solid: '<path d="M12 2a1.2 1.2 0 0 1 1.2 1.2v1.6a7.3 7.3 0 0 1 2.1.9l1.1-1.1a1.2 1.2 0 1 1 1.7 1.7L17 7.4a7.3 7.3 0 0 1 .9 2.1h1.6a1.2 1.2 0 1 1 0 2.4h-1.6a7.3 7.3 0 0 1-.9 2.1l1.1 1.1a1.2 1.2 0 1 1-1.7 1.7L15.3 15.7a7.3 7.3 0 0 1-2.1.9v1.6a1.2 1.2 0 1 1-2.4 0v-1.6a7.3 7.3 0 0 1-2.1-.9l-1.1 1.1a1.2 1.2 0 1 1-1.7-1.7L7 14a7.3 7.3 0 0 1-.9-2.1H4.5a1.2 1.2 0 1 1 0-2.4h1.6A7.3 7.3 0 0 1 7 7.4L5.9 6.3a1.2 1.2 0 1 1 1.7-1.7l1.1 1.1a7.3 7.3 0 0 1 2.1-.9V3.2A1.2 1.2 0 0 1 12 2zm0 6.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" fill="currentColor"/>'
    },
    install: {
      viewBox: '0 0 24 24',
      duotone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="1.85"/><path d="M12 8v6.5m0 0l-2.5-2.5m2.5 2.5l2.5-2.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
      outline: '<rect x="6" y="2.5" width="12" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M12 8v6.5m0 0l-2.5-2.5m2.5 2.5l2.5-2.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>',
      solid: '<path d="M8 2a2.5 2.5 0 0 0-2.5 2.5v15A2.5 2.5 0 0 0 8 22h8a2.5 2.5 0 0 0 2.5-2.5v-15A2.5 2.5 0 0 0 16 2H8zm4 5.5a1 1 0 0 1 1 1v4.6l1.3-1.3a1 1 0 1 1 1.4 1.4l-3 3a1 1 0 0 1-1.4 0l-3-3a1 1 0 1 1 1.4-1.4l1.3 1.3V8.5a1 1 0 0 1 1-1z" fill="currentColor"/>'
    },
    menu: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M4 7h16M4 12h12M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      outline: '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      solid: '<path d="M4 6a1.2 1.2 0 0 0 0 2.4h16a1.2 1.2 0 1 0 0-2.4H4zm0 4.8a1.2 1.2 0 0 0 0 2.4h16a1.2 1.2 0 1 0 0-2.4H4zm0 4.8a1.2 1.2 0 0 0 0 2.4h16a1.2 1.2 0 1 0 0-2.4H4z" fill="currentColor"/>'
    },
    pin: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M12 21s-6-5.3-6-10.2A6 6 0 0 1 18 10.8C18 15.7 12 21 12 21z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="1.85"/><circle cx="12" cy="10.5" r="2.1" fill="currentColor"/>',
      outline: '<path d="M12 21s-6-5.3-6-10.2A6 6 0 0 1 18 10.8C18 15.7 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.75"/><circle cx="12" cy="10.5" r="2" fill="none" stroke="currentColor" stroke-width="1.75"/>',
      solid: '<path d="M12 2.5a7.5 7.5 0 0 0-7.5 7.5c0 5.3 6.4 10.7 6.7 11a1.2 1.2 0 0 0 1.6 0c.3-.3 6.7-5.7 6.7-11A7.5 7.5 0 0 0 12 2.5zm0 10a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="currentColor"/>'
    }
  };

  window.v9GetIconStyle = function v9GetIconStyle() {
    const t = document.documentElement.getAttribute('data-theme') || 'nabawi';
    return THEME_ICON_STYLE[t] || 'duotone';
  };

  window.v9SvgIcon = function v9SvgIcon(name, size = 20, extraCls = '') {
    const def = ICON_DEFS[name] || ICON_DEFS.radio;
    const style = window.v9GetIconStyle();
    const inner = def[style] || def.duotone;
    return `<svg class="v9-ticon v9-ticon-${style} ${extraCls}" width="${size}" height="${size}" viewBox="${def.viewBox}" aria-hidden="true">${inner}</svg>`;
  };

  window.v9RefreshAllThemeIcons = function v9RefreshAllThemeIcons() {
    const style = window.v9GetIconStyle();
    document.documentElement.setAttribute('data-icon-style', style);

    const bnavMap = { HOME: 'home', MUSHAF: 'mushaf', ALL: 'radio', WORSHIP: 'worship', LIBRARY: 'library' };
    document.querySelectorAll('#mobileBottomNav .bnav-btn').forEach(btn => {
      const k = bnavMap[btn.dataset.bnav];
      const icoEl = btn.querySelector('.bnav-ico');
      if (k && icoEl) icoEl.innerHTML = window.v9SvgIcon(k, 21);
    });

    const topBindings = [
      ['menuToggleBtn', 'menu', 20],
      ['v8TopCityIcon', 'pin', 16],
      ['v8ToggleSearchBtn', 'search', 18],
      ['openThemeStudioBtn', 'palette', 18],
      ['togglePrayerBarBtn', 'settings', 18],
      ['topInstallBtn', 'install', 18]
    ];
    topBindings.forEach(([id, iconName, sz]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = window.v9SvgIcon(iconName, sz);
    });

    if (typeof state !== 'undefined' && state.activeCategory === 'HOME' && typeof window.v8RenderHomeView === 'function') {
      window.v8RenderHomeView();
    }
  };

  if (typeof window.setTheme === 'function') {
    const origSetTheme = window.setTheme;
    window.setTheme = function v9WrappedSetTheme(theme) {
      origSetTheme(theme);
      window.v9RefreshAllThemeIcons();
    };
  }
})();
