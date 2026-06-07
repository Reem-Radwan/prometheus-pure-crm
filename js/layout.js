/**
 * Prometheus CRM — Shared Layout
 * Include this script in any page to inject the header and sidebar.
 * Usage: <script src="layout.js"></script>
 * Then call: Layout.init({ activePage: 'departments' });
 */
const Layout = (() => {

  const SHARED_CSS = `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --clr-bg:        #f4f4f2;
      --clr-surface:   #ffffff;
      --clr-border:    #e0ddd8;
      --clr-orange:    #e07b20;
      --clr-orange-lt: #f09040;
      --clr-orange-dk: #b85e10;
      --clr-gray:      #9a9590;
      --clr-gray-lt:   #6b6560;
      --clr-text:      #1e1c1a;
      --clr-text-sub:  #7a7570;
      --font-display:  'Cormorant Garamond', Georgia, serif;
      --font-ui:       'Jost', sans-serif;
      --header-h:      68px;
      --sidebar-w:     280px;
      --radius:        6px;
      --radius-sm:     4px;
      --shadow:        0 8px 32px rgba(0,0,0,.10);
      --transition:    .22s cubic-bezier(.4,0,.2,1);
    }

    body {
      background: var(--clr-bg);
      font-family: 'Times New Roman', Times, serif;
      color: var(--clr-text);
      min-height: 100vh;
    }

    /* ═══ HEADER ═══ */
    header {
      height: var(--header-h);
      background: var(--clr-surface);
      border-bottom: 1px solid var(--clr-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 28px 0 20px;
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 100;
      box-shadow: 0 1px 0 var(--clr-border), 0 4px 16px rgba(0,0,0,.05);
    }
    .header-left { display: flex; align-items: center; gap: 0; }
    .menu-btn {
      width: 40px; height: 40px;
      border: none; background: none;
      border-radius: var(--radius);
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      gap: 5px; cursor: pointer;
      transition: background var(--transition);
      margin-right: 4px; flex-shrink: 0;
    }
    .menu-btn:hover { background: rgba(224,123,32,.07); }
    .menu-btn span {
      display: block; height: 1.5px;
      background: var(--clr-gray-lt);
      border-radius: 2px;
      transition: width var(--transition), background var(--transition);
    }
    .menu-btn span:nth-child(1) { width: 18px; }
    .menu-btn span:nth-child(2) { width: 14px; }
    .menu-btn span:nth-child(3) { width: 18px; }
    .menu-btn:hover span { background: var(--clr-orange); }
    .menu-btn:hover span:nth-child(2) { width: 18px; }
    .logo {
      display: flex; align-items: center; gap: 12px;
      text-decoration: none; user-select: none; padding: 0 8px;
    }
    .logo-icon { width: 36px; height: 36px; flex-shrink: 0; }
    .logo-divider { width: 1px; height: 28px; background: var(--clr-border); margin: 0 4px; }
    .logo-text { display: flex; flex-direction: column; line-height: 1; gap: 3px; }
    .logo-name {
      font-family: 'Times New Roman', Times, serif;
      font-size: 1.45rem; font-weight: 700;
      letter-spacing: .04em; color: var(--clr-text);
    }
    .logo-tag {
      font-family: 'Times New Roman', Times, serif;
      font-size: .6rem; font-weight: 500;
      letter-spacing: .22em; text-transform: uppercase;
      color: var(--clr-orange);
    }
    .header-right { display: flex; align-items: center; gap: 8px; }
    .user-btn {
      display: flex; align-items: center; gap: 10px;
      background: none; border: 1px solid var(--clr-border);
      border-radius: var(--radius);
      padding: 6px 10px 6px 6px;
      cursor: pointer; color: var(--clr-text);
      font-family: 'Times New Roman', Times, serif;
      font-size: .84rem;
      transition: border-color var(--transition), background var(--transition);
      position: relative;
    }
    .user-btn:hover { background: #faf9f7; }
    .user-btn[aria-expanded="true"] { border-color: var(--clr-orange); background: rgba(224,123,32,.04); }
    .user-avatar {
      width: 30px; height: 30px; border-radius: 50%;
      background: linear-gradient(145deg, var(--clr-orange-dk), var(--clr-orange));
      display: flex; align-items: center; justify-content: center;
      font-size: .68rem; font-weight: 600; letter-spacing: .05em;
      color: #fff; flex-shrink: 0;
      box-shadow: 0 2px 6px rgba(224,123,32,.3);
    }
    .user-info { display: flex; flex-direction: column; align-items: flex-start; gap: 1px; }
    .user-name { font-weight: 500; color: var(--clr-text); font-size: .83rem; line-height: 1; }
    .user-role { font-size: .68rem; color: var(--clr-text-sub); letter-spacing: .04em; line-height: 1; }
    .user-chevron {
      width: 14px; height: 14px; fill: none; stroke: var(--clr-gray);
      stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
      transition: transform .25s; margin-left: 2px;
    }
    .user-btn[aria-expanded="true"] .user-chevron { transform: rotate(180deg); }
    .dropdown {
      position: absolute; top: calc(100% + 8px); right: 28px;
      width: 250px; background: var(--clr-surface);
      border: 1px solid var(--clr-border); border-radius: 8px;
      box-shadow: var(--shadow); overflow: hidden;
      opacity: 0; transform: translateY(-6px) scale(.98);
      transform-origin: top right; pointer-events: none;
      transition: opacity .18s, transform .18s; z-index: 200;
    }
    .dropdown.open { opacity: 1; transform: translateY(0) scale(1); pointer-events: all; }
    .dropdown-header {
      padding: 14px 16px 12px; border-bottom: 1px solid var(--clr-border);
      background: #faf9f7; display: flex; align-items: center; gap: 10px;
    }
    .dropdown-avatar {
      width: 34px; height: 34px; border-radius: 50%;
      background: linear-gradient(145deg, var(--clr-orange-dk), var(--clr-orange));
      display: flex; align-items: center; justify-content: center;
      font-size: .72rem; font-weight: 600; color: #fff; flex-shrink: 0;
    }
    .dropdown-user-info p:first-child { font-size: .9rem; font-weight: 600; color: var(--clr-text); line-height: 1.2; }
    .dropdown-user-info p:last-child { font-size: .72rem; color: var(--clr-text-sub); margin-top: 2px; }
    .dropdown-body { padding: 8px 0; }
    .dd-btn {
      width: 100%; display: flex; align-items: center; gap: 10px;
      background: none; border: none; padding: 9px 16px;
      cursor: pointer; font-family: 'Times New Roman', Times, serif;
      font-size: .83rem; color: var(--clr-gray-lt); text-align: left;
      transition: background .15s, color .15s; letter-spacing: .01em;
    }
    .dd-btn:hover { background: #f5f3ef; color: var(--clr-text); }
    .dd-btn svg {
      width: 15px; height: 15px; flex-shrink: 0;
      stroke: var(--clr-gray); fill: none;
      stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
      transition: stroke .15s;
    }
    .dd-btn:hover svg { stroke: var(--clr-orange); }
    .dd-sep { height: 1px; background: var(--clr-border); margin: 4px 0; }
    .reset-btn {
      width: 42px; height: 42px;
      border: none; background: none;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      transition: background var(--transition);
      flex-shrink: 0;
      position: relative;
    }
    .reset-btn:hover { background: rgba(192,57,43,.1); }
    .reset-btn svg {
      width: 18px; height: 18px;
      stroke: var(--clr-gray-lt); fill: none;
      stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
      transition: stroke var(--transition), transform var(--transition);
    }
    .reset-btn:hover svg { stroke: #c0392b; transform: rotate(-45deg); }
    .reset-btn-tooltip {
      position: absolute; bottom: -28px; left: 50%; transform: translateX(-50%);
      background: rgba(30,28,26,.82); color: #fff;
      font-size: .65rem; font-weight: 500; letter-spacing: .04em;
      padding: 3px 8px; border-radius: 4px; white-space: nowrap;
      opacity: 0; pointer-events: none;
      transition: opacity .15s;
    }
    .reset-btn:hover .reset-btn-tooltip { opacity: 1; }
    .dd-btn.logout { color: #c0392b; }
    .dd-btn.logout svg { stroke: #c0392b; }
    .dd-btn.logout:hover { background: rgba(192,57,43,.06); }

    /* ═══ SIDEBAR ═══ */
    .sidebar {
      position: fixed; top: var(--header-h); left: 0;
      width: var(--sidebar-w);
      height: calc(100vh - var(--header-h));
      background: var(--clr-surface);
      border-right: 1px solid var(--clr-border);
      box-shadow: 4px 0 24px rgba(0,0,0,.07);
      transform: translateX(-100%);
      transition: transform .3s cubic-bezier(.4,0,.2,1);
      z-index: 90; display: flex; flex-direction: column; overflow: hidden;
    }
    .sidebar.open { transform: translateX(0); }
    .sidebar-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 18px 20px 16px; border-bottom: 1px solid var(--clr-border); flex-shrink: 0;
    }
    .sidebar-title {
      font-family: 'Times New Roman', Times, serif;
      font-size: .65rem; font-weight: 600;
      letter-spacing: .18em; text-transform: uppercase; color: var(--clr-text-sub);
    }
    .sidebar-close {
      width: 28px; height: 28px; border: none; background: none;
      cursor: pointer; border-radius: var(--radius-sm);
      display: flex; align-items: center; justify-content: center;
      transition: background var(--transition);
    }
    .sidebar-close:hover { background: rgba(224,123,32,.08); }
    .sidebar-close svg {
      width: 14px; height: 14px; stroke: var(--clr-gray-lt);
      stroke-width: 2; fill: none; transition: stroke var(--transition);
    }
    .sidebar-close:hover svg { stroke: var(--clr-orange); }
    .sidebar-nav {
      flex: 1; overflow-y: auto; padding: 14px 12px 20px;
      scrollbar-width: thin; scrollbar-color: var(--clr-border) transparent;
    }
    .nav-section { margin-bottom: 6px; }
    .nav-section-label {
      font-size: .6rem; font-weight: 600; letter-spacing: .18em;
      text-transform: uppercase; color: var(--clr-gray);
      padding: 10px 10px 6px; display: block;
    }
    .nav-item {
      display: flex; align-items: center; gap: 11px;
      height: 42px; padding: 0 10px; text-decoration: none;
      color: var(--clr-gray-lt); border-radius: var(--radius);
      font-size: .85rem; font-weight: 400; letter-spacing: .01em;
      transition: background var(--transition), color var(--transition);
      position: relative;
    }
    .nav-item:hover { background: #f7f3ee; color: var(--clr-text); }
    .nav-item.active {
      background: rgba(224,123,32,.09); color: var(--clr-orange); font-weight: 500;
    }
    .nav-item.active::before {
      content: ''; position: absolute; left: 0; top: 50%;
      transform: translateY(-50%); width: 3px; height: 20px;
      background: var(--clr-orange); border-radius: 0 3px 3px 0;
    }
    .nav-item svg {
      width: 17px; height: 17px; flex-shrink: 0;
      stroke: currentColor; fill: none;
      stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; opacity: .85;
    }
    .nav-item.active svg { opacity: 1; }
    .nav-badge {
      margin-left: auto; background: rgba(224,123,32,.15);
      color: var(--clr-orange-dk); font-size: .62rem; font-weight: 600;
      padding: 2px 7px; border-radius: 10px; letter-spacing: .03em;
    }
    .sidebar-footer {
      padding: 14px 12px; border-top: 1px solid var(--clr-border); flex-shrink: 0;
    }
    .sidebar-user {
      display: flex; align-items: center; gap: 10px;
      padding: 10px; border-radius: var(--radius); background: #faf9f7;
    }
    .sidebar-avatar {
      width: 32px; height: 32px; border-radius: 50%;
      background: linear-gradient(145deg, var(--clr-orange-dk), var(--clr-orange));
      display: flex; align-items: center; justify-content: center;
      font-size: .68rem; font-weight: 600; color: #fff; flex-shrink: 0;
    }
    .sidebar-user-info { flex: 1; min-width: 0; }
    .sidebar-user-name {
      font-size: .82rem; font-weight: 500; color: var(--clr-text);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .sidebar-user-role { font-size: .68rem; color: var(--clr-text-sub); margin-top: 1px; }
    .sidebar-overlay {
      position: fixed; inset: 0;
      background: rgba(30,28,26,.2); backdrop-filter: blur(2px);
      opacity: 0; visibility: hidden;
      transition: opacity .3s, visibility .3s; z-index: 80;
    }
    .sidebar-overlay.show { opacity: 1; visibility: visible; }

    /* ═══ SUB-NAV (Campaigns children) ═══ */
    .nav-group { }
    .nav-group-row {
      display: flex; align-items: center; border-radius: var(--radius);
      transition: background var(--transition);
    }
    .nav-group-row:hover { background: #f7f3ee; }
    .nav-group-link {
      display: flex; align-items: center; gap: 11px;
      flex: 1; height: 42px; padding: 0 0 0 10px;
      text-decoration: none; color: var(--clr-gray-lt);
      font-size: .85rem; font-weight: 400; letter-spacing: .01em;
      transition: color var(--transition); border-radius: var(--radius) 0 0 var(--radius);
      position: relative;
    }
    .nav-group-link:hover { color: var(--clr-text); }
    .nav-group-link.active { color: var(--clr-orange); font-weight: 500; }
    .nav-group-link.active::before {
      content: ''; position: absolute; left: 0; top: 50%;
      transform: translateY(-50%); width: 3px; height: 20px;
      background: var(--clr-orange); border-radius: 0 3px 3px 0;
    }
    .nav-group-row:has(.nav-group-link.active) { background: rgba(224,123,32,.09); }
    .nav-group-chevron-btn {
      width: 36px; height: 42px; flex-shrink: 0;
      background: none; border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      border-radius: 0 var(--radius) var(--radius) 0;
      transition: background var(--transition);
    }
    .nav-group-chevron-btn:hover { background: rgba(224,123,32,.1); }
    .nav-group-link svg.nav-icon {
      width: 17px; height: 17px; flex-shrink: 0;
      stroke: currentColor; fill: none;
      stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; opacity: .85;
    }
    .nav-group-chevron {
      margin-left: auto;
      width: 13px; height: 13px; flex-shrink: 0;
      stroke: currentColor; fill: none;
      stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
      transition: transform .22s cubic-bezier(.4,0,.2,1); opacity: .6;
    }
    .nav-group.open .nav-group-chevron { transform: rotate(180deg); }
    .nav-sub {
      overflow: hidden;
      max-height: 0;
      transition: max-height .28s cubic-bezier(.4,0,.2,1);
    }
    .nav-group.open .nav-sub { max-height: 300px; }
    .nav-sub-item {
      display: flex; align-items: center; gap: 10px;
      height: 38px; padding: 0 10px 0 36px;
      text-decoration: none; color: var(--clr-gray-lt);
      border-radius: var(--radius);
      font-size: .82rem; font-weight: 400; letter-spacing: .01em;
      transition: background var(--transition), color var(--transition);
      position: relative;
    }
    .nav-sub-item::before {
      content: ''; position: absolute; left: 20px;
      width: 5px; height: 1.5px;
      background: var(--clr-border); border-radius: 2px;
    }
    .nav-sub-item:hover { background: #f7f3ee; color: var(--clr-text); }
    .nav-sub-item.active { background: rgba(224,123,32,.07); color: var(--clr-orange); font-weight: 500; }
    .nav-sub-item.active::after {
      content: ''; position: absolute; left: 0; top: 50%;
      transform: translateY(-50%); width: 3px; height: 16px;
      background: var(--clr-orange); border-radius: 0 3px 3px 0;
    }

    /* ═══ NOTIFICATIONS ═══ */
    .notif-btn {
      position: relative;
      width: 42px; height: 42px;
      border: none; background: none;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      transition: background var(--transition);
      flex-shrink: 0;
    }
    .notif-btn:hover { background: rgba(224,123,32,.1); }
    .notif-btn-icon {
      width: 38px; height: 38px;
      display: flex; align-items: center; justify-content: center;
      position: relative;
    }
    .notif-btn-icon svg {
      width: 22px; height: 22px;
      transition: transform .2s cubic-bezier(.34,1.56,.64,1);
    }
    .notif-btn:hover .notif-btn-icon svg { transform: rotate(-12deg) scale(1.08); }
    .notif-badge {
      position: absolute; top: 1px; right: 1px;
      min-width: 17px; height: 17px; padding: 0 4px;
      background: linear-gradient(135deg, #e03535, #c0392b);
      color: #fff; font-size: .58rem; font-weight: 700;
      border-radius: 9px; display: flex; align-items: center; justify-content: center;
      border: 2px solid var(--clr-surface); line-height: 1;
      pointer-events: none; letter-spacing: .02em;
      box-shadow: 0 2px 6px rgba(192,57,43,.4);
    }
    .notif-badge.hidden { display: none; }

    /* Notification Panel */
    .notif-panel-backdrop {
      position: fixed; inset: 0; z-index: 9990;
      display: none;
    }
    .notif-panel-backdrop.open { display: block; }
    .notif-panel {
      position: fixed; top: calc(var(--header-h) + 10px); right: 20px;
      width: 420px; max-width: calc(100vw - 24px);
      max-height: calc(100vh - var(--header-h) - 30px);
      background: var(--clr-surface); border: 1px solid var(--clr-border);
      border-radius: 14px; box-shadow: 0 20px 60px rgba(0,0,0,.18), 0 4px 16px rgba(0,0,0,.08);
      z-index: 9991; display: flex; flex-direction: column; overflow: hidden;
      opacity: 0; transform: translateY(-10px) scale(.96);
      transform-origin: top right;
      transition: opacity .22s cubic-bezier(.4,0,.2,1), transform .22s cubic-bezier(.4,0,.2,1);
      pointer-events: none;
    }
    .notif-panel.open { opacity: 1; transform: translateY(0) scale(1); pointer-events: all; }

    /* Panel header */
    .notif-panel-head {
      padding: 18px 20px 14px; border-bottom: 1px solid var(--clr-border);
      background: linear-gradient(135deg, #faf9f7, #f5f3f0);
      display: flex; align-items: center; justify-content: space-between;
      flex-shrink: 0; gap: 12px;
    }
    .notif-head-left { display: flex; align-items: center; gap: 12px; }
    .notif-head-icon {
      width: 40px; height: 40px; border-radius: 11px; flex-shrink: 0;
      background: linear-gradient(135deg, rgba(224,123,32,.15), rgba(224,123,32,.08));
      border: 1.5px solid rgba(224,123,32,.22);
      display: flex; align-items: center; justify-content: center;
    }
    .notif-head-icon svg { width: 20px; height: 20px; }
    .notif-panel-title {
      font-family: 'Times New Roman', Times, serif;
      font-size: 1.05rem; font-weight: 700; color: var(--clr-text); line-height: 1;
    }
    .notif-panel-sub { font-size: .72rem; color: var(--clr-text-sub); margin-top: 3px; }
    .notif-panel-actions { display: flex; align-items: center; gap: 4px; }
    .notif-clear-btn {
      font-size: .72rem; font-weight: 500; color: var(--clr-orange);
      background: none; border: 1px solid rgba(224,123,32,.25); cursor: pointer;
      padding: 5px 10px; border-radius: 20px;
      transition: background .15s, border-color .15s;
      font-family: 'Times New Roman', Times, serif; letter-spacing: .02em;
    }
    .notif-clear-btn:hover { background: rgba(224,123,32,.08); border-color: rgba(224,123,32,.5); }
    .notif-panel-close {
      width: 30px; height: 30px; border: none; background: none; cursor: pointer;
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      transition: background var(--transition); color: var(--clr-gray);
    }
    .notif-panel-close:hover { background: rgba(0,0,0,.07); color: var(--clr-text); }
    .notif-panel-close svg { width: 13px; height: 13px; stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; }

    /* Body */
    .notif-body {
      overflow-y: auto; flex: 1;
      scrollbar-width: thin; scrollbar-color: var(--clr-border) transparent;
      padding: 8px 0;
    }
    .notif-group-label {
      font-size: .6rem; font-weight: 700; letter-spacing: .18em; text-transform: uppercase;
      color: var(--clr-gray); padding: 10px 20px 7px; display: flex; align-items: center; gap: 8px;
    }
    .notif-group-label::after {
      content: ''; flex: 1; height: 1px; background: var(--clr-border);
    }

    /* Notification card */
    .notif-item {
      display: flex; align-items: flex-start; gap: 12px;
      padding: 12px 16px 12px 20px; margin: 2px 8px;
      border-radius: 10px;
      transition: background .13s; position: relative; cursor: default;
    }
    .notif-item:hover { background: #f7f3ee; }
    .notif-icon-wrap {
      width: 38px; height: 38px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px;
    }
    .notif-icon-wrap svg { width: 17px; height: 17px; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    .notif-icon-wrap.meeting   { background: rgba(41,128,185,.12);  } .notif-icon-wrap.meeting svg   { stroke: #2980b9; }
    .notif-icon-wrap.followup  { background: rgba(142,68,173,.12);  } .notif-icon-wrap.followup svg  { stroke: #8e44ad; }
    .notif-icon-wrap.overdue   { background: rgba(192,57,43,.12);   } .notif-icon-wrap.overdue svg   { stroke: #c0392b; }
    .notif-icon-wrap.today-mtg { background: rgba(224,123,32,.13);  } .notif-icon-wrap.today-mtg svg { stroke: var(--clr-orange); }

    .notif-content { flex: 1; min-width: 0; }
    .notif-title { font-size: .86rem; font-weight: 600; color: var(--clr-text); line-height: 1.3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .notif-type-row { display: flex; align-items: center; gap: 6px; margin-top: 4px; }
    .notif-type-label { font-size: .7rem; color: var(--clr-text-sub); font-weight: 500; }
    .notif-date-row {
      display: flex; align-items: center; gap: 5px;
      margin-top: 5px; font-size: .75rem; color: var(--clr-text-sub);
    }
    .notif-date-row svg { width: 12px; height: 12px; stroke: var(--clr-gray); fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; flex-shrink: 0; }
    .notif-rep-row {
      display: flex; align-items: center; gap: 5px;
      margin-top: 3px; font-size: .72rem; color: var(--clr-text-sub);
    }
    .notif-rep-row svg { width: 11px; height: 11px; stroke: var(--clr-gray); fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; flex-shrink: 0; }
    .notif-pill {
      display: inline-flex; align-items: center; gap: 4px;
      font-size: .63rem; font-weight: 700; padding: 2px 8px;
      border-radius: 20px; margin-top: 6px; letter-spacing: .04em; text-transform: uppercase;
    }
    .notif-pill svg { width: 9px; height: 9px; stroke: currentColor; fill: none; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
    .notif-pill.today   { background: rgba(224,123,32,.15);  color: var(--clr-orange-dk); }
    .notif-pill.upcoming{ background: rgba(41,128,185,.12);  color: #1f5f8b; }
    .notif-pill.overdue { background: rgba(192,57,43,.13);   color: #922b21; }
    .notif-pill.followup{ background: rgba(142,68,173,.12);  color: #6c3483; }

    .notif-del {
      width: 28px; height: 28px; border: none; background: none; cursor: pointer;
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      color: var(--clr-gray); flex-shrink: 0; margin-top: 4px;
      opacity: 0; transition: opacity .15s, background .13s, color .13s;
    }
    .notif-item:hover .notif-del { opacity: 1; }
    .notif-del:hover { background: rgba(192,57,43,.1); color: #c0392b; }
    .notif-del svg { width: 12px; height: 12px; stroke: currentColor; fill: none; stroke-width: 2.5; stroke-linecap: round; }

    /* Empty state */
    .notif-empty {
      padding: 52px 24px; text-align: center; color: var(--clr-text-sub);
    }
    .notif-empty-icon {
      width: 64px; height: 64px; border-radius: 50%;
      background: linear-gradient(135deg, rgba(224,123,32,.08), rgba(224,123,32,.04));
      border: 1.5px solid rgba(224,123,32,.15);
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 14px;
    }
    .notif-empty-icon svg { width: 28px; height: 28px; stroke: rgba(224,123,32,.5); fill: none; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
    .notif-empty h4 { font-family: 'Times New Roman', Times, serif; font-size: .95rem; font-weight: 700; color: var(--clr-text); margin-bottom: 6px; }
    .notif-empty p { font-size: .78rem; color: var(--clr-text-sub); line-height: 1.5; }

    /* Panel footer */
    .notif-panel-foot {
      padding: 10px 20px 12px; border-top: 1px solid var(--clr-border);
      background: #faf9f7; flex-shrink: 0; text-align: center;
    }
    .notif-foot-text { font-size: .72rem; color: var(--clr-text-sub); }

    /* ═══ RESPONSIVE ═══ */
    @media (max-width: 640px) {
      :root { --header-h: 56px; }
      header { padding: 0 12px 0 8px; }
      .logo { padding: 0 4px; gap: 8px; }
      .logo-name { font-size: 1.15rem; }
      .logo-tag { display: none; }
      .logo-divider { margin: 0 2px; }
      .user-info { display: none; }
      .user-btn { padding: 5px 8px 5px 5px; gap: 6px; }
      .user-chevron { display: none; }
      .dropdown { right: 8px; width: calc(100vw - 16px); max-width: 320px; }
    }
  `;

  function getHeaderHTML() {
    return `
    <header>
      <div class="header-left">
        <button class="menu-btn" id="menuBtn" aria-label="Toggle navigation">
          <span></span><span></span><span></span>
        </button>
        <a href="index.html" class="logo">
          <svg class="logo-icon" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" fill="none">
            <rect x="4" y="16" width="28" height="18" rx="1.5" fill="#fff5ec" stroke="#e07b20" stroke-width="1.6"/>
            <path d="M2 17 L18 4 L34 17" stroke="#e07b20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <rect x="14" y="24" width="8" height="10" rx="1" fill="#e07b20" opacity=".85"/>
            <circle cx="21" cy="29.5" r=".9" fill="#fff"/>
            <rect x="6" y="20" width="6" height="5.5" rx=".8" fill="#fff" stroke="#e07b20" stroke-width="1.2"/>
            <line x1="9" y1="20" x2="9" y2="25.5" stroke="#e07b20" stroke-width=".9" opacity=".5"/>
            <rect x="24" y="20" width="6" height="5.5" rx=".8" fill="#fff" stroke="#e07b20" stroke-width="1.2"/>
            <line x1="27" y1="20" x2="27" y2="25.5" stroke="#e07b20" stroke-width=".9" opacity=".5"/>
            <circle cx="28.5" cy="8" r="3.5" fill="#e07b20"/>
            <circle cx="28.5" cy="8" r="1.4" fill="#fff"/>
            <path d="M28.5 11.5 L28.5 14" stroke="#e07b20" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
          <div class="logo-divider"></div>
          <div class="logo-text">
            <span class="logo-name">Prometheus</span>
            <span class="logo-tag">Real Estate CRM</span>
          </div>
        </a>
      </div>
      <div class="header-right">
        <button class="reset-btn" id="resetBtn" aria-label="Reset Data">
          <svg viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.46"/></svg>
          <span class="reset-btn-tooltip">Reset Data</span>
        </button>
        <button class="notif-btn" id="notifBtn" aria-label="Notifications">
          <div class="notif-btn-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Glow ring -->
              <circle cx="12" cy="12" r="11" fill="rgba(224,123,32,0)" stroke="rgba(224,123,32,0)" stroke-width="1"/>
              <!-- Bell body -->
              <path d="M5.5 10.5C5.5 7.19 8.19 4.5 11.5 4.5H12.5C15.81 4.5 18.5 7.19 18.5 10.5V16L20 17.5H4L5.5 16V10.5Z"
                fill="rgba(224,123,32,0.12)" stroke="#e07b20" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Bell top knob -->
              <path d="M10.5 4.5C10.5 3.95 10.95 3.5 11.5 3.5H12.5C13.05 3.5 13.5 3.95 13.5 4.5" stroke="#e07b20" stroke-width="1.5" stroke-linecap="round"/>
              <!-- Bell clapper / ringer -->
              <path d="M10 19.5C10 20.6 10.9 21.5 12 21.5C13.1 21.5 14 20.6 14 19.5H10Z"
                fill="#e07b20" opacity=".85"/>
              <!-- Horizontal line detail -->
              <line x1="8" y1="14" x2="16" y2="14" stroke="#e07b20" stroke-width="1" opacity=".35" stroke-linecap="round"/>
            </svg>
          </div>
          <span class="notif-badge hidden" id="notifBadge">0</span>
        </button>
        <button class="user-btn" id="userBtn" aria-expanded="false" aria-haspopup="true">
          <div class="user-avatar">RR</div>
          <div class="user-info">
            <span class="user-name">Reem Radwan</span>
            <span class="user-role">Senior Agent</span>
          </div>
          <svg class="user-chevron" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      </div>
      <div class="dropdown" id="dropdown" role="menu">
        <div class="dropdown-header">
          <div class="dropdown-avatar">RR</div>
          <div class="dropdown-user-info">
            <p>Reem Radwan</p>
            <p>reem.radwan@prometheus.re</p>
          </div>
        </div>
        <div class="dropdown-body">
          <button class="dd-btn" role="menuitem">
            <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Change Password
          </button>
          <button class="dd-btn" role="menuitem">
            <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            My Profile
          </button>
          <div class="dd-sep"></div>
          <button class="dd-btn logout" id="logoutBtn" role="menuitem">
            <svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign Out
          </button>
        </div>
      </div>
    </header>
    <!-- Notification Panel -->
    <div class="notif-panel-backdrop" id="notifBackdrop"></div>
    <div class="notif-panel" id="notifPanel">
      <div class="notif-panel-head">
        <div class="notif-head-left">
          <div class="notif-head-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5.5 10.5C5.5 7.19 8.19 4.5 11.5 4.5H12.5C15.81 4.5 18.5 7.19 18.5 10.5V16L20 17.5H4L5.5 16V10.5Z" fill="rgba(224,123,32,0.15)" stroke="#e07b20" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M10 19.5C10 20.6 10.9 21.5 12 21.5C13.1 21.5 14 20.6 14 19.5H10Z" fill="#e07b20"/>
              <path d="M10.5 4.5C10.5 3.95 10.95 3.5 11.5 3.5H12.5C13.05 3.5 13.5 3.95 13.5 4.5" stroke="#e07b20" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>
          <div>
            <div class="notif-panel-title">Notifications</div>
            <div class="notif-panel-sub" id="notifPanelSub">Loading…</div>
          </div>
        </div>
        <div class="notif-panel-actions">
          <button class="notif-clear-btn" id="notifClearAll">Clear all</button>
          <button class="notif-panel-close" id="notifClose">
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>
      <div class="notif-body" id="notifBody"></div>
      <div class="notif-panel-foot">
        <span class="notif-foot-text">Notifications auto-clear when meetings are completed or follow-ups are marked done</span>
      </div>
    </div>`;
  }

  function getSidebarHTML(activePage) {
    const isActive = (page) => activePage === page ? 'active' : '';
    return `
    <div class="sidebar-overlay" id="sidebarOverlay"></div>
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <span class="sidebar-title">Navigation menu</span>
        <button class="sidebar-close" id="sidebarClose" aria-label="Close menu">
          <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <nav class="sidebar-nav">
        <div class="nav-section">
          <span class="nav-section-label">Overview</span>
          <a href="index.html" class="nav-item ${isActive('dashboard')}">
            <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            Dashboard
          </a>
        </div>
        <div class="nav-section">
          <span class="nav-section-label">Lead Sources</span>

          <!-- Campaigns (collapsible group) -->
          <div class="nav-group ${['campaigns','events','social-media','tv-ads','street-ads'].includes(activePage) ? 'open' : ''}" id="navGroupCampaigns">
            <div class="nav-group-row">
              <a href="campaigns.html" class="nav-group-link ${isActive('campaigns')}">
                <svg class="nav-icon" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                Campaigns
              </a>
              <button class="nav-group-chevron-btn" id="campaignsChevronBtn" aria-label="Toggle campaigns">
                <svg class="nav-group-chevron" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
            <div class="nav-sub">
              <a href="events.html"       class="nav-sub-item ${isActive('events')}">Events</a>
              <a href="social-media.html" class="nav-sub-item ${isActive('social-media')}">Social Media</a>
              <a href="tv-ads.html"       class="nav-sub-item ${isActive('tv-ads')}">TV Ads</a>
              <a href="street-ads.html"   class="nav-sub-item ${isActive('street-ads')}">Street Ads</a>
            </div>
          </div>

          <!-- Brokers -->
          <a href="brokers.html" class="nav-item ${isActive('brokers')}" data-page="brokers">
            <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Brokers
          </a>
        </div>
        <div class="nav-section">
          <span class="nav-section-label">Leads</span>

          <!-- Leads (collapsible group) -->
          <div class="nav-group ${['all-leads','callcenter-leads','sales-leads','broker-leads','event-leads','vip-leads','walkin-leads'].includes(activePage) ? 'open' : ''}" id="navGroupLeads">
            <div class="nav-group-row">
              <a href="all-leads.html" class="nav-group-link ${isActive('all-leads')}">
                <svg class="nav-icon" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                Leads
              </a>
              <button class="nav-group-chevron-btn" id="leadsChevronBtn" aria-label="Toggle leads">
                <svg class="nav-group-chevron" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
            <div class="nav-sub">
              <a href="all-leads.html"     class="nav-sub-item ${isActive('all-leads')}">All Leads</a>
              <a href="call-center.html"   class="nav-sub-item ${isActive('callcenter-leads')}">Call Center Leads</a>
              <a href="sales-leads.html"   class="nav-sub-item ${isActive('sales-leads')}">Sales Leads</a>
              <a href="broker-leads.html"  class="nav-sub-item ${isActive('broker-leads')}">Broker Leads</a>
              <a href="event-leads.html"   class="nav-sub-item ${isActive('event-leads')}">Event Leads</a>
              <a href="vip-leads.html"     class="nav-sub-item ${isActive('vip-leads')}">VIP Leads</a>
              <a href="walkin-leads.html"  class="nav-sub-item ${isActive('walkin-leads')}">Walk-in Leads</a>
            </div>
          </div>
        </div>
        <div class="nav-section">
          <span class="nav-section-label">Management</span>
          <a href="sales-calls-for-leads.html" class="nav-item ${isActive('sales-calls-for-leads')}" data-page="sales-calls-for-leads">
            <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.83a16 16 0 0 0 6.29 6.29l1.62-1.62a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Calls Management
          </a>
          <a href="meetings-with-leads.html" class="nav-item ${isActive('meetings-with-leads')}" data-page="meetings-with-leads">
            <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Meetings Management
          </a>
          <a href="follow-up-leads.html" class="nav-item ${isActive('follow-up-leads')}" data-page="follow-up-leads">
            <svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            Follow-Up Management
          </a>
        </div>
        <div class="nav-section">
          <span class="nav-section-label">Organisation</span>
          <a href="departments.html" class="nav-item ${isActive('departments')}" data-page="departments">
            <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            Departments
            <span class="nav-badge" id="badge-departments">—</span>
          </a>
        </div>
      </nav>
      <div class="sidebar-footer">
        <div class="sidebar-user">
          <div class="sidebar-avatar">RR</div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name">Reem Radwan</div>
            <div class="sidebar-user-role">Senior Agent</div>
          </div>
        </div>
      </div>
    </aside>`;
  }

  function initBehavior() {
    // User dropdown
    const userBtn  = document.getElementById('userBtn');
    const dropdown = document.getElementById('dropdown');
    userBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = dropdown.classList.toggle('open');
      userBtn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', e => {
      if (!dropdown.contains(e.target) && e.target !== userBtn) {
        dropdown.classList.remove('open');
        userBtn.setAttribute('aria-expanded', false);
      }
    });

    // Logout (uses SweetAlert2 if available, else confirm)
    document.getElementById('logoutBtn').addEventListener('click', () => {
      dropdown.classList.remove('open');
      userBtn.setAttribute('aria-expanded', false);
      if (window.Swal) {
        Swal.fire({
          title: 'Sign Out?',
          text: 'Are you sure you want to logout ?',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, sign out',
          cancelButtonText: 'Cancel',
          reverseButtons: true,
          focusCancel: true,
        }).then(result => {
          if (result.isConfirmed) {
            Swal.fire({ title: 'Signed Out', text: 'You have been successfully signed out.', icon: 'success', timer: 1800, showConfirmButton: false });
          }
        });
      } else if (confirm('Sign out?')) {
        alert('Signed out successfully.');
      }
    });

    // Campaigns collapsible group
    const campaignsGroup  = document.getElementById('navGroupCampaigns');
    if (campaignsGroup) {
      const chevronBtn = document.getElementById('campaignsChevronBtn');
      chevronBtn.addEventListener('click', () => campaignsGroup.classList.toggle('open'));
    }

    // Leads collapsible group
    const leadsGroup = document.getElementById('navGroupLeads');
    if (leadsGroup) {
      const leadsChevronBtn = document.getElementById('leadsChevronBtn');
      leadsChevronBtn.addEventListener('click', () => leadsGroup.classList.toggle('open'));
    }

    // ── Notification system ──
    const notifBtn      = document.getElementById('notifBtn');
    const notifPanel    = document.getElementById('notifPanel');
    const notifBackdrop = document.getElementById('notifBackdrop');
    const notifBadge    = document.getElementById('notifBadge');
    const notifBody     = document.getElementById('notifBody');
    const notifPanelSub = document.getElementById('notifPanelSub');

    const NOTIF_DISMISSED_KEY = 'prometheus_notif_dismissed';

    function getDismissed() {
      try { return new Set(JSON.parse(localStorage.getItem(NOTIF_DISMISSED_KEY) || '[]')); }
      catch(e) { return new Set(); }
    }
    function saveDismissed(set) {
      localStorage.setItem(NOTIF_DISMISSED_KEY, JSON.stringify([...set]));
    }

    function fmtNotifDate(d, t) {
      if (!d) return '—';
      try {
        const dt = new Date(d + 'T00:00:00');
        const label = dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        if (!t) return label;
        const [h, m] = t.split(':').map(Number);
        const ampm = h >= 12 ? 'PM' : 'AM', h12 = h % 12 || 12;
        return label + ' at ' + h12 + ':' + (m < 10 ? '0' + m : m) + ' ' + ampm;
      } catch(e) { return d; }
    }

    function daysDiff(dateStr) {
      if (!dateStr) return null;
      const today = new Date(); today.setHours(0,0,0,0);
      const d = new Date(dateStr + 'T00:00:00'); d.setHours(0,0,0,0);
      return Math.round((d - today) / 86400000);
    }

    // Seed data — mirrors the actual page seeds exactly
    const NOTIF_MEETINGS_SEED = [
      { id:'m-001', leadId:'sl-003', leadName:'Hassan El-Badrawy',  salesRep:'Tarek El-Sayed', meetingDate:'2026-06-10', meetingTime:'11:00', location:'Hyde Park Sales Office', status:'Scheduled' },
      { id:'m-002', leadId:'sl-005', leadName:'Karim Abdel-Aziz',   salesRep:'Sherif Naguib',  meetingDate:'2026-06-12', meetingTime:'14:00', location:'Zoom Meeting',           status:'Scheduled' },
    ];
    const NOTIF_FOLLOWUPS_SEED = [
      { id:'fu-001', leadId:'sl-001', leadName:'Ahmed Ramzy El-Guindy', salesRep:'Omar Khalil',    followUpDate:'2026-06-10', followUpTime:'10:00', status:'Pending' },
      { id:'fu-002', leadId:'sl-002', leadName:'Mariam Fouad',           salesRep:'Mona Youssef',   followUpDate:'2026-06-12', followUpTime:'14:00', status:'Pending' },
      { id:'fu-003', leadId:'sl-003', leadName:'Hassan El-Badrawy',      salesRep:'Tarek El-Sayed', followUpDate:'2026-06-12', followUpTime:'10:00', status:'Pending' },
    ];

    // Proactively seed localStorage so notifications work on every page from first load
    (function seedIfEmpty() {
      try {
        const rawM = localStorage.getItem('prometheus_meetings');
        if (!rawM) {
          localStorage.setItem('prometheus_meetings', JSON.stringify(NOTIF_MEETINGS_SEED));
        } else {
          // Reset stale 2025 data (same logic as the meetings page)
          const parsed = JSON.parse(rawM);
          if (parsed.length > 0 && (parsed[0].meetingDate || '').startsWith('2025')) {
            localStorage.setItem('prometheus_meetings', JSON.stringify(NOTIF_MEETINGS_SEED));
          }
        }
      } catch(e) {}

      try {
        const rawF = localStorage.getItem('prometheus_followups');
        if (!rawF) {
          localStorage.setItem('prometheus_followups', JSON.stringify(NOTIF_FOLLOWUPS_SEED));
        }
      } catch(e) {}
    })();

    function buildNotifications() {
      const dismissed = getDismissed();
      const items = [];

      // ── Meetings: Scheduled ──
      try {
        const raw = localStorage.getItem('prometheus_meetings');
        const meetings = raw ? JSON.parse(raw) : NOTIF_MEETINGS_SEED;
        meetings.forEach(m => {
          if (m.status !== 'Scheduled') return;
          const nid = 'meeting-' + m.id;
          if (dismissed.has(nid)) return;
          const diff = daysDiff(m.meetingDate);
          if (diff === null) return;
          items.push({ nid, type: 'meeting', diff,
            title: m.leadName,
            dateLabel: fmtNotifDate(m.meetingDate, m.meetingTime),
            rep: m.salesRep || '',
            location: m.location || '',
            tag: diff < 0 ? 'overdue' : diff === 0 ? 'today' : 'upcoming',
            tagLabel: diff < 0 ? 'Overdue' : diff === 0 ? 'Today' : 'In ' + diff + ' day' + (diff > 1 ? 's' : ''),
          });
        });
      } catch(e) {}

      // ── Follow-ups: Pending ──
      try {
        const raw = localStorage.getItem('prometheus_followups');
        const followups = raw ? JSON.parse(raw) : NOTIF_FOLLOWUPS_SEED;
        followups.forEach(f => {
          if (f.status === 'Done') return;
          const nid = 'followup-' + f.id;
          if (dismissed.has(nid)) return;
          const diff = daysDiff(f.followUpDate);
          if (diff === null) return;
          items.push({ nid, type: 'followup', diff,
            title: f.leadName,
            dateLabel: fmtNotifDate(f.followUpDate, f.followUpTime),
            rep: f.salesRep || '',
            location: '',
            tag: diff < 0 ? 'overdue' : diff === 0 ? 'today' : 'followup',
            tagLabel: diff < 0 ? 'Overdue' : diff === 0 ? 'Today' : 'In ' + diff + ' day' + (diff > 1 ? 's' : ''),
          });
        });
      } catch(e) {}

      items.sort((a, b) => (a.diff ?? 999) - (b.diff ?? 999));
      return items;
    }

    function renderNotifPanel() {
      const items = buildNotifications();
      // Update badge
      if (items.length > 0) {
        notifBadge.textContent = items.length > 99 ? '99+' : items.length;
        notifBadge.classList.remove('hidden');
      } else {
        notifBadge.classList.add('hidden');
      }
      notifPanelSub.textContent = items.length
        ? items.length + ' pending notification' + (items.length > 1 ? 's' : '')
        : 'All caught up';

      if (!items.length) {
        notifBody.innerHTML = `
          <div class="notif-empty">
            <div class="notif-empty-icon">
              <svg viewBox="0 0 24 24"><path d="M5.5 10.5C5.5 7.19 8.19 4.5 11.5 4.5H12.5C15.81 4.5 18.5 7.19 18.5 10.5V16L20 17.5H4L5.5 16V10.5Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 19.5C10 20.6 10.9 21.5 12 21.5C13.1 21.5 14 20.6 14 19.5H10Z"/></svg>
            </div>
            <h4>All caught up!</h4>
            <p>No upcoming meetings or pending<br>follow-ups right now.</p>
          </div>`;
        return;
      }

      const meetings  = items.filter(x => x.type === 'meeting');
      const followups = items.filter(x => x.type === 'followup');
      let html = '';

      const renderGroup = (label, group) => {
        if (!group.length) return;
        html += `<div class="notif-group-label">${label}</div>`;
        group.forEach(item => {
          // Icon wrap class
          let iconClass = 'meeting';
          if (item.tag === 'overdue')         iconClass = 'overdue';
          else if (item.tag === 'today' && item.type === 'meeting') iconClass = 'today-mtg';
          else if (item.type === 'followup')  iconClass = 'followup';

          const meetingIconSvg = `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="14" x2="16" y2="14"/></svg>`;
          const followupIconSvg = `<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`;
          const overdueIconSvg  = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

          const iconSvg = item.tag === 'overdue' ? overdueIconSvg
                        : item.type === 'meeting' ? meetingIconSvg
                        : followupIconSvg;

          // Pill
          const pillLabels = { today:'Today', upcoming: item.tagLabel, overdue:'Overdue', followup: item.tagLabel };
          const pillIcons  = {
            today:   `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
            upcoming:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
            overdue: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
            followup:`<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/></svg>`,
          };

          const typeLabel = item.type === 'meeting' ? 'Scheduled Meeting' : 'Follow-Up Pending';

          html += `
            <div class="notif-item" data-nid="${item.nid}">
              <div class="notif-icon-wrap ${iconClass}">${iconSvg}</div>
              <div class="notif-content">
                <div class="notif-title">${item.title}</div>
                <div class="notif-type-row">
                  <span class="notif-type-label">${typeLabel}</span>
                </div>
                <div class="notif-date-row">
                  <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  ${item.dateLabel}
                </div>
                ${item.rep ? `<div class="notif-rep-row"><svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>${item.rep}</div>` : ''}
                ${item.location ? `<div class="notif-rep-row"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${item.location}</div>` : ''}
                <span class="notif-pill ${item.tag}">${pillIcons[item.tag] || ''}${pillLabels[item.tag] || item.tagLabel}</span>
              </div>
              <button class="notif-del" data-nid="${item.nid}" title="Dismiss">
                <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>`;
        });
      };

      renderGroup('Meetings', meetings);
      renderGroup('Follow-Ups', followups);
      notifBody.innerHTML = html;

      notifBody.querySelectorAll('.notif-del').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          const nid = btn.dataset.nid;
          const dismissed = getDismissed();
          dismissed.add(nid);
          saveDismissed(dismissed);
          renderNotifPanel();
        });
      });
    }

    function openNotifPanel() {
      renderNotifPanel();
      notifPanel.classList.add('open');
      notifBackdrop.classList.add('open');
      notifBtn.setAttribute('aria-expanded', 'true');
    }
    function closeNotifPanel() {
      notifPanel.classList.remove('open');
      notifBackdrop.classList.remove('open');
      notifBtn.setAttribute('aria-expanded', 'false');
    }

    notifBtn.addEventListener('click', e => {
      e.stopPropagation();
      notifPanel.classList.contains('open') ? closeNotifPanel() : openNotifPanel();
    });
    notifBackdrop.addEventListener('click', closeNotifPanel);
    document.getElementById('notifClose').addEventListener('click', closeNotifPanel);
    document.getElementById('notifClearAll').addEventListener('click', () => {
      const items = buildNotifications();
      const dismissed = getDismissed();
      items.forEach(i => dismissed.add(i.nid));
      saveDismissed(dismissed);
      renderNotifPanel();
    });

    // Initial badge render
    renderNotifPanel();
    // Refresh badge when localStorage changes (e.g. from other pages)
    window.addEventListener('storage', e => {
      if (['prometheus_meetings','prometheus_followups'].includes(e.key)) renderNotifPanel();
    });


    const menuBtn  = document.getElementById('menuBtn');
    const sidebar  = document.getElementById('sidebar');
    const overlay  = document.getElementById('sidebarOverlay');
    const closeBtn = document.getElementById('sidebarClose');
    const openSidebar  = () => { sidebar.classList.add('open');    overlay.classList.add('show'); };
    const closeSidebar = () => { sidebar.classList.remove('open'); overlay.classList.remove('show'); };
    menuBtn.addEventListener('click', () => sidebar.classList.contains('open') ? closeSidebar() : openSidebar());
    closeBtn.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);

    // ── Reset button ──
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (window.Swal) {
          Swal.fire({
            title: 'Reset All Data?',
            html: 'This will clear <strong>all stored data</strong> and reload the page.<br><span style="font-size:.85rem;color:#7a7570">All leads, calls, meetings, and follow-ups will be reset to defaults.</span>',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, reset',
            confirmButtonColor: '#c0392b',
            cancelButtonText: 'Cancel',
            reverseButtons: true,
            focusCancel: true,
          }).then(result => {
            if (result.isConfirmed) {
              localStorage.clear();
              location.reload();
            }
          });
        } else {
          if (confirm('Reset all data and reload? This cannot be undone.')) {
            localStorage.clear();
            location.reload();
          }
        }
      });
    }
  }

  // Default counts mirror the seed data in departments.html
  const _DEFAULT_DEPT_COUNT  = 3;

  function syncSidebarCounts() {
    try {
      const depsRaw = localStorage.getItem('prometheus_departments');
      const deps    = depsRaw ? JSON.parse(depsRaw) : null;
      const depsCount = Array.isArray(deps) ? deps.length : _DEFAULT_DEPT_COUNT;
      const dBadge = document.getElementById('badge-departments');
      if (dBadge) dBadge.textContent = depsCount;
    } catch(e) {}
  }

  function init({ activePage = '' } = {}) {
    // Inject Google Fonts if not already present
    if (!document.querySelector('link[href*="fonts.googleapis.com"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Jost:wght@300;400;500;600&display=swap';
      document.head.prepend(link);
      const pre = document.createElement('link');
      pre.rel = 'preconnect';
      pre.href = 'https://fonts.googleapis.com';
      document.head.prepend(pre);
    }

    // Inject shared CSS
    const style = document.createElement('style');
    style.textContent = SHARED_CSS;
    document.head.appendChild(style);

    // Inject HTML at the top of body
    const wrapper = document.createElement('div');
    wrapper.innerHTML = getHeaderHTML() + getSidebarHTML(activePage);
    document.body.prepend(...wrapper.childNodes);

    // Wire up interactions after DOM is ready
    initBehavior();
    // Populate sidebar badges from localStorage
    syncSidebarCounts();
  }

  return { init, syncSidebarCounts };
})();