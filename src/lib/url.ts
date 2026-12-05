// Prefixes a site path with the base path, so links work both at
// victorybattlealive.com/ and at mvictorybattle.github.io/victorybattlealive/.
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;
