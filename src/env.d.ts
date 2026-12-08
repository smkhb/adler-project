// Vite imports a file's text with the ?raw suffix; the Astro build bundles it.
declare module "*.crt?raw" {
  const content: string;
  export default content;
}
