export type AnalyticsEventName =
  | 'resume_download'
  | 'contact_email_click'
  | 'contact_phone_click';

type AnalyticsEventParameters = Record<
  string,
  string | number | boolean | undefined
>;

declare global {
  interface Window {
    gtag?: (
      command: 'event',
      event: AnalyticsEventName,
      parameters?: AnalyticsEventParameters,
    ) => void;
  }
}

export function trackAnalyticsEvent(
  event: AnalyticsEventName,
  parameters: AnalyticsEventParameters = {},
): void {
  if (typeof window === 'undefined') return;

  window.gtag?.('event', event, parameters);
}
