/* SoftChow — app shell + router. Mounts inside the iOS frame, hides the
   red loading page once React is up. */
function App() {
  const [entered, setEntered] = React.useState(false);
  const [tab, setTab] = React.useState("home");
  const [restaurant, setRestaurant] = React.useState(null); // restaurant id (overlay)
  const [list, setList] = React.useState(null);             // list object (overlay)
  const [sheet, setSheet] = React.useState(null);           // { kind, id }
  const [toast, setToast] = React.useState(null);

  const [liked] = React.useState(() => new Set());
  const [wishlist] = React.useState(() => new Set());
  const [chowlist] = React.useState(() => new Set());
  const [, force] = React.useReducer((x) => x + 1, 0);

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(null), 1800); };

  const openRestaurant = (id) => { setList(null); setRestaurant(id); };

  const handleAction = (key, id) => {
    const r = window.SC_DATA.restaurants[id];
    if (key === "share") { flash("Shared " + r.name); return; }
    if (key === "like") { liked.has(id) ? liked.delete(id) : liked.add(id); force(); flash(liked.has(id) ? "Liked " + r.name : "Removed like"); return; }
    setSheet({ kind: key, id });
  };

  const pickList = (title) => {
    const { kind, id } = sheet;
    (kind === "wishlist" ? wishlist : chowlist).add(id);
    force(); setSheet(null);
    flash("Saved to " + title);
  };

  const addDish = (id) => flash("New dish entry — add name + photo");

  const state = { liked, wishlist, chowlist };

  let body;
  if (!entered) {
    body = <window.Splash onEnter={() => setEntered(true)} />;
  } else if (restaurant) {
    body = <window.Restaurant id={restaurant} state={state}
      onBack={() => setRestaurant(null)} onHome={() => { setRestaurant(null); setTab("home"); }}
      onAction={handleAction} onAddDish={addDish} />;
  } else if (list) {
    body = <window.ListView list={list} onBack={() => setList(null)}
      onHome={() => { setList(null); setTab("home"); }} onOpen={openRestaurant} />;
  } else if (tab === "home") {
    body = <window.Home onOpen={openRestaurant} />;
  } else if (tab === "search") {
    body = <window.Search onOpen={openRestaurant} onOpenList={setList} />;
  } else if (tab === "blackbook") {
    body = <window.Blackbook likedCount={liked.size} onOpenList={setList} onCreate={() => flash("Create a new list")} />;
  } else {
    body = <window.Profile />;
  }

  const showNav = entered && !restaurant && !list;

  return (
    <div className="sc-root">
      {body}
      {toast && <div className="sc-toast">{toast}</div>}
      {sheet && <window.SaveSheet kind={sheet.kind} onPick={pickList} onClose={() => setSheet(null)} />}
      {showNav && <window.Nav tab={tab} onTab={(t) => { setRestaurant(null); setList(null); setTab(t); }} />}
    </div>
  );
}

function Root() {
  React.useEffect(() => {
    const el = document.getElementById("sc-loading");
    if (el) { el.classList.add("hide"); setTimeout(() => el.remove(), 700); }
  }, []);
  return (
    <React.Fragment>
      <div className="sc-device-scale">
        <window.IOSDevice><App /></window.IOSDevice>
      </div>
      <div className="sc-caption">Softchow — the curator's guide · identity set in the <span className="rods">108</span> counting-rod face</div>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.body.appendChild(document.createElement("div"))).render(<Root />);
