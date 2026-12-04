const configuredPath = process.env.NEXT_PUBLIC_HOMARR_BASE_PATH ?? "";

export const homarrBasePath = configuredPath === "/" ? "" : configuredPath.replace(/\/$/, "");

if (homarrBasePath && !/^\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+$/.test(homarrBasePath)) {
  throw new Error("NEXT_PUBLIC_HOMARR_BASE_PATH must be an absolute subpath such as /home");
}

/** Adds Homarr's mount path to a same-origin URL, retaining external and already-prefixed URLs. */
export const withHomarrBasePath = (path: string): string => {
  if (!homarrBasePath || !path.startsWith("/") || path.startsWith("//")) return path;
  const pathname = path.split(/[?#]/, 1)[0];
  if (pathname === homarrBasePath || pathname?.startsWith(homarrBasePath + "/")) return path;
  return homarrBasePath + path;
};
