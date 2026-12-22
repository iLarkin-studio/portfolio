import type { NextConfig } from "next";
import { getPublicOrigin } from "./app/site-origin";

const config: NextConfig = {
  async headers() {
    return getPublicOrigin() ? [] : [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
};

export default config;
