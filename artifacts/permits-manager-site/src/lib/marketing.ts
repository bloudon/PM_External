import { trackMarketingEvent } from './google-analytics';

export type MarketingEventName =
  | 'cta_get_started'
  | 'cta_request_demo'
  | 'cta_sign_in'
  | 'signup_submitted'
  | 'demo_submitted'
  | 'contact_submitted';

/** Fixed event names only. Never send form fields or request payloads to GA4. */
export function useMarketingEvent() {
  return (eventName: MarketingEventName) => trackMarketingEvent(eventName);
}
