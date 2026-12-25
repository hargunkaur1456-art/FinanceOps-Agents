// View-only demo: the public showcase on Vercel. On Vercel it is on unless PULSE_DEMO=0; locally it is off unless
// PULSE_DEMO=1. In demo mode the app opens a bundled copy of the Maple Comfort test business (demo/maple-demo.db:
// fictional customers and numbers only), every visitor is signed in as its owner, and src/proxy.ts refuses every
// request that would change something.
export const isDemo = (): boolean => (process.env.PULSE_DEMO ? process.env.PULSE_DEMO === "1" : Boolean(process.env.VERCEL));

export const DEMO_MESSAGE = "This is a view-only demo: changes are turned off.";
