/* SoftChow — screens. Editorial cream/ink/red; identity numerals set in the
   real Alan Yau counting-rod face. Rendered inside the iOS frame. */
const D = window.SC_DATA;
const tone = (k) => D.tones[k] || D.tones.ink;
const Rod = ({ children, style }) => <span className="rods" style={style}>{children}</span>;

/* ── In-app splash — red field, rod mark, tap to enter ── */
function Splash({ onEnter }) {
  React.useEffect(() => { const t = setTimeout(onEnter, 6000); return () => clearTimeout(t); }, []);
  return (
    <div className="sc-splash" onClick={onEnter}>
      <div className="sc-splash-rods"><Rod>108</Rod></div>
      <div className="sc-splash-wm">Softchow</div>
      <div className="sc-splash-tag">the curator's guide to eating well</div>
      <div className="sc-splash-hint">Tap to enter</div>
    </div>
  );
}

/* ── Top bar ── */
function Bar({ onHome, title }) {
  return (
    <header className="sc-bar">
      <button className="sc-bar-wm" onClick={onHome}>Softchow</button>
      {title && <span className="sc-bar-title">{title}</span>}
      <span className="sc-bar-rods"><Rod>8</Rod></span>
    </header>
  );
}

/* ── Home: Following feed + Discover ── */
function Home({ onOpen }) {
  const [tab, setTab] = React.useState("following");
  return (
    <div className="sc-screen fwd">
      <Bar />
      <div className="sc-head" style={{ paddingBottom: 14 }}>
        <div className="sc-kick"><span>Home</span></div>
        <h1>Today</h1>
      </div>
      <div className="sc-tabs">
        <button className={tab === "following" ? "on" : ""} onClick={() => setTab("following")}>Following</button>
        <button className={tab === "discover" ? "on" : ""} onClick={() => setTab("discover")}>Discover</button>
      </div>
      <div className="sc-scroll">
        {tab === "following" ? (
          <div className="sc-feed">
            {D.activity.map((a, i) => {
              const c = D.curators[a.curator]; const r = D.restaurants[a.target];
              return (
                <button className="sc-feed-row" key={i} onClick={() => onOpen(r.id)}>
                  <span className="sc-feed-th"><span style={{ background: tone(r.tone) }} /></span>
                  <span className="sc-feed-body">
                    <span className="sc-feed-act">{a.act} · {a.list}</span>
                    <span className="sc-feed-line"><b>{c.name}</b> {a.act} <b>{r.name}</b></span>
                    <span className="sc-feed-meta">{c.role} · {a.when} ago</span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="sc-tiles">
            {D.discover.map((id) => {
              const r = D.restaurants[id];
              return (
                <button className="sc-tile" key={id} style={{ background: tone(r.tone) }} onClick={() => onOpen(id)}>
                  <span className="sc-tile-tag">{r.cuisine}</span>
                  <span className="sc-tile-ov">
                    <span className="sc-tile-title">{r.name}</span>
                    <span className="sc-tile-sub">similar to your lists</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Search across 4 dimensions with layered drill-down ── */
function Search({ onOpen, onOpenList }) {
  const [q, setQ] = React.useState("");
  const [dim, setDim] = React.useState("Restaurant");
  const ql = q.trim().toLowerCase();

  let rows = [];
  if (dim === "Cuisine") {
    const seen = {};
    Object.values(D.restaurants).forEach((r) => { seen[r.cuisine] = (seen[r.cuisine] || 0) + 1; });
    rows = Object.keys(seen).filter((c) => c.toLowerCase().includes(ql)).map((c) => ({
      key: c, title: c, sub: seen[c] + " places", th: tone(Object.values(D.restaurants).find((r) => r.cuisine === c).tone),
      onClick: () => setDim("Restaurant"),
    }));
  } else if (dim === "Taste maker") {
    rows = Object.values(D.curators).filter((c) => (c.name + c.handle).toLowerCase().includes(ql)).map((c) => ({
      key: c.id, title: c.name, sub: "@" + c.handle + " · " + c.role, th: tone("ink"),
    }));
  } else if (dim === "Restaurant") {
    rows = Object.values(D.restaurants).filter((r) => (r.name + r.cuisine).toLowerCase().includes(ql)).map((r) => ({
      key: r.id, title: r.name, subEl: <span>{r.cuisine} · <Rod>{r.rating}</Rod></span>, th: tone(r.tone),
      onClick: () => onOpen(r.id),
    }));
  } else {
    Object.keys(D.dishes).forEach((rid) => {
      D.dishes[rid].forEach((dish) => {
        if ((dish.name + D.restaurants[rid].name).toLowerCase().includes(ql))
          rows.push({ key: rid + dish.name, title: dish.name, sub: "at " + D.restaurants[rid].name, th: tone(dish.tone), onClick: () => onOpen(rid) });
      });
    });
  }

  return (
    <div className="sc-screen fwd">
      <Bar />
      <div className="sc-head" style={{ paddingBottom: 14 }}>
        <div className="sc-kick"><span>Search</span></div>
        <h1>Find</h1>
      </div>
      <div className="sc-tools">
        <div className="sc-search">
          <span className="sc-search-ic" aria-hidden="true">⌕</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search cuisine, taste maker, restaurant or dish…" />
          {q && <button className="sc-search-x" onClick={() => setQ("")}>×</button>}
        </div>
      </div>
      <div className="sc-dims">
        {D.searchDims.map((d) => (
          <button key={d} className={"sc-dim" + (dim === d ? " on" : "")} onClick={() => setDim(d)}>{d}</button>
        ))}
      </div>
      <div className="sc-layer-note">Level {["Cuisine","Restaurant","Dish"].indexOf(dim) + 1 || "·"} — {dim}</div>
      <div className="sc-scroll">
        <div className="sc-rows">
          {rows.map((row) => (
            <button className="sc-row" key={row.key} onClick={row.onClick || (() => {})}>
              <span className="sc-row-th"><span style={{ display: "block", width: "100%", height: "100%", background: row.th }} /></span>
              <span className="sc-row-body">
                <span className="sc-row-title">{row.title}</span>
                <span className="sc-row-sub">{row.subEl || row.sub}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Blackbook — the library of lists ── */
function Blackbook({ onOpenList, likedCount, onCreate }) {
  const [tab, setTab] = React.useState("Chowlist");
  const filtered = D.lists.filter((l) => {
    if (tab === "Chowlist") return l.type === "chowlist";
    if (tab === "Cuisines") return true;
    return true; // Curators
  });
  return (
    <div className="sc-screen fwd">
      <Bar />
      <div className="sc-head" style={{ paddingBottom: 14 }}>
        <div className="sc-kick"><span>Library</span></div>
        <h1>Blackbook</h1>
      </div>
      <div className="sc-tabs">
        {["Chowlist", "Curators", "Cuisines"].map((t) => (
          <button key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <div className="sc-scroll">
        <button className="sc-create" onClick={onCreate}>
          <span className="sc-create-plus">+</span>
          <span className="sc-create-label">Create <b>Chowlist</b></span>
        </button>
        <div className="sc-rows">
          <button className="sc-row" onClick={() => {}}>
            <span className="sc-row-th sc-liked-th">♥</span>
            <span className="sc-row-body">
              <span className="sc-row-title">Liked</span>
              <span className="sc-row-sub"><Rod>{String(likedCount).padStart(2, "0")}</Rod> places</span>
            </span>
          </button>
          {(tab === "Curators" ? Object.values(D.curators) : filtered).map((item) =>
            tab === "Curators" ? (
              <button className="sc-row" key={item.id}>
                <span className="sc-row-th"><span style={{ display: "block", width: "100%", height: "100%", background: tone("ink") }} /></span>
                <span className="sc-row-body">
                  <span className="sc-row-title">{item.name}</span>
                  <span className="sc-row-sub">@{item.handle} · {item.role}</span>
                </span>
              </button>
            ) : (
              <button className="sc-row" key={item.id} onClick={() => onOpenList(item)}>
                <span className="sc-row-th"><span style={{ display: "block", width: "100%", height: "100%", background: tone(item.tone) }} /></span>
                <span className="sc-row-body">
                  <span className="sc-row-title">{item.title}</span>
                  <span className="sc-row-sub">by {item.curator} · {item.privacy}</span>
                </span>
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Restaurant profile — hero, meta, 4 actions, dishes ── */
function Restaurant({ id, onBack, onHome, state, onAction, onAddDish }) {
  const r = D.restaurants[id];
  const dishes = D.dishes[id] || [];
  const acts = [
    { key: "share",    ic: "↗", lb: "Share" },
    { key: "like",     ic: state.liked.has(id) ? "♥" : "♡", lb: "Like" },
    { key: "wishlist", ic: "＋", lb: "Wishlist" },
    { key: "chowlist", ic: "✓", lb: "Chowlist" },
  ];
  return (
    <div className="sc-screen fwd">
      <Bar onHome={onHome} title="Restaurant" />
      <div className="sc-scroll">
        <div className="sc-hero" style={{ background: tone(r.tone) }}>
          <span className="sc-hero-tag">{r.cuisine}</span>
        </div>
        <div className="sc-prof-body">
          <div className="sc-kick" style={{ marginBottom: 6 }}><button onClick={onBack} style={{ background: "none", border: 0, color: "var(--red)", font: "inherit", cursor: "pointer", letterSpacing: ".2em", textTransform: "uppercase" }}>← Back</button></div>
          <h1 className="sc-prof-title">{r.name}</h1>
          <div className="sc-prof-meta">{r.address}<br/>{r.hours}</div>
          <div className="sc-prof-rating"><Rod>{r.rating}</Rod> <span>curator rating</span></div>
        </div>
        <div className="sc-actions">
          {acts.map((a) => (
            <button key={a.key}
              className={"sc-action" + ((a.key === "like" && state.liked.has(id)) || (a.key === "wishlist" && state.wishlist.has(id)) || (a.key === "chowlist" && state.chowlist.has(id)) ? " on" : "")}
              onClick={() => onAction(a.key, id)}>
              <span className="ic">{a.key === "wishlist" ? "＋" : a.ic}</span>
              <span className="lb">{a.lb}</span>
            </button>
          ))}
        </div>
        <div className="sc-sec-h">Dishes</div>
        <div className="sc-dishes">
          {dishes.map((dish, i) => (
            <div className="sc-dish" key={i} style={{ background: tone(dish.tone) }}>
              <div className="sc-dish-ov"><span>{dish.name}</span></div>
            </div>
          ))}
          <button className="sc-dish sc-dish-add" onClick={() => onAddDish(id)}>
            <span className="p">＋</span><span className="t">Add dish</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── List detail ── */
function ListView({ list, onBack, onHome, onOpen }) {
  return (
    <div className="sc-screen fwd">
      <Bar onHome={onHome} title={list.type} />
      <div className="sc-head" style={{ paddingBottom: 8 }}>
        <div className="sc-kick"><button onClick={onBack} style={{ background: "none", border: 0, color: "var(--red)", font: "inherit", cursor: "pointer", letterSpacing: ".2em", textTransform: "uppercase" }}>← Blackbook</button></div>
        <h1>{list.title}</h1>
      </div>
      <div className="sc-prof-meta" style={{ padding: "0 20px 10px" }}>by {list.curator} · {list.privacy} · {list.type}</div>
      <div className="sc-scroll">
        <div className="sc-rows">
          {list.items.map((id) => {
            const r = D.restaurants[id];
            return (
              <button className="sc-row" key={id} onClick={() => onOpen(id)}>
                <span className="sc-row-th"><span style={{ display: "block", width: "100%", height: "100%", background: tone(r.tone) }} /></span>
                <span className="sc-row-body">
                  <span className="sc-row-title">{r.name}</span>
                  <span className="sc-row-sub">{r.cuisine} · <Rod>{r.rating}</Rod></span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Profile ── */
function Profile() {
  const m = D.me;
  const mine = D.lists.filter((l) => l.curator === m.username);
  return (
    <div className="sc-screen fwd">
      <Bar />
      <div className="sc-me">
        <div className="sc-me-av" />
        <div className="sc-me-name">{m.name}</div>
        <div className="sc-me-user">@{m.username}</div>
        <div className="sc-me-stats">
          <div className="sc-me-stat"><span className="n"><Rod>{m.lists}</Rod></span><span className="l">Lists</span></div>
          <div className="sc-me-stat"><span className="n"><Rod>{m.followers}</Rod></span><span className="l">Followers</span></div>
          <div className="sc-me-stat"><span className="n"><Rod>{m.following}</Rod></span><span className="l">Following</span></div>
        </div>
      </div>
      <div className="sc-sec-h">My lists</div>
      <div className="sc-scroll">
        <div className="sc-rows">
          {mine.map((l) => (
            <div className="sc-row" key={l.id}>
              <span className="sc-row-th"><span style={{ display: "block", width: "100%", height: "100%", background: tone(l.tone) }} /></span>
              <span className="sc-row-body">
                <span className="sc-row-title">{l.title}</span>
                <span className="sc-row-sub">{l.type} · {l.privacy}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Save sheet (choose list / create) ── */
function SaveSheet({ kind, onPick, onClose }) {
  const lists = D.lists.filter((l) => l.type === kind && l.curator === D.me.username);
  return (
    <div className="sc-sheet-scrim" onClick={onClose}>
      <div className="sc-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sc-sheet-h">Save to {kind}</div>
        <div className="sc-sheet-sub">Pick a list, or create a new one.</div>
        {lists.map((l) => (
          <button className="sc-sheet-opt" key={l.id} onClick={() => onPick(l.title)}>
            <span>{l.title}</span><span className="privacy">{l.privacy}</span>
          </button>
        ))}
        <button className="sc-sheet-opt" onClick={() => onPick("New list")}>
          <span style={{ color: "var(--red)" }}>＋ Create new list</span>
        </button>
        <button className="sc-sheet-cancel" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

/* ── Bottom nav ── */
function Nav({ tab, onTab }) {
  const items = [
    { key: "home", ic: "⌂", lb: "Home" },
    { key: "search", ic: "⌕", lb: "Search" },
    { key: "blackbook", ic: "❏", lb: "Blackbook" },
    { key: "profile", ic: "◐", lb: "You" },
  ];
  return (
    <nav className="sc-nav">
      {items.map((it) => (
        <button key={it.key} className={tab === it.key ? "on" : ""} onClick={() => onTab(it.key)}>
          <span className="ic">{it.ic}</span><span className="lb">{it.lb}</span>
        </button>
      ))}
    </nav>
  );
}

Object.assign(window, { Splash, Bar, Home, Search, Blackbook, Restaurant, ListView, Profile, SaveSheet, Nav });
