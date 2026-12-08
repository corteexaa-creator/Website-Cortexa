import { useEffect, useState } from "react";

// Tiny hash router so the site works on any static host with no server config.
//   #/work/<slug>  -> project tour page
//   anything else  -> home (in-page anchors like #services keep working)
function parse() {
  const m = window.location.hash.match(/^#\/work\/([\w-]+)/);
  return m ? { page: "project", slug: m[1] } : { page: "home", slug: null };
}

export default function useHashRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onChange = () => setRoute(parse());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export const projectHref = (slug) => `#/work/${slug}`;
