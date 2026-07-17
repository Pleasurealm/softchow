/* Compact iOS device frame — bezel, dynamic island, status bar, home
   indicator. Adapted from the Alan Yau 108 kit's ios-frame. No assets. */

function IOSStatusBar() {
  const c = "#141210";
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 30px 8px", position: "relative", zIndex: 20, width: "100%" }}>
      <span style={{ fontFamily: '-apple-system, "SF Pro", system-ui', fontWeight: 600, fontSize: 15, color: c }}>9:41</span>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <svg width="18" height="11" viewBox="0 0 19 12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="0.7" fill={c}/>
          <rect x="4.8" y="5" width="3.2" height="7" rx="0.7" fill={c}/>
          <rect x="9.6" y="2.5" width="3.2" height="9.5" rx="0.7" fill={c}/>
          <rect x="14.4" y="0" width="3.2" height="12" rx="0.7" fill={c}/>
        </svg>
        <svg width="25" height="12" viewBox="0 0 27 13">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke={c} strokeOpacity="0.35" fill="none"/>
          <rect x="2" y="2" width="18" height="9" rx="2" fill={c}/>
          <path d="M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z" fill={c} fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

function IOSDevice({ children, width = 390, height = 844 }) {
  return (
    <div style={{
      width, height, borderRadius: 46, overflow: "hidden", position: "relative",
      background: "#f4f0e7",
      boxShadow: "0 40px 80px rgba(0,0,0,0.22), 0 0 0 10px #141210, 0 0 0 12px #2a2622",
      fontFamily: "-apple-system, system-ui, sans-serif", WebkitFontSmoothing: "antialiased",
    }}>
      <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)",
        width: 120, height: 34, borderRadius: 22, background: "#000", zIndex: 50 }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 }}>
        <IOSStatusBar />
      </div>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", paddingTop: 44 }}>
        {children}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 60, height: 26,
        display: "flex", justifyContent: "center", alignItems: "flex-end", paddingBottom: 8, pointerEvents: "none" }}>
        <div style={{ width: 134, height: 5, borderRadius: 100, background: "rgba(20,18,16,0.28)" }} />
      </div>
    </div>
  );
}

Object.assign(window, { IOSDevice, IOSStatusBar });
