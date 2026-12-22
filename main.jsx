import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import "@fontsource/michroma/latin-400.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";
import "./styles.css";
import Landing from "./Landing.jsx";
import Cinema from "./Cinema.jsx";
import * as P from "./pages.jsx";
import { route } from "./util.js";

const NAV = [["overview", "Overview", P.Overview], ["workspace", "AI Workspace", P.Workspace], ["agents", "Autonomous Agents", P.Agents],
  ["threat", "ThreatScan", P.Threat], ["code", "CodeGuard", P.CodeGuard], ["sentinel", "Sentinel", P.Sentinel], ["shield", "Shield", P.Shield],
  ["reports", "Security Reports", P.Reports], ["history", "Workflow History", P.History], ["integrations", "Integrations", P.Integrations], ["settings", "Settings", P.Settings]];

function App() {
  const [r, setR] = useState(route(location.hash));
  useEffect(() => { const f = () => { setR(route(location.hash)); scrollTo(0, 0); }; addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  if (r === "cinema") return <Cinema />;
  const page = NAV.find(([k]) => k === r);
  if (!page) return <Landing />;
  const [, title, Page] = page;
  return <div className="shell">
    <aside className="side"><a className="logo" href="#/home">ULTRON</a>{NAV.map(([k, t]) => <a key={k} href={`#/${k}`} className={k === r ? "on" : ""}>{t}</a>)}</aside>
    <main key={r}><h1>{title}</h1><Page /></main>
  </div>;
}
createRoot(document.getElementById("root")).render(<App />);
