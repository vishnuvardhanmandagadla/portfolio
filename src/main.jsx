import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

/* the browser's own scroll restoration happens AFTER first paint,
   which flashed the nav bar and made reveals snap in. We disable it
   and restore the position ourselves pre-paint (useScrollMemory).
   Case-study routes (#/...) survive; stale #section hashes are
   dropped so they can't fight the restore with an anchor jump. */
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
if (window.location.hash && !window.location.hash.startsWith("#/")) {
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
