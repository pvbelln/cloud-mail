import { addCollection } from '@iconify/vue'

/**
 * 2010 Frutiger Aero / Windows Vista & Aqua inspired 3D Glossy icon collection.
 * All gradient IDs are uniquely prefixed with "ac-" to avoid collisions on the same page.
 */
addCollection({
  prefix: 'aero-classic',
  width: 24,
  height: 24,
  icons: {
    // 1. Compose (Glossy Golden Quill & Crystal Ink)
    compose: {
      body: `<defs>
        <linearGradient id="ac-cmp-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff4b8"/><stop offset="45%" stop-color="#f7b733"/><stop offset="100%" stop-color="#c96e08"/>
        </linearGradient>
        <linearGradient id="ac-cmp-p" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#cfe9ff"/>
        </linearGradient>
      </defs>
      <rect x="2.5" y="4" width="14" height="17" rx="2.5" fill="url(#ac-cmp-p)" stroke="#3d7eb8" stroke-width="1.2"/>
      <path d="M5.5 8.5h7M5.5 12h6M5.5 15.5h4.5" stroke="#5b9bd5" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M21 3.2c-2.6.4-6.4 2.4-9.1 6.4l-2.5 5.8 5.7-2.2c3.9-2.8 5.9-6.6 5.9-10z" fill="url(#ac-cmp-g)" stroke="#8c4a03" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M19.8 4.4c-2.2.6-4.9 2.3-7 5.2 2.4-1.3 4.9-2.4 7-5.2z" fill="#ffffff" fill-opacity="0.72"/>
      <path d="M9.4 15.4l1.9-1.1-.8-.8z" fill="#3a2104"/>`
    },

    // 2. Inbox (Classic 3D Glossy Blue Mailbox with Envelope & Red Flag)
    inbox: {
      body: `<defs>
        <linearGradient id="ac-inb-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8ae0ff"/><stop offset="48%" stop-color="#2295e8"/><stop offset="100%" stop-color="#0d5ca8"/>
        </linearGradient>
        <linearGradient id="ac-inb-f" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff8a8a"/><stop offset="50%" stop-color="#e52d27"/><stop offset="100%" stop-color="#9e0e0e"/>
        </linearGradient>
      </defs>
      <path d="M4.5 9.5A5.5 5.5 0 0 1 10 4h5a5.5 5.5 0 0 1 5.5 5.5V18a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V9.5z" fill="url(#ac-inb-b)" stroke="#0b4b8a" stroke-width="1.2"/>
      <path d="M5.6 9.3A4.5 4.5 0 0 1 10 5h5a4.5 4.5 0 0 1 4.4 4.3c-3.8 1.5-10 1.5-13.8 0z" fill="#ffffff" fill-opacity="0.48"/>
      <path d="M4.5 10.5l7.5 4.6 7.5-4.6" fill="none" stroke="#e6f7ff" stroke-width="1.35" stroke-linejoin="round"/>
      <path d="M16.5 2.5v6.5" stroke="#8a1212" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M16.5 2.6h4.8l-1.2 2.1 1.2 2.1h-4.8z" fill="url(#ac-inb-f)" stroke="#8a1212" stroke-width="0.9" stroke-linejoin="round"/>
      <rect x="11" y="19.5" width="2.2" height="3" rx="0.8" fill="#527fa3"/>`
    },

    // 3. Sent (3D Glossy Aqua Paper Plane)
    sent: {
      body: `<defs>
        <linearGradient id="ac-snt-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#69d2ff"/><stop offset="100%" stop-color="#1479d4"/>
        </linearGradient>
        <linearGradient id="ac-snt-2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#58e6a8"/><stop offset="100%" stop-color="#14915e"/>
        </linearGradient>
      </defs>
      <path d="M21.5 3.2L2.5 10.8l6.6 2.9 12.4-10.5z" fill="url(#ac-snt-1)" stroke="#0d5ea8" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M21.5 3.2L9.1 13.7l2.6 6.8 9.8-17.3z" fill="url(#ac-snt-2)" stroke="#0d6e47" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M9.1 13.7v5.2l3.1-3.1" fill="#0d5940"/>
      <path d="M19.2 4.6L5.1 10.7l4 1.6 10.1-7.7z" fill="#ffffff" fill-opacity="0.58"/>`
    },

    // 4. Drafts (3D Glossy Notepad with Pencil)
    draft: {
      body: `<defs>
        <linearGradient id="ac-drf-p" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#e8f5ff"/><stop offset="100%" stop-color="#c3e2fa"/>
        </linearGradient>
        <linearGradient id="ac-drf-f" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffe782"/><stop offset="100%" stop-color="#e89a15"/>
        </linearGradient>
      </defs>
      <path d="M5 2.5h9.5l5 5V20a1.8 1.8 0 0 1-1.8 1.8H5A1.8 1.8 0 0 1 3.2 20V4.3A1.8 1.8 0 0 1 5 2.5z" fill="url(#ac-drf-p)" stroke="#3b7bb5" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M14.5 2.5v5h5" fill="#9bcbf2" stroke="#3b7bb5" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M6.5 10.5h8.5M6.5 14h8.5M6.5 17.5h5.5" stroke="#4d8cc4" stroke-width="1.35" stroke-linecap="round"/>
      <path d="M14.2 18.8l5.8-5.8 2 2-5.8 5.8-2.6.6z" fill="url(#ac-drf-f)" stroke="#9e5c06" stroke-width="1" stroke-linejoin="round"/>`
    },

    // 5. Starred (3D Glossy Amber Gold Gem Star)
    starFilled: {
      body: `<defs>
        <linearGradient id="ac-stf-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff8b0"/><stop offset="45%" stop-color="#ffbe19"/><stop offset="100%" stop-color="#d97300"/>
        </linearGradient>
      </defs>
      <path d="M12 2.2l3.02 6.12 6.76.98-4.89 4.77 1.15 6.73L12 17.62 5.96 20.8l1.15-6.73L2.22 9.3l6.76-.98z" fill="url(#ac-stf-g)" stroke="#a85500" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M12 3.5l2.3 4.7 5.2.75-3.4 3.3c-2.5-.9-5.7-.9-8.2 0l-3.4-3.3 5.2-.75z" fill="#ffffff" fill-opacity="0.52"/>`
    },

    // 6. Unstarred / Star Outline (3D Frosted Ice-Blue Glass Star)
    starOutline: {
      body: `<defs>
        <linearGradient id="ac-sto-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="50%" stop-color="#d7eeff"/><stop offset="100%" stop-color="#9dcaf0"/>
        </linearGradient>
      </defs>
      <path d="M12 2.4l2.92 5.92 6.53.95-4.73 4.61 1.12 6.5L12 17.3l-5.84 3.08 1.12-6.5-4.73-4.61 6.53-.95z" fill="url(#ac-sto-g)" stroke="#4c88bd" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M12 3.8l2.1 4.3 4.6.66-2.9 2.8c-2.2-.8-5.4-.8-7.6 0l-2.9-2.8 4.6-.66z" fill="#ffffff" fill-opacity="0.65"/>`
    },

    // 7. Settings (3D Vista Silver-Blue Metallic Gear)
    settings: {
      body: `<defs>
        <linearGradient id="ac-set-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#9bd0f7"/><stop offset="100%" stop-color="#2c75b8"/>
        </linearGradient>
        <radialGradient id="ac-set-c" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#e3f6ff"/><stop offset="100%" stop-color="#1966ad"/>
        </radialGradient>
      </defs>
      <path d="M10.2 2.4h3.6l.6 2.5a7.2 7.2 0 0 1 1.9.8l2.2-1.3 2.5 2.5-1.3 2.2c.35.6.62 1.24.8 1.9l2.5.6v3.6l-2.5.6a7.2 7.2 0 0 1-.8 1.9l1.3 2.2-2.5 2.5-2.2-1.3a7.2 7.2 0 0 1-1.9.8l-.6 2.5h-3.6l-.6-2.5a7.2 7.2 0 0 1-1.9-.8l-2.2 1.3-2.5-2.5 1.3-2.2a7.2 7.2 0 0 1-.8-1.9l-2.5-.6v-3.6l2.5-.6a7.2 7.2 0 0 1 .8-1.9L3.8 6.9l2.5-2.5 2.2 1.3a7.2 7.2 0 0 1 1.9-.8z" fill="url(#ac-set-g)" stroke="#1a538a" stroke-width="1.1" stroke-linejoin="round"/>
      <circle cx="12" cy="12" r="4.1" fill="#eaf6ff" stroke="#1a538a" stroke-width="1.2"/>
      <circle cx="12" cy="12" r="2.2" fill="url(#ac-set-c)"/>`
    },

    // 8. Analytics (3D Glossy Multi-color Pie Chart)
    analytics: {
      body: `<defs>
        <linearGradient id="ac-anl-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7fd7ff"/><stop offset="100%" stop-color="#136ec7"/>
        </linearGradient>
        <linearGradient id="ac-anl-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8cf28a"/><stop offset="100%" stop-color="#1c9e47"/>
        </linearGradient>
        <linearGradient id="ac-anl-o" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffe175"/><stop offset="100%" stop-color="#e37610"/>
        </linearGradient>
      </defs>
      <circle cx="11.2" cy="12.8" r="8.4" fill="url(#ac-anl-b)" stroke="#0d5296" stroke-width="1.15"/>
      <path d="M11.2 12.8L11.2 4.4A8.4 8.4 0 0 1 19.6 12.8z" fill="url(#ac-anl-g)" stroke="#117332" stroke-width="1.1" transform="translate(1.4 -1.4)"/>
      <path d="M11.2 12.8L19.6 12.8A8.4 8.4 0 0 1 14.5 20.5z" fill="url(#ac-anl-o)" stroke="#9e4d07" stroke-width="1.1"/>
      <ellipse cx="9.2" cy="8.8" rx="4.5" ry="2.2" fill="#ffffff" fill-opacity="0.45" transform="rotate(-24 9.2 8.8)"/>`
    },

    // 9. Users (3D Glossy MSN / Vista Buddy Avatar)
    user: {
      body: `<defs>
        <radialGradient id="ac-usr-h" cx="38%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#d4f3ff"/><stop offset="50%" stop-color="#38a6f5"/><stop offset="100%" stop-color="#0d5aa8"/>
        </radialGradient>
        <linearGradient id="ac-usr-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#87ef98"/><stop offset="52%" stop-color="#22b858"/><stop offset="100%" stop-color="#0f7836"/>
        </linearGradient>
      </defs>
      <path d="M3.5 20.8c.4-4.7 3.8-7.6 8.5-7.6s8.1 2.9 8.5 7.6a1.2 1.2 0 0 1-1.2 1.2H4.7a1.2 1.2 0 0 1-1.2-1.2z" fill="url(#ac-usr-b)" stroke="#0d632c" stroke-width="1.15"/>
      <path d="M6.2 17.2c1.2-1.9 3.3-3 5.8-3s4.6 1.1 5.8 3c-3.4.9-8.2.9-11.6 0z" fill="#ffffff" fill-opacity="0.38"/>
      <circle cx="12" cy="7.5" r="4.6" fill="url(#ac-usr-h)" stroke="#0c4c8f" stroke-width="1.15"/>
      <ellipse cx="10.7" cy="5.7" rx="2.1" ry="1.2" fill="#ffffff" fill-opacity="0.65" transform="rotate(-20 10.7 5.7)"/>`
    },

    // 10. All Mail (3D Stacked Glossy Envelopes)
    allMail: {
      body: `<defs>
        <linearGradient id="ac-aml-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#bfe2fc"/>
        </linearGradient>
        <linearGradient id="ac-aml-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff8d6"/><stop offset="100%" stop-color="#ffd166"/>
        </linearGradient>
      </defs>
      <rect x="4.5" y="3.5" width="17" height="12.5" rx="2" fill="url(#ac-aml-1)" stroke="#2c75b8" stroke-width="1.15"/>
      <rect x="2.5" y="7.5" width="17" height="12.5" rx="2" fill="url(#ac-aml-2)" stroke="#b37409" stroke-width="1.2"/>
      <path d="M3 8.5l8 5.4 8-5.4" fill="none" stroke="#b37409" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M3.5 8.2h15v4.5c-4.5 1.2-10.5 1.2-15 0z" fill="#ffffff" fill-opacity="0.45"/>`
    },

    // 11. Permissions / Lock (3D Glossy Golden Padlock)
    lock: {
      body: `<defs>
        <linearGradient id="ac-lck-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff099"/><stop offset="50%" stop-color="#f5b31a"/><stop offset="100%" stop-color="#b86b04"/>
        </linearGradient>
        <linearGradient id="ac-lck-s" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#9cb7cf"/><stop offset="50%" stop-color="#ffffff"/><stop offset="100%" stop-color="#6c8aa6"/>
        </linearGradient>
      </defs>
      <path d="M7.5 10.5V7.5a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="url(#ac-lck-s)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M7.5 10.5V7.5a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="#456480" stroke-width="0.7"/>
      <rect x="4.5" y="10" width="15" height="11.5" rx="2.4" fill="url(#ac-lck-b)" stroke="#8c4e02" stroke-width="1.2"/>
      <rect x="5.5" y="11" width="13" height="4.8" rx="1.5" fill="#ffffff" fill-opacity="0.45"/>
      <circle cx="12" cy="15.2" r="1.5" fill="#5e3200"/>
      <path d="M12 16.5v2.2" stroke="#5e3200" stroke-width="1.5" stroke-linecap="round"/>`
    },

    // 12. Invite Code / Key (3D Glossy Crystal Key)
    key: {
      body: `<defs>
        <linearGradient id="ac-key-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff4ad"/><stop offset="48%" stop-color="#f7b924"/><stop offset="100%" stop-color="#ba6d05"/>
        </linearGradient>
      </defs>
      <path d="M8.5 4a5.2 5.2 0 1 0 3.7 8.85l2.3 2.3h2.1v2.1h2.1v2.2h2.8v-3.1l-6.6-6.6A5.2 5.2 0 0 0 8.5 4zm-1.2 3.2a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z" fill="url(#ac-key-g)" stroke="#8a4c02" stroke-width="1.15" stroke-linejoin="round"/>
      <ellipse cx="8.2" cy="6.2" rx="2.8" ry="1.1" fill="#ffffff" fill-opacity="0.58"/>`
    },

    // 13. System Settings (3D Vista Glass Monitor with Green Orb Check)
    system: {
      body: `<defs>
        <linearGradient id="ac-sys-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9ce4ff"/><stop offset="50%" stop-color="#2296e8"/><stop offset="100%" stop-color="#0c559e"/>
        </linearGradient>
        <linearGradient id="ac-sys-c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8df593"/><stop offset="100%" stop-color="#19a344"/>
        </linearGradient>
      </defs>
      <rect x="2.5" y="3.2" width="19" height="13.2" rx="2.2" fill="#d9ecfa" stroke="#2c6396" stroke-width="1.2"/>
      <rect x="4.2" y="4.9" width="15.6" height="9.8" rx="1" fill="url(#ac-sys-s)"/>
      <path d="M4.2 4.9h15.6v4.6c-4.5 1.2-11.1 1.2-15.6 0z" fill="#ffffff" fill-opacity="0.4"/>
      <path d="M9.5 16.4h5l1.2 3.4H8.3z" fill="#8cb7d9" stroke="#2c6396" stroke-width="1"/>
      <path d="M6.8 20.5h10.4" stroke="#2c6396" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="17.2" cy="14.5" r="4.3" fill="url(#ac-sys-c)" stroke="#0f732e" stroke-width="1.05"/>
      <path d="M15.3 14.6l1.3 1.3 2.6-2.7" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`
    },

    // 14. Search (3D Crystal Aero Magnifying Glass)
    search: {
      body: `<defs>
        <radialGradient id="ac-src-l" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#aee5ff"/><stop offset="100%" stop-color="#35a1ed"/>
        </radialGradient>
        <linearGradient id="ac-src-h" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8cc8f5"/><stop offset="100%" stop-color="#1d5b96"/>
        </linearGradient>
      </defs>
      <path d="M15.2 15.2l5.8 5.8" stroke="url(#ac-src-h)" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M15.2 15.2l5.8 5.8" stroke="#0f3e6e" stroke-width="0.7" stroke-linecap="round"/>
      <circle cx="10.2" cy="10.2" r="7.1" fill="url(#ac-src-l)" stroke="#1b6bb5" stroke-width="1.5"/>
      <ellipse cx="8.3" cy="7.5" rx="3.4" ry="1.8" fill="#ffffff" fill-opacity="0.75" transform="rotate(-32 8.3 7.5)"/>`
    },

    // 15. Reload (3D Classic Glossy Emerald Refresh Arrows)
    reload: {
      body: `<defs>
        <linearGradient id="ac-rld-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9cf78f"/><stop offset="50%" stop-color="#27bf53"/><stop offset="100%" stop-color="#117d33"/>
        </linearGradient>
      </defs>
      <path d="M18.6 7.4A7.6 7.6 0 0 0 5.3 9.2l2.6 1A4.8 4.8 0 0 1 16.4 9l-2 1.8h6.4V4.4z" fill="url(#ac-rld-g)" stroke="#0e6929" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M5.4 16.6a7.6 7.6 0 0 0 13.3-1.8l-2.6-1a4.8 4.8 0 0 1-8.5 1.2l2-1.8H3.2v6.4z" fill="url(#ac-rld-g)" stroke="#0e6929" stroke-width="1.05" stroke-linejoin="round"/>`
    },

    // 16. Delete (3D Glossy Ruby/Glass Trash Can)
    delete: {
      body: `<defs>
        <linearGradient id="ac-del-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ff9999"/><stop offset="45%" stop-color="#e83b35"/><stop offset="100%" stop-color="#a81414"/>
        </linearGradient>
        <linearGradient id="ac-del-t" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f28c88"/>
        </linearGradient>
      </defs>
      <path d="M5.5 7.5h13l-1.2 13a2 2 0 0 1-2 1.8H8.7a2 2 0 0 1-2-1.8z" fill="url(#ac-del-b)" stroke="#8a1212" stroke-width="1.15" stroke-linejoin="round"/>
      <rect x="3.5" y="4.8" width="17" height="2.8" rx="1.2" fill="url(#ac-del-t)" stroke="#8a1212" stroke-width="1.1"/>
      <path d="M9.2 4.8V3.4a1.2 1.2 0 0 1 1.2-1.2h3.2a1.2 1.2 0 0 1 1.2 1.2v1.4" fill="none" stroke="#8a1212" stroke-width="1.3"/>
      <path d="M9.5 10.5v8M12 10.5v8M14.5 10.5v8" stroke="#ffffff" stroke-opacity="0.72" stroke-width="1.3" stroke-linecap="round"/>`
    },

    // 17. Mark Read (3D Open Envelope with Glossy Green Check)
    markRead: {
      body: `<defs>
        <linearGradient id="ac-mrd-e" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#b8dffa"/>
        </linearGradient>
        <linearGradient id="ac-mrd-c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8cf593"/><stop offset="100%" stop-color="#179e41"/>
        </linearGradient>
      </defs>
      <path d="M2.5 9.2L11.5 3.5l9 5.7v9.3a1.8 1.8 0 0 1-1.8 1.8H4.3a1.8 1.8 0 0 1-1.8-1.8z" fill="url(#ac-mrd-e)" stroke="#2c75b8" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M2.8 9.4l8.7 5.2 8.7-5.2" fill="none" stroke="#4d94cf" stroke-width="1.2"/>
      <circle cx="17.8" cy="17.2" r="4.5" fill="url(#ac-mrd-c)" stroke="#0f6e2d" stroke-width="1.05"/>
      <path d="M15.8 17.3l1.4 1.4 2.7-2.8" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`
    },

    // 18. Account Grid (3D Glossy Aqua 4-Orb Grid)
    grid: {
      body: `<defs>
        <radialGradient id="ac-grd-b" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#d8f5ff"/><stop offset="55%" stop-color="#299df2"/><stop offset="100%" stop-color="#0d5ca8"/>
        </radialGradient>
        <radialGradient id="ac-grd-g" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#d6ffe0"/><stop offset="55%" stop-color="#2ec760"/><stop offset="100%" stop-color="#107834"/>
        </radialGradient>
      </defs>
      <rect x="3" y="3" width="8" height="8" rx="2.4" fill="url(#ac-grd-b)" stroke="#0d5296" stroke-width="1"/>
      <rect x="13" y="3" width="8" height="8" rx="2.4" fill="url(#ac-grd-g)" stroke="#0f6e2e" stroke-width="1"/>
      <rect x="3" y="13" width="8" height="8" rx="2.4" fill="url(#ac-grd-g)" stroke="#0f6e2e" stroke-width="1"/>
      <rect x="13" y="13" width="8" height="8" rx="2.4" fill="url(#ac-grd-b)" stroke="#0d5296" stroke-width="1"/>`
    },

    // 19. Back (Classic Vista Glossy Blue Back Orb)
    back: {
      body: `<defs>
        <radialGradient id="ac-bck-o" cx="45%" cy="22%" r="72%">
          <stop offset="0%" stop-color="#c4eeff"/><stop offset="48%" stop-color="#2194eb"/><stop offset="100%" stop-color="#0b4d96"/>
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="9.6" fill="url(#ac-bck-o)" stroke="#0a417d" stroke-width="1.2"/>
      <ellipse cx="12" cy="7.2" rx="6.4" ry="3.4" fill="#ffffff" fill-opacity="0.45"/>
      <path d="M13.5 7.6L8.8 12l4.7 4.4" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`
    },

    // 20. Reply (3D Glossy Blue Curved Arrow)
    reply: {
      body: `<defs>
        <linearGradient id="ac-rpl-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#96dcff"/><stop offset="50%" stop-color="#228ce3"/><stop offset="100%" stop-color="#0f549e"/>
        </linearGradient>
      </defs>
      <path d="M10.5 5.2L3.2 11.4l7.3 6.2v-3.8c4.4 0 7.7 1.4 10.2 5-.8-5.4-3.7-9.8-10.2-10.2z" fill="url(#ac-rpl-g)" stroke="#0c4685" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M9.6 7.1L5.1 11l4.5 1.2c3.5-.3 6.2.4 8.2 1.8-1.5-2.7-4-4.2-8.2-4.4z" fill="#ffffff" fill-opacity="0.42"/>`
    },

    // 21. Forward (3D Glossy Emerald Forward Arrow)
    forward: {
      body: `<defs>
        <linearGradient id="ac-fwd-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9bf798"/><stop offset="50%" stop-color="#28bd56"/><stop offset="100%" stop-color="#117831"/>
        </linearGradient>
      </defs>
      <path d="M13.5 5.2l7.3 6.2-7.3 6.2v-3.8c-4.4 0-7.7 1.4-10.2 5 .8-5.4 3.7-9.8 10.2-10.2z" fill="url(#ac-fwd-g)" stroke="#0d6328" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M14.4 7.1l4.5 3.9-4.5 1.2c-3.5-.3-6.2.4-8.2 1.8 1.5-2.7 4-4.2 8.2-4.4z" fill="#ffffff" fill-opacity="0.42"/>`
    },

    // 22. Add (3D Glossy Green Plus Orb)
    add: {
      body: `<defs>
        <radialGradient id="ac-add-o" cx="45%" cy="22%" r="72%">
          <stop offset="0%" stop-color="#c9ffcf"/><stop offset="48%" stop-color="#27c258"/><stop offset="100%" stop-color="#0f7530"/>
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="9.4" fill="url(#ac-add-o)" stroke="#0c6127" stroke-width="1.2"/>
      <ellipse cx="12" cy="7.2" rx="6.2" ry="3.2" fill="#ffffff" fill-opacity="0.45"/>
      <path d="M12 7.5v9M7.5 12h9" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round"/>`
    },

    // 23. Attachment (3D Brushed Metallic Silver-Blue Paperclip)
    attachment: {
      body: `<defs>
        <linearGradient id="ac-att-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d4edff"/><stop offset="50%" stop-color="#4e97d6"/><stop offset="100%" stop-color="#1b5185"/>
        </linearGradient>
      </defs>
      <path d="M16.5 6.5l-7.8 7.8a2.3 2.3 0 1 0 3.25 3.25l8.1-8.1a4 4 0 0 0-5.65-5.65L5.8 12.4a5.6 5.6 0 0 0 7.9 7.9l6.7-6.7" fill="none" stroke="url(#ac-att-g)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    },

    // 24. Clear Format (3D Glossy Pink & White Eraser)
    clear: {
      body: `<defs>
        <linearGradient id="ac-clr-p" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffd1e0"/><stop offset="55%" stop-color="#f26b96"/><stop offset="100%" stop-color="#b8325e"/>
        </linearGradient>
        <linearGradient id="ac-clr-w" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#c4e2fa"/>
        </linearGradient>
      </defs>
      <path d="M13.8 4.4l6 6-7.6 7.6H6.8l-3-3z" fill="url(#ac-clr-p)" stroke="#8c2346" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M8.5 9.7l6 6-2.3 2.3H6.8l-3-3z" fill="url(#ac-clr-w)" stroke="#3b75a8" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M4 20.2h16" stroke="#3b75a8" stroke-width="1.6" stroke-linecap="round"/>`
    },

    // 25. Close (3D Glossy Ruby Close Orb)
    close: {
      body: `<defs>
        <radialGradient id="ac-cls-o" cx="45%" cy="22%" r="72%">
          <stop offset="0%" stop-color="#ffc2c2"/><stop offset="48%" stop-color="#e83535"/><stop offset="100%" stop-color="#960e0e"/>
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="9.2" fill="url(#ac-cls-o)" stroke="#7a0b0b" stroke-width="1.15"/>
      <ellipse cx="12" cy="7.3" rx="6" ry="3" fill="#ffffff" fill-opacity="0.45"/>
      <path d="M8.8 8.8l6.4 6.4M15.2 8.8l-6.4 6.4" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round"/>`
    },

    // 26. Envelope (3D Glossy Golden-White Envelope)
    envelope: {
      body: `<defs>
        <linearGradient id="ac-env-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fffbe0"/><stop offset="52%" stop-color="#ffd966"/><stop offset="100%" stop-color="#e09a14"/>
        </linearGradient>
      </defs>
      <rect x="2.5" y="5" width="19" height="14" rx="2.2" fill="url(#ac-env-b)" stroke="#a36205" stroke-width="1.2"/>
      <path d="M3 6.2l9 6.3 9-6.3" fill="none" stroke="#a36205" stroke-width="1.25" stroke-linejoin="round"/>
      <path d="M3.5 5.8h17v4.5c-5 1.3-12 1.3-17 0z" fill="#ffffff" fill-opacity="0.48"/>`
    },

    // 27. Download (3D Glossy Emerald Down Arrow)
    download: {
      body: `<defs>
        <linearGradient id="ac-dnl-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#96f799"/><stop offset="50%" stop-color="#23bd54"/><stop offset="100%" stop-color="#0f7831"/>
        </linearGradient>
      </defs>
      <path d="M9 3.5h6v7.5h3.8L12 18.2 5.2 11H9z" fill="url(#ac-dnl-g)" stroke="#0d6328" stroke-width="1.15" stroke-linejoin="round"/>
      <rect x="4" y="19.2" width="16" height="2.4" rx="1.1" fill="#4698db" stroke="#185994" stroke-width="0.9"/>`
    },

    // 28. View / Eye (3D Glossy Crystal Eye)
    view: {
      body: `<defs>
        <radialGradient id="ac-viw-i" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#c4f2ff"/><stop offset="52%" stop-color="#1b95eb"/><stop offset="100%" stop-color="#0a4a8f"/>
        </radialGradient>
      </defs>
      <path d="M2.2 12C4.5 7.4 8 5.4 12 5.4s7.5 2 9.8 6.6c-2.3 4.6-5.8 6.6-9.8 6.6s-7.5-2-9.8-6.6z" fill="#f5fbff" stroke="#2c75b8" stroke-width="1.25"/>
      <circle cx="12" cy="12" r="4.2" fill="url(#ac-viw-i)" stroke="#0d5296" stroke-width="1"/>
      <circle cx="12" cy="12" r="1.6" fill="#06294d"/>
      <circle cx="10.7" cy="10.5" r="1" fill="#ffffff"/>`
    },

    // 29. Add Contact (3D Buddy + Green Plus)
    userPlus: {
      body: `<defs>
        <radialGradient id="ac-usp-h" cx="38%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#d4f3ff"/><stop offset="50%" stop-color="#38a6f5"/><stop offset="100%" stop-color="#0d5aa8"/>
        </radialGradient>
        <linearGradient id="ac-usp-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#87d2ff"/><stop offset="100%" stop-color="#166ec4"/>
        </linearGradient>
        <linearGradient id="ac-usp-p" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9cf798"/><stop offset="100%" stop-color="#199e42"/>
        </linearGradient>
      </defs>
      <path d="M2.5 20.5c.4-4.2 3.3-6.8 7.5-6.8s7.1 2.6 7.5 6.8a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z" fill="url(#ac-usp-b)" stroke="#0d5091" stroke-width="1.1"/>
      <circle cx="10" cy="8" r="4.1" fill="url(#ac-usp-h)" stroke="#0c4c8f" stroke-width="1.1"/>
      <circle cx="18.2" cy="16.8" r="4.2" fill="url(#ac-usp-p)" stroke="#0e6e2c" stroke-width="1"/>
      <path d="M18.2 14.8v4M16.2 16.8h4" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>`
    },

    // 30. Folder (3D Classic Vista Glossy Golden-Blue Folder with Paper)
    folder: {
      body: `<defs>
        <linearGradient id="ac-fld-bk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffe785"/><stop offset="100%" stop-color="#d48b11"/>
        </linearGradient>
        <linearGradient id="ac-fld-fr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9be4ff"/><stop offset="48%" stop-color="#2fa2f0"/><stop offset="100%" stop-color="#0f64b5"/>
        </linearGradient>
      </defs>
      <path d="M2.5 6.4A1.9 1.9 0 0 1 4.4 4.5h5l1.8 2h8.4a1.9 1.9 0 0 1 1.9 1.9v9.7a1.9 1.9 0 0 1-1.9 1.9H4.4a1.9 1.9 0 0 1-1.9-1.9z" fill="url(#ac-fld-bk)" stroke="#9e6206" stroke-width="1.15" stroke-linejoin="round"/>
      <rect x="5" y="7.5" width="14" height="5" rx="1" fill="#ffffff" stroke="#7fb3dc" stroke-width="0.9"/>
      <path d="M2.2 10.6a1.4 1.4 0 0 1 1.4-1.4h16.8a1.4 1.4 0 0 1 1.4 1.6l-1.1 7.6a1.9 1.9 0 0 1-1.9 1.6H5.2a1.9 1.9 0 0 1-1.9-1.6z" fill="url(#ac-fld-fr)" stroke="#0c4f94" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M3.4 10.4h17.2l-.5 3.6c-5 1.2-11.2 1.2-16.2 0z" fill="#ffffff" fill-opacity="0.46"/>`
    },

    // 31. Clipboard (3D Classic Glossy Board + Metallic Clip + Crisp Paper)
    clipboard: {
      body: `<defs>
        <linearGradient id="ac-clb-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7fd5ff"/><stop offset="50%" stop-color="#1e8ee3"/><stop offset="100%" stop-color="#0c559e"/>
        </linearGradient>
        <linearGradient id="ac-clb-p" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#dceeff"/>
        </linearGradient>
        <linearGradient id="ac-clb-c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff4ad"/><stop offset="50%" stop-color="#f2b224"/><stop offset="100%" stop-color="#b56c04"/>
        </linearGradient>
      </defs>
      <rect x="3.5" y="4" width="17" height="18" rx="2.4" fill="url(#ac-clb-b)" stroke="#0b4a8a" stroke-width="1.2"/>
      <rect x="6" y="6.8" width="12" height="12.8" rx="1.2" fill="url(#ac-clb-p)" stroke="#3e7fb8" stroke-width="0.9"/>
      <path d="M8.2 10.8h7.6M8.2 13.6h7.6M8.2 16.4h5" stroke="#5393cc" stroke-width="1.2" stroke-linecap="round"/>
      <rect x="7.5" y="2.2" width="9" height="4.2" rx="1.6" fill="url(#ac-clb-c)" stroke="#8c4e02" stroke-width="1.1"/>
      <rect x="8.8" y="3" width="6.4" height="1.4" rx="0.7" fill="#ffffff" fill-opacity="0.65"/>`
    },

    // 32. Send Status: Sent / Arrow Up (3D Glossy Paper Plane + Green Up Orb)
    sendArrowUp: {
      body: `<defs>
        <linearGradient id="ac-sau-p" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#72d4ff"/><stop offset="100%" stop-color="#1479d4"/>
        </linearGradient>
        <radialGradient id="ac-sau-b" cx="40%" cy="25%" r="70%">
          <stop offset="0%" stop-color="#c4ffca"/><stop offset="52%" stop-color="#28c45a"/><stop offset="100%" stop-color="#107832"/>
        </radialGradient>
      </defs>
      <path d="M21 2.8L2.2 10.4l6.2 2.7 3.1 6.1L21 2.8z" fill="url(#ac-sau-p)" stroke="#0c559e" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M21 2.8L8.4 13.1" stroke="#0c559e" stroke-width="1.1"/>
      <path d="M18.6 4.4L4.8 10.2l3.6 1.5z" fill="#ffffff" fill-opacity="0.65"/>
      <circle cx="17.5" cy="17.5" r="4.8" fill="url(#ac-sau-b)" stroke="#0d6328" stroke-width="1.05"/>
      <path d="M17.5 19.7v-4.2m0 0l-1.8 1.8m1.8-1.8l1.8 1.8" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`
    },

    // 33. Send Status: Delivered (3D Glossy Paper Plane + Green Check Orb)
    sendCheck: {
      body: `<defs>
        <linearGradient id="ac-sck-p" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#72d4ff"/><stop offset="100%" stop-color="#1479d4"/>
        </linearGradient>
        <radialGradient id="ac-sck-b" cx="40%" cy="25%" r="70%">
          <stop offset="0%" stop-color="#c4ffca"/><stop offset="52%" stop-color="#28c45a"/><stop offset="100%" stop-color="#107832"/>
        </radialGradient>
      </defs>
      <path d="M21 2.8L2.2 10.4l6.2 2.7 3.1 6.1L21 2.8z" fill="url(#ac-sck-p)" stroke="#0c559e" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M21 2.8L8.4 13.1" stroke="#0c559e" stroke-width="1.1"/>
      <path d="M18.6 4.4L4.8 10.2l3.6 1.5z" fill="#ffffff" fill-opacity="0.65"/>
      <circle cx="17.5" cy="17.5" r="4.8" fill="url(#ac-sck-b)" stroke="#0d6328" stroke-width="1.05"/>
      <path d="M15.4 17.6l1.4 1.4 2.8-2.9" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`
    },

    // 34. Send Status: Warning / Complained (3D Glossy Paper Plane + Amber Orb)
    sendExclamation: {
      body: `<defs>
        <linearGradient id="ac-sex-p" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#72d4ff"/><stop offset="100%" stop-color="#1479d4"/>
        </linearGradient>
        <radialGradient id="ac-sex-b" cx="40%" cy="25%" r="70%">
          <stop offset="0%" stop-color="#fff8b0"/><stop offset="52%" stop-color="#f5b31a"/><stop offset="100%" stop-color="#b86504"/>
        </radialGradient>
      </defs>
      <path d="M21 2.8L2.2 10.4l6.2 2.7 3.1 6.1L21 2.8z" fill="url(#ac-sex-p)" stroke="#0c559e" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M21 2.8L8.4 13.1" stroke="#0c559e" stroke-width="1.1"/>
      <circle cx="17.5" cy="17.5" r="4.8" fill="url(#ac-sex-b)" stroke="#8c4c02" stroke-width="1.05"/>
      <path d="M17.5 15.1v2.8" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="17.5" cy="19.8" r="0.95" fill="#ffffff"/>`
    },

    // 35. Send Status: Bounced / Failed (3D Glossy Paper Plane + Ruby X Orb)
    sendX: {
      body: `<defs>
        <linearGradient id="ac-snx-p" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#72d4ff"/><stop offset="100%" stop-color="#1479d4"/>
        </linearGradient>
        <radialGradient id="ac-snx-b" cx="40%" cy="25%" r="70%">
          <stop offset="0%" stop-color="#ffc7c7"/><stop offset="52%" stop-color="#e83535"/><stop offset="100%" stop-color="#960e0e"/>
        </radialGradient>
      </defs>
      <path d="M21 2.8L2.2 10.4l6.2 2.7 3.1 6.1L21 2.8z" fill="url(#ac-snx-p)" stroke="#0c559e" stroke-width="1.15" stroke-linejoin="round"/>
      <path d="M21 2.8L8.4 13.1" stroke="#0c559e" stroke-width="1.1"/>
      <circle cx="17.5" cy="17.5" r="4.8" fill="url(#ac-snx-b)" stroke="#7a0b0b" stroke-width="1.05"/>
      <path d="M15.7 15.7l3.6 3.6M19.3 15.7l-3.6 3.6" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>`
    },

    // 36. Deleted Email (3D Glossy Envelope + Ruby X Orb)
    emailRemove: {
      body: `<defs>
        <linearGradient id="ac-erm-e" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#c4e2fa"/>
        </linearGradient>
        <radialGradient id="ac-erm-b" cx="40%" cy="25%" r="70%">
          <stop offset="0%" stop-color="#ffc7c7"/><stop offset="52%" stop-color="#e83535"/><stop offset="100%" stop-color="#960e0e"/>
        </radialGradient>
      </defs>
      <rect x="2.2" y="4.5" width="17.5" height="12.5" rx="2" fill="url(#ac-erm-e)" stroke="#2c75b8" stroke-width="1.15"/>
      <path d="M2.8 5.6l8.2 5.5 8.2-5.5" fill="none" stroke="#4d94cf" stroke-width="1.2"/>
      <circle cx="17.6" cy="16.8" r="4.6" fill="url(#ac-erm-b)" stroke="#7a0b0b" stroke-width="1.05"/>
      <path d="M15.9 15.1l3.4 3.4M19.3 15.1l-3.4 3.4" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>`
    },
  }
})

/**
 * Mapping from existing flat icon names to Aero (Classic) 3D Glossy icons.
 */
export const CLASSIC_ICON_MAP = {
  'hugeicons:quill-write-01': 'aero-classic:compose',
  'hugeicons:mailbox-01': 'aero-classic:inbox',
  'cil:send': 'aero-classic:sent',
  'ep:document': 'aero-classic:draft',
  'solar:star-line-duotone': 'aero-classic:starOutline',
  'fluent-color:star-16': 'aero-classic:starFilled',
  'fluent:settings-48-regular': 'aero-classic:settings',
  'fluent:settings-24-filled': 'aero-classic:settings',
  'fluent:data-pie-20-regular': 'aero-classic:analytics',
  'si:user-alt-2-line': 'aero-classic:user',
  'mynaui:user': 'aero-classic:user',
  'iconoir:user': 'aero-classic:user',
  'mage:user': 'aero-classic:user',
  'fluent:mail-list-28-regular': 'aero-classic:allMail',
  'fluent:lock-closed-16-regular': 'aero-classic:lock',
  'fluent:fingerprint-20-filled': 'aero-classic:key',
  'eos-icons:system-ok-outlined': 'aero-classic:system',
  'bytesize:search': 'aero-classic:search',
  'iconoir:search': 'aero-classic:search',
  'ion:reload': 'aero-classic:reload',
  'bitcoin-icons:refresh-filled': 'aero-classic:reload',
  'uiw:delete': 'aero-classic:delete',
  'material-symbols:delete-outline-rounded': 'aero-classic:delete',
  'fluent:mail-read-20-regular': 'aero-classic:markRead',
  'ic:round-mark-email-read': 'aero-classic:markRead',
  'akar-icons:dot-grid-fill': 'aero-classic:grid',
  'material-symbols-light:arrow-back-ios-new': 'aero-classic:back',
  'fluent-mdl2:reply': 'aero-classic:reply',
  'iconoir:arrow-up-right': 'aero-classic:forward',
  'ion:add-outline': 'aero-classic:add',
  'material-symbols:add-rounded': 'aero-classic:add',
  'iconamoon:attachment-fill': 'aero-classic:attachment',
  'icon-park-outline:clear-format': 'aero-classic:clear',
  'material-symbols-light:close-rounded': 'aero-classic:close',
  'eva:email-fill': 'aero-classic:envelope',
  'mdi-light:email': 'aero-classic:envelope',
  'lets-icons:e-mail': 'aero-classic:envelope',
  'system-uicons:push-down': 'aero-classic:download',
  'hugeicons:view': 'aero-classic:view',
  'fa7-solid:user-plus': 'aero-classic:userPlus',
  'flat-color-icons:folder': 'aero-classic:folder',
  'fluent-color:clipboard-24': 'aero-classic:clipboard',
  'bi:send-arrow-up-fill': 'aero-classic:sendArrowUp',
  'bi:send-check-fill': 'aero-classic:sendCheck',
  'bi:send-exclamation-fill': 'aero-classic:sendExclamation',
  'bi:send-x-fill': 'aero-classic:sendX',
  'mdi:email-remove': 'aero-classic:emailRemove',
  'fluent:broom-sparkle-16-regular': 'aero-classic:clear',
  'material-symbols-light:timer-arrow-down-outline': 'aero-classic:download',
  'material-symbols-light:timer-arrow-up-outline': 'aero-classic:sendArrowUp',
  'fe:warning': 'aero-classic:sendExclamation',
  'lsicon:edit-outline': 'aero-classic:compose',
  'ic:round-list': 'aero-classic:grid',
  'ion:ban-outline': 'aero-classic:close',
  'fluent-color:document-32': 'aero-classic:draft',
}
