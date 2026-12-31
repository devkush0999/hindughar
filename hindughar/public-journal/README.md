# HinduGhar public site

This standalone Vercel project builds the Hindi, English and Marathi landing pages. Edit build.ts, art.ts and public/site.css, then run npm ci, npm run build and npm test on Node 24. The generated pages and illustrations are checked in for static previews. Guides use only the public CMS reader. The latest three posts come from the matching RSS feed. The fallback invites community research while feeds are empty.

The launch form requests consent for one launch email. It does not send mail. The WhatsApp group link and WhatsApp sharing are independent of signup. Keep the app preview clearly marked as illustrative. Update the calls to action in build.ts and api/guide.ts when verified app store links exist.

## Launch operations

Only the production Vercel project can obtain short-lived Google credentials via the hindughar-launch workload identity pool. The launch-list service account has only datastore.entities.create at project level. Never expose this identity or the CMS keys to clients. The website function creates launchSignups documents in hindughar-cms. The deterministic email digest deduplicates signups. Firestore rules block direct client access. Request throttling is per function instance.

An authorized owner must review the private list in Firestore, honor removals, send only the agreed notice and clean up after launch. There is no newsletter subscription or automatic campaign. No staff or committee portals are served by this project.

## Community submissions

Homepages include five prompts for Jaunpur and a blank suggestion form for other districts. The public POST handler accepts a separate temple payload. Records in hindughar-cms → Firestore → templeSuggestions start with status pending. Filter by status and order by createdAt in Firebase Console. Access is limited to authorized project personnel. Review location and source details before using a lead. Treat free text as untrusted. Do not publish raw stories or pass them to an AI service. The form collects consent for private review only. The invitation link never contains a submission. Remove spam and personal details during review.

## Temple discovery and visit planning

The discovery section renders five community research entries from Jaunpur and three Ayodhya entries linked to the district administration. Search uses local labels and transliterations. Keep directory IDs stable across all three languages and check the matching CMS guide before adding a link. The illustrations depict imagined scenes and do not identify a particular temple.

Saved places use browser localStorage only. Calendar exports contain a user-selected all-day visit with an exclusive end date. They do not reserve access, publish events or assert temple hours. App screens are illustrative. Keep community submissions private and distinguish map searches from confirmed directions. Never send the search text, saved list or planned dates to analytics.

Before release, run npm test, check each language at 320px through desktop, and exercise saved filters, calendar export, the story dialog, app preview and feed fallback. Keep public/visitor.js project configuration supplied only at build time. Check the public guide responses for the journal.css stylesheet and the corresponding language's home links.

Each temple has a stable fragment such as /en/#temple-hanuman. WhatsApp links include only the public name, district and localized fragment. A shared fragment clears filters to reveal its card. Keep existing IDs stable when editing the directory. The eight panels in devotion.webp are decorative illustrations. Check the saved shortcut and undo behaviour after reload and test the four preview screens with touch and keyboard.

## Interactive home sections

The four home fragments are #events, #jaap, #local and #seva. Event drafts are private and use India time. They support text sharing and calendar downloads without publishing anything. A chant counter stores only per-chant totals locally under hg.jaap.v1.*. Keep chant IDs stable when expanding the options. District introductions and offers or requests for volunteer help are drafts, with a shared WhatsApp invite for all districts. These actions do not match volunteers, verify recipients or submit to the CMS.

When testing, intercept external navigation. Verify all four fragments on a mobile viewport, separate chant totals after reload, IST conversion, district filtering, and both help modes. Never capture venue, chant choices or message text in analytics.
