/**
 * Order for lists of members: anyone with a photo comes first, and Pro members
 * lead within both the photo and the no-photo group.
 */
export function memberRank(p: { plan?: string | null; avatar_url?: string | null }): number {
  return (p.avatar_url ? 2 : 0) + (p.plan === "pro" ? 1 : 0);
}
