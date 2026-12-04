"use client";

import { withHomarrBasePath } from "@homarr/common/base-path";
import { useEffect } from "react";

export const ServiceWorkerRegistration = () => {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register(withHomarrBasePath("/sw.js"), { scope: withHomarrBasePath("/"), updateViaCache: "none" }).catch((error) => {
      console.error("Service worker registration failed", error);
    });
  }, []);

  return null;
};
