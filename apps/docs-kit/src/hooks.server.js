export function handle({ event, resolve }) {
  const lang = event.url.pathname === "/id" || event.url.pathname.startsWith("/id/") ? "id" : "en";
  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('<html lang="en"', `<html lang="${lang}"`),
  });
}
