import type { MetadataRoute } from "next";

import { withHomarrBasePath } from "@homarr/common/base-path";
import { getRscServerSettingsAsync } from "@homarr/api/server-settings-server";

import { getBrandingAppearance } from "~/theme/branding";

export const dynamic = "force-dynamic";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const serverSettings = await getRscServerSettingsAsync();
  const branding = serverSettings.branding;
  const appIcon = branding.logoImageUrl ?? branding.faviconImageUrl;
  const icons: NonNullable<MetadataRoute.Manifest["icons"]> = [
    {
      src: withHomarrBasePath("/images/pwa/192.maskable.png"),
      sizes: "192x192",
      type: "image/png",
      purpose: "maskable",
    },
    {
      src: withHomarrBasePath("/images/pwa/512.maskable.png"),
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ];

  if (appIcon) {
    icons.unshift({
      src: withHomarrBasePath(appIcon),
      sizes: "any",
      purpose: "any",
    });
  } else {
    icons.unshift(
      {
        src: withHomarrBasePath("/images/pwa/192.maskable.png"),
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: withHomarrBasePath("/images/pwa/512.maskable.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    );
  }

  return {
    name: branding.appName,
    short_name: branding.appName,
    description: "Your dashboard for managing your server.",
    start_url: withHomarrBasePath("/"),
    scope: withHomarrBasePath("/"),
    display: "standalone",
    background_color: "#fff",
    theme_color: getBrandingAppearance(branding).primaryColor,
    icons,
  };
}
