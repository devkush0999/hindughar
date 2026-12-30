# Public website analytics

Set MIXPANEL_PROJECT_TOKEN on this Vercel project only, then redeploy. Use the public token from Mixpanel project 4095876. Never use a secret. The browser script runs only on hindughar.com and its www alias. Missing or invalid configuration disables tracking.

In Insights count Page Viewed by Unique Users, split by visitor_type, source, language or page. IDs represent consenting browsers per origin. Inactivity of 30 minutes starts a returning visit. Article Engaged requires 20 visible seconds. Compare that event by article with App Preview Clicked or WhatsApp Join Clicked where available. A click does not prove membership. HinduGhar also reports successful Launch Signup Completed and Temple Suggestion Submitted events without form data.

Check a fresh browser with Network filtered to api.mixpanel.com. Expect no request until Allow, one page view after Allow, and none after declining via footer analytics settings. Verify the domain matches the correct project. Never add private pages, raw URLs, form inputs, contact information or replay.
