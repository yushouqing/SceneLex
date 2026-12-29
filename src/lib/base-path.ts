/**
 * Normalized deployment basePath (e.g. "" for root / custom domain,
 * or "/scenelex" for GitHub Pages project subpath deployments).
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');

/**
 * Prefixes a root-relative public asset URL with `BASE_PATH` when deployed
 * under a subpath such as `https://<user>.github.io/<repo>/`.
 */
export function withBasePath(assetPath: string): string {
  if (!assetPath.startsWith('/')) return assetPath;
  if (!BASE_PATH || assetPath === BASE_PATH || assetPath.startsWith(`${BASE_PATH}/`)) {
    return assetPath;
  }
  return `${BASE_PATH}${assetPath}`;
}
