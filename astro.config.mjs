import amplify from "@aws-amplifygen3/adapter-astro";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "server",
  adapter: amplify(),
  devToolbar: { enabled: false },
});
