/**
 * Where to go after signing up or logging in, from "?next=". Only the dashboard
 * and job pages, so a link can't send people to another site.
 */
export function nextPath(param: string | null): string | null {
  return param && /^\/(dashboard(\/[a-z-]+)*|jobs\/view\/[a-z0-9-]+)$/.test(param) ? param : null;
}
