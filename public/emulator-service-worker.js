// mac-toolbox-rs: for a build served from a subfolder (INFINITE_MAC_BASE). The
// service worker must be at the subfolder's top to control the pages in it, as the
// host cannot send Service-Worker-Allowed; this file is, and it loads the bundled
// worker from the assets folder (src/emulator/ui/ui.ts names it in the query).
const worker = new URL(self.location).searchParams.get("worker");
const url = worker && new URL(worker, self.location);
if (url && url.origin === self.location.origin) {
    importScripts(url.href);
}
