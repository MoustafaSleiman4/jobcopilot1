/**
 * Provider-agnostic billing interface. Swap the active provider in
 * getBillingProvider() without touching any calling code — the checkout
 * routes, webhook handler, and UI only ever talk to this interface.
 *
 * Why this exists: payout/checkout provider support varies a lot by country
 * (see the plan doc's payments section — Lebanon in particular is not
 * supported by Lemon Squeezy or Stripe as an account-holder country, so the
 * merchant entity and processor may need to change before launch without
 * that becoming an app-wide rewrite).
 */

import type { Site, SiteId } from "@/lib/site/config";

export type PlanId = "monthly" | "yearly";

export interface CheckoutSession {
  url: string;
}

export interface BillingProvider {
  name: string;
  /**
   * Creates a hosted checkout session URL for the given plan and user.
   * `redirectUrl`, when given, is where the provider should send the buyer
   * back to after a successful payment — without it, the buyer is left on
   * the provider's own generic receipt page with no way back into the app.
   */
  createCheckoutSession(params: {
    planId: PlanId;
    userId: string;
    email: string;
    redirectUrl?: string;
    /** Where the purchase was made, carried through to the webhook. */
    site: Site;
  }): Promise<CheckoutSession>;
  /** Verifies and parses an inbound webhook payload into a normalized event. */
  parseWebhookEvent(params: {
    rawBody: string;
    signature: string | null;
  }): Promise<NormalizedBillingEvent | null>;
}

// site is missing on subscriptions bought before the USA site existed.
export type NormalizedBillingEvent =
  | { type: "subscription.created"; userId: string; plan: PlanId; periodEnd?: number; site?: SiteId }
  | { type: "subscription.renewed"; userId: string; plan: PlanId; periodEnd?: number; site?: SiteId }
  | { type: "subscription.cancelled"; userId: string; site?: SiteId };

// periodEnd (when present) is a Unix timestamp, in seconds, for when this
// billing period ends / the next automatic charge happens — written into
// public.subscriptions.renews_at so the dashboard can show users a real
// expiry/renewal date instead of leaving it blank forever (see
// app/api/billing/webhook/route.ts).

export const PLAN_PRICES: Record<PlanId, { amount: number; currency: "USD"; label: string }> = {
  monthly: { amount: 9.99, currency: "USD", label: "$9.99 / month" },
  yearly: { amount: 99.9, currency: "USD", label: "$99.90 / year" },
};
