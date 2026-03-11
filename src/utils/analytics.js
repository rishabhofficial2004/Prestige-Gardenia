import ReactGA from "react-ga4";

export const getUTMParams = () => {
  const params = new URLSearchParams(window.location.search);
  const source = params.get("utm_source") || "";
  const medium = params.get("utm_medium") || "";
  const campaign = params.get("utm_campaign") || "";

  return {
    utmSource: source,
    utmMedium: medium,
    utmCampaign: campaign,
  };
};

export const trackContactFormOpen = () => {
  const utm = getUTMParams();
  const eventData = {
    form_name: "contact_form",
    project: "Prestige Gardenia Estate Phase 2",
    utm_source: utm.utmSource,
    utm_medium: utm.utmMedium,
    utm_campaign: utm.utmCampaign,
  };

  // GA4 via GTM DataLayer
  if (window.dataLayer) {
    window.dataLayer.push({
      event: "CONTACT_FORM_SUBMIT",
      ...eventData,
    });
  }

  // GA4 via react-ga4
  ReactGA.event("CONTACT_FORM_SUBMIT", eventData);
};
