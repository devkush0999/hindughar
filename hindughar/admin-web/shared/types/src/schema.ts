// Generated from research/phase-4/openapi.json by npm run api:generate.
export interface paths {
    "/auth/challenges": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Request otp
         * @description Uniform response. Replacement closes previous challenge. Negative case: 429 Resend within 60 seconds
         */
        post: operations["requestOtp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Sign out
         * @description Revoke current session. Clear local protected state. Negative case: 401 Invalid session
         */
        post: operations["signOut"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Refresh session
         * @description Native only. Rotate refresh credential. Negative case: 404 Invalid refresh credential
         */
        post: operations["refreshSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Verify otp
         * @description Consume once. Reauth requires existing session matching challenge at verification. Negative case: 422 Expired or wrong code
         */
        post: operations["verifyOtp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/assignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * My assignments
         * @description Return accessible temple IDs. Negative case: 401 Missing session
         */
        get: operations["myAssignments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/assignments/{assignmentId}/accept": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Accept delegate
         * @description Only intended delegate before expiry. Negative case: 403 Wrong delegate
         */
        post: operations["acceptDelegate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/assignments/pending": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List pending assignments
         * @description Only intended delegate sees a pending offer. Negative case: 401 Session expired
         */
        get: operations["listPendingAssignments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/claims": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * My claims
         * @description Own claims only. Negative case: 401 Expired session
         */
        get: operations["myClaims"];
        put?: never;
        /**
         * Submit claim
         * @description Resolve verified backup privately. Return neutral validation if ineligible. Negative case: 422 Applicant equals backup
         */
        post: operations["submitClaim"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/claims/{claimId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Resubmit claim
         * @description Only own returned claim. Negative case: 409 Claim already active
         */
        put: operations["resubmitClaim"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/claims/{claimId}/delegate-lookup": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Lookup delegate
         * @description After reauth match only approved backup on the scoped claim. No public phone lookup. Negative case: 404 Unknown or ineligible delegate
         */
        post: operations["lookupDelegate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/drafts/{draftId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get draft
         * @description Editor or assigned publisher. Negative case: 404 Draft outside scope
         */
        get: operations["getDraft"];
        /**
         * Replace draft
         * @description Replace editable fields and increment revision. Negative case: 409 Stale draft
         */
        put: operations["replaceDraft"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/drafts/{draftId}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Publish draft
         * @description Validate complete draft. Explicit unknown time allowed. Source and actor server-derived. Negative case: 409 Already published with another key
         */
        post: operations["publishDraft"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/events/{publicId}/cancellations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cancel event
         * @description Terminal cancellation, retain public URL. Negative case: 409 Already cancelled
         */
        post: operations["cancelEvent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/events/{publicId}/corrections": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Correct event
         * @description At least one material change. Old schedules invalidated on commit. Negative case: 409 Stale revision
         */
        post: operations["correctEvent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/public-proposals/{inviteId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read public proposal
         * @description Only consented fields. No reference or private message. Negative case: 404 Consent withdrawn
         */
        get: operations["readPublicProposal"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/public-proposals/{inviteId}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Publish family event
         * @description Publish exactly the consented copy with category family. Negative case: 409 Changed or revoked consent
         */
        post: operations["publishFamilyEvent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/reports/{caseId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read report
         * @description Redact personal content. Negative case: 404 Staff-only complaint
         */
        get: operations["readReport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/reports/{caseId}/decisions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Triage report
         * @description Resolution references a verified correction. No implicit edit. Negative case: 409 Already closed
         */
        post: operations["triageReport"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/temples/{templeId}/delegates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List delegates
         * @description Only current temple. Negative case: 403 Editor lacks owner rights
         */
        get: operations["listDelegates"];
        put?: never;
        /**
         * Grant delegate
         * @description Pending acceptance. Reauthenticate. No privilege escalation. Negative case: 409 Existing assignment
         */
        post: operations["grantDelegate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/temples/{templeId}/delegates/{assignmentId}/revoke": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Revoke delegate
         * @description Reauthenticate and serialize ownership changes. Negative case: 409 Last active owner
         */
        post: operations["revokeDelegate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/temples/{templeId}/drafts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List drafts
         * @description Temple scope only. Negative case: 403 Out of scope
         */
        get: operations["listDrafts"];
        put?: never;
        /**
         * Create draft
         * @description Incomplete body allowed. No public output. Negative case: 403 Frozen scope
         */
        post: operations["createDraft"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/temples/{templeId}/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Committee history
         * @description Redacted activity for own temple. Negative case: 403 Revoked role
         */
        get: operations["committeeHistory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/temples/{templeId}/public-proposals": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List public proposals
         * @description Only confirmed slots with explicit public consent. Negative case: 403 Wrong scope
         */
        get: operations["listPublicProposals"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/temples/{templeId}/reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Committee cases
         * @description Only scoped schedule cases. Negative case: 403 Disputed authority
         */
        get: operations["committeeCases"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/temples/{templeId}/venue-requests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List venue requests
         * @description Only submitted venue requests. No host title or guest details. Negative case: 403 Publisher lacks venue role
         */
        get: operations["listVenueRequests"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/committee/venue-requests/{inviteId}/decision": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Decide venue
         * @description Known end required on confirmation. Return requires reason. Negative case: 409 Overlapping slot
         */
        post: operations["decideVenue"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/installations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register installation
         * @description Issue random device credential once. No account binding. Negative case: 429 Registration burst
         */
        post: operations["registerInstallation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/installations/current/endpoint": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update endpoint
         * @description Token required on enable. Clear endpoint on disable. Negative case: 422 Missing token on enable
         */
        put: operations["updateEndpoint"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/installations/current/follows": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List follows
         * @description Independent of event reminders. Negative case: 401 Unknown installation
         */
        get: operations["listFollows"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/installations/current/follows/{templeId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Set follow
         * @description Non-silent mode requires enabled endpoint. Negative case: 409 Endpoint unavailable
         */
        put: operations["setFollow"];
        post?: never;
        /**
         * Unfollow
         * @description Leave independent reminders unchanged. Negative case: 401 Invalid device key
         */
        delete: operations["unfollow"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/installations/current/preferences": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get preferences
         * @description Device preferences only. Negative case: 401 Disabled installation
         */
        get: operations["getPreferences"];
        /**
         * Set mute
         * @description Mute suppresses all outbound alerts. Negative case: 401 Unknown installation
         */
        put: operations["setMute"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/installations/current/saves": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List saves
         * @description Sort by trigger. Reopen latest event. Negative case: 401 Invalid device key
         */
        get: operations["listSaves"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/installations/current/saves/{publicId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Set save
         * @description Empty object saves quietly. Trigger must be future. Replace generation on change. Negative case: 409 Cancelled or past trigger
         */
        put: operations["setSave"];
        post?: never;
        /**
         * Remove save
         * @description Remove reminder and save. Keep follow. Negative case: 401 Missing device key
         */
        delete: operations["removeSave"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/installations/current/updates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List updates
         * @description Only readable accepted device updates. Negative case: 401 Wrong device
         */
        get: operations["listUpdates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/installations/current/updates/{deliveryId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Mark read
         * @description Record read separately from delivery. Negative case: 404 Another device owns update
         */
        put: operations["markRead"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invites/access": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Guest status
         * @description Only own decision. Revoked is unavailable. Negative case: 404 Expired
         */
        get: operations["guestStatus"];
        put?: never;
        /**
         * Request guest access
         * @description One verified requester per active generation. Negative case: 409 Already denied
         */
        post: operations["requestGuestAccess"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invites/current": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read guest card
         * @description Check live version, grant, expiry and current identity. Negative case: 404 No current grant
         */
        get: operations["readGuestCard"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invites/current/me/reply": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Reply to invite
         * @description Update one reply before start, recheck grant under lock. Negative case: 409 RSVP closed
         */
        put: operations["replyToInvite"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invites/exchange": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Exchange invite
         * @description Validate active link and issue a short-lived opaque handle. Generic preview. Negative case: 404 Invalid or revoked link
         */
        post: operations["exchangeInvite"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invites/forwardable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Link preview
         * @description Only acknowledged forwardable mode. No RSVP. Negative case: 404 Private invite
         */
        get: operations["linkPreview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get profile
         * @description Return effective roles and masked number only. Negative case: 401 Session expired
         */
        get: operations["getProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/deletion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Request deletion
         * @description Fresh reauth. Restrict account, end sessions and open transfer review. Negative case: 403 Reauthentication missing
         */
        post: operations["requestDeletion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/family-updates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Family updates
         * @description Compute from current requests and grants. No event name, venue or family details. Negative case: 401 Signed out
         */
        get: operations["familyUpdates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/invitations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List invites
         * @description Own invitations only. Negative case: 401 Session expired
         */
        get: operations["listInvites"];
        put?: never;
        /**
         * Create invitation
         * @description Persist complete private draft on preview. Default client mode private. Negative case: 422 Missing booking reference
         */
        post: operations["createInvitation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/invitations/{inviteId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Open invitation
         * @description Only host can inspect counts. Negative case: 404 Non-owner
         */
        get: operations["openInvitation"];
        /**
         * Revise invitation
         * @description New generation. Retire former link, grants and public copy. Negative case: 409 Old generation
         */
        put: operations["reviseInvitation"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/invitations/{inviteId}/close": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Close invitation
         * @description End sharing and withhold public copy. Offline booking stays separate. Negative case: 409 Stale generation
         */
        post: operations["closeInvitation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/invitations/{inviteId}/guests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List guests
         * @description Only current generation. Mask contact. Negative case: 404 Wrong host
         */
        get: operations["listGuests"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/invitations/{inviteId}/guests/{accountId}/decision": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Decide guest
         * @description Only valid transition. Revoke excludes prior response. Negative case: 409 Stale decision
         */
        post: operations["decideGuest"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/invitations/{inviteId}/link": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Manage link
         * @description Issue only after approval. Return secret once. Rotation and revoke require fresh verification. Negative case: 409 Venue-only or pending request
         */
        post: operations["manageLink"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me/invitations/{inviteId}/submit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Submit venue check
         * @description Require matching audience consent before review. Negative case: 422 Missing public consent
         */
        post: operations["submitVenueCheck"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/public/districts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List districts
         * @description Expose enabled districts only. Negative case: 422 Empty query supplied
         */
        get: operations["listDistricts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/public/districts/{districtId}/localities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List localities
         * @description Only localities belonging to district. Negative case: 404 Unsupported district
         */
        get: operations["listLocalities"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/public/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List events
         * @description IST day. OR within each group. Upcoming excludes cancelled and elapsed. Unknown times separate. Negative case: 422 Invalid date
         */
        get: operations["listEvents"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/public/events/{publicId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get event
         * @description Current version. Cancellation stays visible. Refresh before sharing. Negative case: 404 Withheld event
         */
        get: operations["getEvent"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/public/reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Report issue
         * @description Exactly one target. Event needs observed version. Never edit a notice. Negative case: 422 Missing target
         */
        post: operations["reportIssue"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/public/suggestions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Suggest temple
         * @description Manual review only. Negative case: 422 Blank locality
         */
        post: operations["suggestTemple"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/public/support": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Contact support
         * @description No event attachment. Escalate privacy cases to staff. Negative case: 422 Blank details
         */
        post: operations["contactSupport"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/public/temples": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search temples
         * @description Normalized aliases, stable namesake results by locality then ID. Negative case: 422 Locality outside district
         */
        get: operations["searchTemples"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/public/temples/{templeId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get temple
         * @description Dated timings and current verification status only. Negative case: 404 Hidden record
         */
        get: operations["getTemple"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/audit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Staff audit
         * @description Auditor scope, redacted history. Negative case: 403 Wrong role
         */
        get: operations["staffAudit"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/cases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Staff cases
         * @description Filter by district and assigned scope. Negative case: 403 Outside assignment
         */
        get: operations["staffCases"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/cases/{caseId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Case detail
         * @description No raw guest list, proof or OTP. Negative case: 404 Unassigned case
         */
        get: operations["caseDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/cases/{caseId}/decisions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Resolve case
         * @description Resolve target from case. Recheck consent and authority before restore. Negative case: 409 Cancellation cannot be reversed
         */
        post: operations["resolveCase"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/cases/{caseId}/duplicate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Review duplicate
         * @description Two distinct reviewers. Records decision only. Manual link reconciliation before merge. Negative case: 403 Same reviewer confirms
         */
        post: operations["reviewDuplicate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/claims": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List claims
         * @description Only assigned claims. Negative case: 403 Out of scope
         */
        get: operations["listClaims"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/claims/{claimId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Review claim
         * @description Reviewer gets restricted reference only. Negative case: 404 Inaccessible claim
         */
        get: operations["reviewClaim"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/claims/{claimId}/decisions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Decide claim
         * @description Independent callback, expiry, distinct backup and no self-approval. Negative case: 409 Claim already decided
         */
        post: operations["decideClaim"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Staff login
         * @description Exchange external work identity assertion with MFA proof for host-only session. Negative case: 404 Unverified work identity
         */
        post: operations["staffLogin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Staff logout
         * @description End staff session. Negative case: 401 Expired session
         */
        post: operations["staffLogout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/metrics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Pilot metrics
         * @description Analyst only. Suppress groups under five. Missing denominators remain absent. Negative case: 422 Reversed interval
         */
        get: operations["pilotMetrics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Staff overview
         * @description Scope counts to reviewer district. Negative case: 403 Wrong district
         */
        get: operations["staffOverview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/scopes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List staff scopes
         * @description Admin only. Negative case: 403 Analyst attempts grant listing
         */
        get: operations["listStaffScopes"];
        put?: never;
        /**
         * Grant staff scope
         * @description Existing staff only. Fresh MFA and no self elevation. Negative case: 409 Active duplicate grant
         */
        post: operations["grantStaffScope"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/scopes/{scopeId}/revoke": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Revoke staff scope
         * @description Lock district and retain an admin. Negative case: 409 Last active admin
         */
        post: operations["revokeStaffScope"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/temples": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create temple
         * @description District reviewer creates a pending temple after duplicate review. Share ID with applicant offline. Negative case: 409 Duplicate unresolved
         */
        post: operations["createTemple"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/temples/{templeId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Manage temple
         * @description Replace approved directory data only. Record checked time and audit. Negative case: 403 Outside district
         */
        put: operations["manageTemple"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/staff/temples/{templeId}/spaces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create space
         * @description Staff provision exclusive register spaces before family trial. Negative case: 409 Duplicate space name
         */
        post: operations["createSpace"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/temples/{templeId}/spaces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List spaces
         * @description Offer named spaces without disclosing reservations. Negative case: 404 Inactive temple
         */
        get: operations["listSpaces"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        Problem: {
            /** @example VALIDATION_FAILED */
            code: string;
            /** @example अयोध्या */
            field?: string;
            /** @example अयोध्या */
            message: string;
            /**
             * Format: uuid
             * @example 00000000-0000-4000-8000-000000000001
             */
            requestId: string;
            /** @example 0 */
            retryAfterSeconds?: number;
        };
    };
    responses: {
        /** @description AUTH_REQUIRED */
        AUTH_REQUIRED: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "code": "AUTH_REQUIRED",
                 *       "message": "Request could not be completed",
                 *       "requestId": "00000000-0000-4000-8000-000000000001"
                 *     }
                 */
                "application/json": {
                    /** @example VALIDATION_FAILED */
                    code: string;
                    /** @example अयोध्या */
                    field?: string;
                    /** @example अयोध्या */
                    message: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    requestId: string;
                    /** @example 0 */
                    retryAfterSeconds?: number;
                };
            };
        };
        /** @description BAD_REQUEST */
        BAD_REQUEST: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "code": "BAD_REQUEST",
                 *       "message": "Request could not be completed",
                 *       "requestId": "00000000-0000-4000-8000-000000000001"
                 *     }
                 */
                "application/json": {
                    /** @example VALIDATION_FAILED */
                    code: string;
                    /** @example अयोध्या */
                    field?: string;
                    /** @example अयोध्या */
                    message: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    requestId: string;
                    /** @example 0 */
                    retryAfterSeconds?: number;
                };
            };
        };
        /** @description CONFLICT */
        CONFLICT: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "code": "CONFLICT",
                 *       "message": "Request could not be completed",
                 *       "requestId": "00000000-0000-4000-8000-000000000001"
                 *     }
                 */
                "application/json": {
                    /** @example VALIDATION_FAILED */
                    code: string;
                    /** @example अयोध्या */
                    field?: string;
                    /** @example अयोध्या */
                    message: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    requestId: string;
                    /** @example 0 */
                    retryAfterSeconds?: number;
                };
            };
        };
        /** @description RATE_LIMITED */
        RATE_LIMITED: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "code": "RATE_LIMITED",
                 *       "message": "Request could not be completed",
                 *       "requestId": "00000000-0000-4000-8000-000000000001"
                 *     }
                 */
                "application/json": {
                    /** @example VALIDATION_FAILED */
                    code: string;
                    /** @example अयोध्या */
                    field?: string;
                    /** @example अयोध्या */
                    message: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    requestId: string;
                    /** @example 0 */
                    retryAfterSeconds?: number;
                };
            };
        };
        /** @description SCOPE_DENIED */
        SCOPE_DENIED: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "code": "SCOPE_DENIED",
                 *       "message": "Request could not be completed",
                 *       "requestId": "00000000-0000-4000-8000-000000000001"
                 *     }
                 */
                "application/json": {
                    /** @example VALIDATION_FAILED */
                    code: string;
                    /** @example अयोध्या */
                    field?: string;
                    /** @example अयोध्या */
                    message: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    requestId: string;
                    /** @example 0 */
                    retryAfterSeconds?: number;
                };
            };
        };
        /** @description TEMPORARY_FAILURE */
        TEMPORARY_FAILURE: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "code": "TEMPORARY_FAILURE",
                 *       "message": "Request could not be completed",
                 *       "requestId": "00000000-0000-4000-8000-000000000001"
                 *     }
                 */
                "application/json": {
                    /** @example VALIDATION_FAILED */
                    code: string;
                    /** @example अयोध्या */
                    field?: string;
                    /** @example अयोध्या */
                    message: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    requestId: string;
                    /** @example 0 */
                    retryAfterSeconds?: number;
                };
            };
        };
        /** @description UNAVAILABLE */
        UNAVAILABLE: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "code": "UNAVAILABLE",
                 *       "message": "Request could not be completed",
                 *       "requestId": "00000000-0000-4000-8000-000000000001"
                 *     }
                 */
                "application/json": {
                    /** @example VALIDATION_FAILED */
                    code: string;
                    /** @example अयोध्या */
                    field?: string;
                    /** @example अयोध्या */
                    message: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    requestId: string;
                    /** @example 0 */
                    retryAfterSeconds?: number;
                };
            };
        };
        /** @description VALIDATION_FAILED */
        VALIDATION_FAILED: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "code": "VALIDATION_FAILED",
                 *       "message": "Request could not be completed",
                 *       "requestId": "00000000-0000-4000-8000-000000000001"
                 *     }
                 */
                "application/json": {
                    /** @example VALIDATION_FAILED */
                    code: string;
                    /** @example अयोध्या */
                    field?: string;
                    /** @example अयोध्या */
                    message: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    requestId: string;
                    /** @example 0 */
                    retryAfterSeconds?: number;
                };
            };
        };
    };
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    requestOtp: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "phone": "+919999999999",
                 *       "purpose": "login"
                 *     }
                 */
                "application/json": {
                    /** @example +919999999999 */
                    phone: string;
                    /**
                     * @example login
                     * @enum {string}
                     */
                    purpose: "login" | "reauth";
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "challengeId": "00000000-0000-4000-8000-000000000001",
                     *       "expiresAt": "2027-01-16T18:00:00+05:30",
                     *       "resendAfterSeconds": 60
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        challengeId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        expiresAt: string;
                        /** @example 0 */
                        resendAfterSeconds: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    signOut: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    refreshSession: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "refreshToken": "demo-only-opaque-secret-never-use"
                 *     }
                 */
                "application/json": {
                    /** @example demo-only-opaque-secret-never-use */
                    refreshToken: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "expiresAt": "2027-01-16T18:00:00+05:30",
                     *       "accessToken": "demo-only-opaque-secret-never-use",
                     *       "refreshToken": "demo-only-opaque-secret-never-use"
                     *     }
                     */
                    "application/json": {
                        /** @example demo-only-opaque-secret-never-use */
                        accessToken?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        expiresAt: string;
                        /** @example demo-only-opaque-secret-never-use */
                        refreshToken?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    verifyOtp: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "challengeId": "00000000-0000-4000-8000-000000000001",
                 *       "code": "000000"
                 *     }
                 */
                "application/json": {
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    challengeId: string;
                    /** @example 000000 */
                    code: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    /** @description Browser session only. Secure, HttpOnly, host-only. */
                    "Set-Cookie"?: string;
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "expiresAt": "2027-01-16T18:00:00+05:30",
                     *       "accessToken": "demo-only-opaque-secret-never-use",
                     *       "refreshToken": "demo-only-opaque-secret-never-use"
                     *     }
                     */
                    "application/json": {
                        /** @example demo-only-opaque-secret-never-use */
                        accessToken?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        expiresAt: string;
                        /** @example demo-only-opaque-secret-never-use */
                        refreshToken?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    myAssignments: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         "00000000-0000-4000-8000-000000000001"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example [
                         *       "00000000-0000-4000-8000-000000000001"
                         *     ]
                         */
                        items: string[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    acceptDelegate: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                assignmentId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "confirm": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listPendingAssignments: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "accountId": "00000000-0000-4000-8000-000000000001",
                     *           "role": "editor",
                     *           "expiresAt": "2027-01-16T18:00:00+05:30"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            accountId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            expiresAt: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /**
                             * @example editor
                             * @enum {string}
                             */
                            role: "editor" | "publisher" | "owner" | "venue";
                        }[];
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    myClaims: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "templeId": "00000000-0000-4000-8000-000000000001",
                     *           "trustName": "Demo trust",
                     *           "status": "pending"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /** @example समिति ने समय बदला है */
                            reason?: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            recheckAt?: string;
                            /**
                             * @example pending
                             * @enum {string}
                             */
                            status: "pending" | "returned" | "approved" | "rejected" | "frozen";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            templeId: string;
                            /** @example Demo trust */
                            trustName: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    submitClaim: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "templeId": "00000000-0000-4000-8000-000000000001",
                 *       "trustName": "Demo trust",
                 *       "proofRef": "demo-evidence-key",
                 *       "backupPhone": "+919999999999"
                 *     }
                 */
                "application/json": {
                    /** @example +919999999999 */
                    backupPhone: string;
                    /** @example demo-evidence-key */
                    proofRef: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    templeId: string;
                    /** @example Demo trust */
                    trustName: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "trustName": "Demo trust",
                     *       "status": "pending"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        recheckAt?: string;
                        /**
                         * @example pending
                         * @enum {string}
                         */
                        status: "pending" | "returned" | "approved" | "rejected" | "frozen";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example Demo trust */
                        trustName: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    resubmitClaim: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                claimId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "trustName": "Demo trust",
                 *       "proofRef": "demo-evidence-key",
                 *       "backupPhone": "+919999999999"
                 *     }
                 */
                "application/json": {
                    /** @example +919999999999 */
                    backupPhone: string;
                    /** @example demo-evidence-key */
                    proofRef: string;
                    /** @example Demo trust */
                    trustName: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "trustName": "Demo trust",
                     *       "status": "pending"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        recheckAt?: string;
                        /**
                         * @example pending
                         * @enum {string}
                         */
                        status: "pending" | "returned" | "approved" | "rejected" | "frozen";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example Demo trust */
                        trustName: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    lookupDelegate: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                claimId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "phone": "+919999999999"
                 *     }
                 */
                "application/json": {
                    /** @example +919999999999 */
                    phone: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accountId": "00000000-0000-4000-8000-000000000001"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        accountId: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    getDraft: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                draftId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "version": 1,
                     *       "templeId": "00000000-0000-4000-8000-000000000001"
                     *     }
                     */
                    "application/json": {
                        /** @example अयोध्या */
                        category?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /**
                         * Format: date
                         * @example 2027-01-16
                         */
                        localDay?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example भजन संध्या */
                        title?: string;
                        /** @example मुख्य प्रांगण */
                        venue?: string;
                        /** @example 1 */
                        version: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    replaceDraft: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                draftId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "expectedRevision": 1,
                 *       "title": "भजन संध्या",
                 *       "venue": "मुख्य प्रांगण",
                 *       "category": "music",
                 *       "localDay": "2027-01-16",
                 *       "startsAt": "2027-01-16T17:00:00+05:30"
                 *     }
                 */
                "application/json": {
                    /** @example अयोध्या */
                    category?: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T18:00:00+05:30
                     */
                    endsAt?: string;
                    /** @example 1 */
                    expectedRevision: number;
                    /**
                     * Format: date
                     * @example 2027-01-16
                     */
                    localDay?: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T17:00:00+05:30
                     */
                    startsAt?: string;
                    /** @example भजन संध्या */
                    title?: string;
                    /** @example मुख्य प्रांगण */
                    venue?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "version": 2,
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "category": "music",
                     *       "localDay": "2027-01-16",
                     *       "startsAt": "2027-01-16T17:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /** @example अयोध्या */
                        category?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /**
                         * Format: date
                         * @example 2027-01-16
                         */
                        localDay?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example भजन संध्या */
                        title?: string;
                        /** @example मुख्य प्रांगण */
                        venue?: string;
                        /** @example 1 */
                        version: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    publishDraft: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                draftId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "expectedRevision": 1,
                 *       "confirm": true,
                 *       "timePending": false
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                    /** @example 1 */
                    expectedRevision: number;
                    /** @example false */
                    timePending: boolean;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "publicId": "A100",
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "templeName": "अयोध्या",
                     *       "version": 1,
                     *       "state": "confirmed",
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "category": "अयोध्या",
                     *       "localDay": "2027-01-16",
                     *       "source": "अयोध्या",
                     *       "confirmedAt": "2027-01-15T10:00:00+05:30",
                     *       "shareUrl": "https://hindughar.com/e/A100",
                     *       "startsAt": "2027-01-16T17:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /** @example अयोध्या */
                        category: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        confirmedAt: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /**
                         * Format: date
                         * @example 2027-01-16
                         */
                        localDay: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        previousStart?: string;
                        /** @example A100 */
                        publicId: string;
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: uri
                         * @example https://hindughar.com/e/A100
                         */
                        shareUrl: string;
                        /** @example अयोध्या */
                        source: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt?: string;
                        /**
                         * @example confirmed
                         * @enum {string}
                         */
                        state: "confirmed" | "changed" | "cancelled";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example अयोध्या */
                        templeName: string;
                        /** @example भजन संध्या */
                        title: string;
                        /** @example मुख्य प्रांगण */
                        venue: string;
                        /** @example 1 */
                        version: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    cancelEvent: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                publicId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "expectedRevision": 1,
                 *       "reason": "समिति ने समय बदला है",
                 *       "confirm": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                    /** @example 1 */
                    expectedRevision: number;
                    /** @example समिति ने समय बदला है */
                    reason: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "publicId": "A100",
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "templeName": "अयोध्या",
                     *       "version": 3,
                     *       "state": "cancelled",
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "category": "अयोध्या",
                     *       "localDay": "2027-01-16",
                     *       "source": "अयोध्या",
                     *       "confirmedAt": "2027-01-15T10:00:00+05:30",
                     *       "shareUrl": "https://hindughar.com/e/A100",
                     *       "reason": "समिति ने समय बदला है"
                     *     }
                     */
                    "application/json": {
                        /** @example अयोध्या */
                        category: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        confirmedAt: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /**
                         * Format: date
                         * @example 2027-01-16
                         */
                        localDay: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        previousStart?: string;
                        /** @example A100 */
                        publicId: string;
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: uri
                         * @example https://hindughar.com/e/A100
                         */
                        shareUrl: string;
                        /** @example अयोध्या */
                        source: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt?: string;
                        /**
                         * @example confirmed
                         * @enum {string}
                         */
                        state: "confirmed" | "changed" | "cancelled";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example अयोध्या */
                        templeName: string;
                        /** @example भजन संध्या */
                        title: string;
                        /** @example मुख्य प्रांगण */
                        venue: string;
                        /** @example 1 */
                        version: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    correctEvent: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                publicId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "expectedRevision": 1,
                 *       "reason": "समिति ने समय बदला है",
                 *       "confirm": true,
                 *       "startsAt": "2027-01-16T17:00:00+05:30"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T18:00:00+05:30
                     */
                    endsAt?: string;
                    /** @example 1 */
                    expectedRevision: number;
                    /**
                     * Format: date
                     * @example 2027-01-16
                     */
                    localDay?: string;
                    /** @example समिति ने समय बदला है */
                    reason: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T17:00:00+05:30
                     */
                    startsAt?: string;
                    /** @example false */
                    timePending?: boolean;
                    /** @example मुख्य प्रांगण */
                    venue?: string;
                } | unknown | unknown | unknown | unknown | unknown;
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "publicId": "A100",
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "templeName": "अयोध्या",
                     *       "version": 2,
                     *       "state": "changed",
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "category": "अयोध्या",
                     *       "localDay": "2027-01-16",
                     *       "source": "अयोध्या",
                     *       "confirmedAt": "2027-01-15T10:00:00+05:30",
                     *       "shareUrl": "https://hindughar.com/e/A100",
                     *       "startsAt": "2027-01-16T17:00:00+05:30",
                     *       "previousStart": "2027-01-16T18:00:00+05:30",
                     *       "reason": "समिति ने समय बदला है"
                     *     }
                     */
                    "application/json": {
                        /** @example अयोध्या */
                        category: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        confirmedAt: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /**
                         * Format: date
                         * @example 2027-01-16
                         */
                        localDay: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        previousStart?: string;
                        /** @example A100 */
                        publicId: string;
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: uri
                         * @example https://hindughar.com/e/A100
                         */
                        shareUrl: string;
                        /** @example अयोध्या */
                        source: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt?: string;
                        /**
                         * @example confirmed
                         * @enum {string}
                         */
                        state: "confirmed" | "changed" | "cancelled";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example अयोध्या */
                        templeName: string;
                        /** @example भजन संध्या */
                        title: string;
                        /** @example मुख्य प्रांगण */
                        venue: string;
                        /** @example 1 */
                        version: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    readPublicProposal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "generation": 1,
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "startsAt": "2027-01-16T17:00:00+05:30",
                     *       "endsAt": "2027-01-16T18:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt: string;
                        /** @example 1 */
                        generation: number;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt: string;
                        /** @example भजन संध्या */
                        title: string;
                        /** @example मुख्य प्रांगण */
                        venue: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    publishFamilyEvent: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "generation": 1,
                 *       "confirm": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                    /** @example 1 */
                    generation: number;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "publicId": "A100",
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "templeName": "अयोध्या",
                     *       "version": 1,
                     *       "state": "confirmed",
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "category": "अयोध्या",
                     *       "localDay": "2027-01-16",
                     *       "source": "अयोध्या",
                     *       "confirmedAt": "2027-01-15T10:00:00+05:30",
                     *       "shareUrl": "https://hindughar.com/e/A100"
                     *     }
                     */
                    "application/json": {
                        /** @example अयोध्या */
                        category: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        confirmedAt: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /**
                         * Format: date
                         * @example 2027-01-16
                         */
                        localDay: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        previousStart?: string;
                        /** @example A100 */
                        publicId: string;
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: uri
                         * @example https://hindughar.com/e/A100
                         */
                        shareUrl: string;
                        /** @example अयोध्या */
                        source: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt?: string;
                        /**
                         * @example confirmed
                         * @enum {string}
                         */
                        state: "confirmed" | "changed" | "cancelled";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example अयोध्या */
                        templeName: string;
                        /** @example भजन संध्या */
                        title: string;
                        /** @example मुख्य प्रांगण */
                        venue: string;
                        /** @example 1 */
                        version: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    readReport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                caseId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "case": {
                     *         "caseId": "00000000-0000-4000-8000-000000000001",
                     *         "kind": "report",
                     *         "status": "received",
                     *         "createdAt": "2027-01-16T17:00:00+05:30"
                     *       },
                     *       "details": "समिति ने समय बदला है"
                     *     }
                     */
                    "application/json": {
                        case: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            caseId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            createdAt: string;
                            /**
                             * @example report
                             * @enum {string}
                             */
                            kind: "report" | "suggestion" | "support" | "privacy" | "duplicate" | "removal" | "safety";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            ownerId?: string;
                            /**
                             * @example received
                             * @enum {string}
                             */
                            status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            subjectId?: string;
                        };
                        /** @example समिति ने समय बदला है */
                        details: string;
                        /** @example 1 */
                        observedVersion?: number;
                        /** @example A100 */
                        publicId?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    triageReport: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                caseId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "decision": "resolve",
                 *       "reason": "समिति ने समय बदला है",
                 *       "revision": 2
                 *     }
                 */
                "application/json": {
                    /**
                     * @example resolve
                     * @enum {string}
                     */
                    decision: "resolve" | "dismiss" | "escalate";
                    /** @example समिति ने समय बदला है */
                    reason: string;
                    /** @example 1 */
                    revision?: number;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "caseId": "00000000-0000-4000-8000-000000000001",
                     *       "kind": "report",
                     *       "status": "resolved",
                     *       "createdAt": "2027-01-16T17:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        caseId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        createdAt: string;
                        /**
                         * @example report
                         * @enum {string}
                         */
                        kind: "report" | "suggestion" | "support" | "privacy" | "duplicate" | "removal" | "safety";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        ownerId?: string;
                        /**
                         * @example received
                         * @enum {string}
                         */
                        status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        subjectId?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listDelegates: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "accountId": "00000000-0000-4000-8000-000000000001",
                     *           "role": "editor",
                     *           "expiresAt": "2027-01-16T18:00:00+05:30"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            accountId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            expiresAt: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /**
                             * @example editor
                             * @enum {string}
                             */
                            role: "editor" | "publisher" | "owner" | "venue";
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    grantDelegate: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "accountId": "00000000-0000-4000-8000-000000000001",
                 *       "claimId": "00000000-0000-4000-8000-000000000001",
                 *       "role": "editor",
                 *       "expiresAt": "2027-01-16T18:00:00+05:30",
                 *       "reason": "समिति ने समय बदला है"
                 *     }
                 */
                "application/json": {
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    accountId: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    claimId: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T18:00:00+05:30
                     */
                    expiresAt: string;
                    /** @example समिति ने समय बदला है */
                    reason: string;
                    /**
                     * @example editor
                     * @enum {string}
                     */
                    role: "editor" | "publisher" | "owner" | "venue";
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "accountId": "00000000-0000-4000-8000-000000000001",
                     *       "role": "editor",
                     *       "expiresAt": "2027-01-16T18:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        accountId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        expiresAt: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /**
                         * @example editor
                         * @enum {string}
                         */
                        role: "editor" | "publisher" | "owner" | "venue";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    revokeDelegate: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                assignmentId: string;
                templeId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "reason": "समिति ने समय बदला है",
                 *       "confirm": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                    /** @example समिति ने समय बदला है */
                    reason: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listDrafts: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "version": 1,
                     *           "templeId": "00000000-0000-4000-8000-000000000001"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /** @example अयोध्या */
                            category?: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            endsAt?: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /**
                             * Format: date
                             * @example 2027-01-16
                             */
                            localDay?: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            startsAt?: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            templeId: string;
                            /** @example भजन संध्या */
                            title?: string;
                            /** @example मुख्य प्रांगण */
                            venue?: string;
                            /** @example 1 */
                            version: number;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    createDraft: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "title": "भजन संध्या",
                 *       "venue": "मुख्य प्रांगण",
                 *       "category": "music",
                 *       "localDay": "2027-01-16",
                 *       "startsAt": "2027-01-16T17:00:00+05:30"
                 *     }
                 */
                "application/json": {
                    /** @example अयोध्या */
                    category?: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T18:00:00+05:30
                     */
                    endsAt?: string;
                    /**
                     * Format: date
                     * @example 2027-01-16
                     */
                    localDay?: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T17:00:00+05:30
                     */
                    startsAt?: string;
                    /** @example भजन संध्या */
                    title?: string;
                    /** @example मुख्य प्रांगण */
                    venue?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "version": 1,
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "category": "music",
                     *       "localDay": "2027-01-16",
                     *       "startsAt": "2027-01-16T17:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /** @example अयोध्या */
                        category?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /**
                         * Format: date
                         * @example 2027-01-16
                         */
                        localDay?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example भजन संध्या */
                        title?: string;
                        /** @example मुख्य प्रांगण */
                        venue?: string;
                        /** @example 1 */
                        version: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    committeeHistory: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "1",
                     *           "action": "अयोध्या",
                     *           "reasonCode": "अयोध्या",
                     *           "at": "2027-01-16T17:00:00+05:30",
                     *           "subjectId": "00000000-0000-4000-8000-000000000001"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /** @example अयोध्या */
                            action: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            at: string;
                            /** @example 1 */
                            id: string;
                            /** @example अयोध्या */
                            reasonCode: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            subjectId: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listPublicProposals: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         "00000000-0000-4000-8000-000000000001"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example [
                         *       "00000000-0000-4000-8000-000000000001"
                         *     ]
                         */
                        items: string[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    committeeCases: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "caseId": "00000000-0000-4000-8000-000000000001",
                     *           "kind": "report",
                     *           "status": "received",
                     *           "createdAt": "2027-01-16T17:00:00+05:30"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            caseId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            createdAt: string;
                            /**
                             * @example report
                             * @enum {string}
                             */
                            kind: "report" | "suggestion" | "support" | "privacy" | "duplicate" | "removal" | "safety";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            ownerId?: string;
                            /**
                             * @example received
                             * @enum {string}
                             */
                            status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            subjectId?: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listVenueRequests: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "generation": 1,
                     *           "spaceId": "00000000-0000-4000-8000-000000000001",
                     *           "startsAt": "2027-01-16T17:00:00+05:30",
                     *           "bookingReference": "DEMO-REF"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /** @example DEMO-REF */
                            bookingReference: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            endsAt?: string;
                            /** @example 1 */
                            generation: number;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            spaceId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            startsAt: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    decideVenue: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "generation": 1,
                 *       "decision": "confirm",
                 *       "endsAt": "2027-01-16T18:00:00+05:30"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example confirm
                     * @enum {string}
                     */
                    decision: "confirm" | "return";
                    /**
                     * Format: date-time
                     * @example 2027-01-16T18:00:00+05:30
                     */
                    endsAt?: string;
                    /** @example 1 */
                    generation: number;
                    /** @example समिति ने समय बदला है */
                    reason?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "inviteId": "00000000-0000-4000-8000-000000000001",
                     *       "state": "confirmed",
                     *       "generation": 1
                     *     }
                     */
                    "application/json": {
                        /** @example 1 */
                        generation: number;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        inviteId: string;
                        /**
                         * @example confirmed
                         * @enum {string}
                         */
                        state: "confirmed" | "returned";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    registerInstallation: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "platform": "android"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example android
                     * @enum {string}
                     */
                    platform: "android" | "ios";
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "installationId": "00000000-0000-4000-8000-000000000001",
                     *       "installationKey": "demo-only-opaque-secret-never-use"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        installationId: string;
                        /** @example demo-only-opaque-secret-never-use */
                        installationKey: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    updateEndpoint: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "enabled": false
                 *     }
                 */
                "application/json": {
                    /** @example false */
                    enabled: boolean;
                    /** @example demo-endpoint */
                    token?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listFollows: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": []
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * @example silent
                             * @enum {string}
                             */
                            mode: "silent" | "changes" | "digest";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            templeId: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    setFollow: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "mode": "silent"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example silent
                     * @enum {string}
                     */
                    mode: "silent" | "changes" | "digest";
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "mode": "silent"
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example silent
                         * @enum {string}
                         */
                        mode: "silent" | "changes" | "digest";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    unfollow: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    getPreferences: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "muted": false,
                     *       "pushAvailable": false
                     *     }
                     */
                    "application/json": {
                        /** @example false */
                        muted: boolean;
                        /** @example false */
                        pushAvailable: boolean;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    setMute: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "muted": false
                 *     }
                 */
                "application/json": {
                    /** @example false */
                    muted: boolean;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listSaves: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": []
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * @example 1
                             * @enum {integer}
                             */
                            leadHours?: 1 | 24 | 48;
                            /** @example A100 */
                            publicId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            triggerAt?: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    setSave: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                publicId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "leadHours": 1
                 *     }
                 */
                "application/json": {
                    /**
                     * @example 1
                     * @enum {integer}
                     */
                    leadHours?: 1 | 24 | 48;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "publicId": "A100",
                     *       "leadHours": 1,
                     *       "triggerAt": "2027-01-16T16:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example 1
                         * @enum {integer}
                         */
                        leadHours?: 1 | 24 | 48;
                        /** @example A100 */
                        publicId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        triggerAt?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    removeSave: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                publicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listUpdates: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "1",
                     *           "kind": "change",
                     *           "read": false
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /** @example 1 */
                            id: string;
                            /**
                             * @example change
                             * @enum {string}
                             */
                            kind: "change" | "reminder" | "digest";
                            /** @example A100 */
                            publicId?: string;
                            /** @example false */
                            read: boolean;
                            /** @example 1 */
                            revision?: number;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    markRead: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                deliveryId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "read": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    read: true;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    guestStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "new"
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example new
                         * @enum {string}
                         */
                        status: "new" | "pending" | "approved" | "denied";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    requestGuestAccess: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "displayName": "Demo"
                 *     }
                 */
                "application/json": {
                    /** @example Demo */
                    displayName: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "pending"
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example pending
                         * @enum {string}
                         */
                        status: "pending";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    readGuestCard: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "startsAt": "2027-01-16T17:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /** @example सादर आमंत्रण */
                        message?: string;
                        /** @example false */
                        response?: boolean;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt: string;
                        /** @example भजन संध्या */
                        title: string;
                        /** @example मुख्य प्रांगण */
                        venue: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    replyToInvite: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "attending": false
                 *     }
                 */
                "application/json": {
                    /** @example false */
                    attending: boolean;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "attending": false
                     *     }
                     */
                    "application/json": {
                        /** @example false */
                        attending: boolean;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    exchangeInvite: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "secret": "demo-only-opaque-secret-never-use"
                 *     }
                 */
                "application/json": {
                    /** @example demo-only-opaque-secret-never-use */
                    secret: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "handle": "demo-only-opaque-secret-never-use",
                     *       "expiresAt": "2027-01-16T18:00:00+05:30",
                     *       "mode": "private"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        expiresAt: string;
                        /** @example demo-only-opaque-secret-never-use */
                        handle: string;
                        /**
                         * @example private
                         * @enum {string}
                         */
                        mode: "private" | "link";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    linkPreview: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "startsAt": "2027-01-16T17:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /** @example सादर आमंत्रण */
                        message?: string;
                        /** @example false */
                        response?: boolean;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt: string;
                        /** @example भजन संध्या */
                        title: string;
                        /** @example मुख्य प्रांगण */
                        venue: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    getProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "maskedPhone": "******9999",
                     *       "roles": [
                     *         "editor"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /** @example अयोध्या */
                        maskedPhone: string;
                        /**
                         * @example [
                         *       "editor"
                         *     ]
                         */
                        roles: ("editor" | "publisher" | "owner" | "venue")[];
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    requestDeletion: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "confirm": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "caseId": "00000000-0000-4000-8000-000000000001",
                     *       "status": "received"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        caseId: string;
                        /**
                         * @example received
                         * @enum {string}
                         */
                        status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    familyUpdates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "kind": "request",
                     *           "inviteId": "00000000-0000-4000-8000-000000000001"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            inviteId: string;
                            /**
                             * @example request
                             * @enum {string}
                             */
                            kind: "request" | "approval" | "denial";
                        }[];
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listInvites: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "generation": 1,
                     *           "mode": "private",
                     *           "state": "draft",
                     *           "spaceId": "00000000-0000-4000-8000-000000000001",
                     *           "startsAt": "2027-01-16T17:00:00+05:30",
                     *           "title": "भजन संध्या"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            endsAt?: string;
                            /** @example 1 */
                            generation: number;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /**
                             * @example private
                             * @enum {string}
                             */
                            mode: "private" | "link" | "public" | "venue";
                            /** @example समिति ने समय बदला है */
                            reason?: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            spaceId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            startsAt: string;
                            /**
                             * @example draft
                             * @enum {string}
                             */
                            state: "draft" | "submitted" | "returned" | "confirmed" | "live" | "revoked" | "expired";
                            /** @example भजन संध्या */
                            title: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    createInvitation: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "spaceId": "00000000-0000-4000-8000-000000000001",
                 *       "title": "भजन संध्या",
                 *       "startsAt": "2027-01-16T17:00:00+05:30",
                 *       "bookingReference": "DEMO-REF",
                 *       "mode": "private",
                 *       "endsAt": "2027-01-16T18:00:00+05:30"
                 *     }
                 */
                "application/json": {
                    /** @example DEMO-REF */
                    bookingReference: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T18:00:00+05:30
                     */
                    endsAt?: string;
                    /** @example सादर आमंत्रण */
                    message?: string;
                    /**
                     * @example private
                     * @enum {string}
                     */
                    mode: "private" | "link" | "public" | "venue";
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    spaceId: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T17:00:00+05:30
                     */
                    startsAt: string;
                    /** @example भजन संध्या */
                    title: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "generation": 1,
                     *       "mode": "private",
                     *       "state": "draft",
                     *       "spaceId": "00000000-0000-4000-8000-000000000001",
                     *       "startsAt": "2027-01-16T17:00:00+05:30",
                     *       "title": "भजन संध्या"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /** @example 1 */
                        generation: number;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /**
                         * @example private
                         * @enum {string}
                         */
                        mode: "private" | "link" | "public" | "venue";
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        spaceId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt: string;
                        /**
                         * @example draft
                         * @enum {string}
                         */
                        state: "draft" | "submitted" | "returned" | "confirmed" | "live" | "revoked" | "expired";
                        /** @example भजन संध्या */
                        title: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    openInvitation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "invitation": {
                     *         "id": "00000000-0000-4000-8000-000000000001",
                     *         "generation": 1,
                     *         "mode": "private",
                     *         "state": "draft",
                     *         "spaceId": "00000000-0000-4000-8000-000000000001",
                     *         "startsAt": "2027-01-16T17:00:00+05:30",
                     *         "title": "भजन संध्या"
                     *       },
                     *       "accepted": 0,
                     *       "declined": 0,
                     *       "waiting": 0
                     *     }
                     */
                    "application/json": {
                        /** @example 0 */
                        accepted: number;
                        /** @example 0 */
                        declined: number;
                        invitation: {
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            endsAt?: string;
                            /** @example 1 */
                            generation: number;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /**
                             * @example private
                             * @enum {string}
                             */
                            mode: "private" | "link" | "public" | "venue";
                            /** @example समिति ने समय बदला है */
                            reason?: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            spaceId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            startsAt: string;
                            /**
                             * @example draft
                             * @enum {string}
                             */
                            state: "draft" | "submitted" | "returned" | "confirmed" | "live" | "revoked" | "expired";
                            /** @example भजन संध्या */
                            title: string;
                        };
                        /** @example सादर आमंत्रण */
                        message?: string;
                        /** @example 0 */
                        waiting: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    reviseInvitation: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "generation": 1,
                 *       "spaceId": "00000000-0000-4000-8000-000000000001",
                 *       "title": "भजन संध्या",
                 *       "startsAt": "2027-01-16T17:00:00+05:30",
                 *       "bookingReference": "DEMO-REF",
                 *       "mode": "private",
                 *       "endsAt": "2027-01-16T18:00:00+05:30"
                 *     }
                 */
                "application/json": {
                    /** @example DEMO-REF */
                    bookingReference: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T18:00:00+05:30
                     */
                    endsAt?: string;
                    /** @example 1 */
                    generation: number;
                    /** @example सादर आमंत्रण */
                    message?: string;
                    /**
                     * @example private
                     * @enum {string}
                     */
                    mode: "private" | "link" | "public" | "venue";
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    spaceId: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T17:00:00+05:30
                     */
                    startsAt: string;
                    /** @example भजन संध्या */
                    title: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "generation": 2,
                     *       "mode": "private",
                     *       "state": "draft",
                     *       "spaceId": "00000000-0000-4000-8000-000000000001",
                     *       "startsAt": "2027-01-16T17:00:00+05:30",
                     *       "title": "भजन संध्या"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /** @example 1 */
                        generation: number;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /**
                         * @example private
                         * @enum {string}
                         */
                        mode: "private" | "link" | "public" | "venue";
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        spaceId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt: string;
                        /**
                         * @example draft
                         * @enum {string}
                         */
                        state: "draft" | "submitted" | "returned" | "confirmed" | "live" | "revoked" | "expired";
                        /** @example भजन संध्या */
                        title: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    closeInvitation: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "generation": 1,
                 *       "confirm": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                    /** @example 1 */
                    generation: number;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listGuests: {
        parameters: {
            query: {
                cursor?: string;
                generation: number;
                limit?: number;
            };
            header?: never;
            path: {
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "accountId": "00000000-0000-4000-8000-000000000001",
                     *           "displayName": "Demo",
                     *           "maskedPhone": "******9999",
                     *           "decision": "pending"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            accountId: string;
                            /**
                             * @example pending
                             * @enum {string}
                             */
                            decision: "pending" | "approved" | "denied" | "revoked";
                            /** @example Demo */
                            displayName: string;
                            /** @example अयोध्या */
                            maskedPhone: string;
                            /** @example false */
                            response?: boolean;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    decideGuest: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                accountId: string;
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "generation": 1,
                 *       "decision": "approve"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example approve
                     * @enum {string}
                     */
                    decision: "approve" | "deny" | "revoke" | "reopen";
                    /** @example 1 */
                    generation: number;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accountId": "00000000-0000-4000-8000-000000000001",
                     *       "displayName": "Demo",
                     *       "maskedPhone": "******9999",
                     *       "decision": "approved"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        accountId: string;
                        /**
                         * @example pending
                         * @enum {string}
                         */
                        decision: "pending" | "approved" | "denied" | "revoked";
                        /** @example Demo */
                        displayName: string;
                        /** @example अयोध्या */
                        maskedPhone: string;
                        /** @example false */
                        response?: boolean;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    manageLink: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "generation": 1,
                 *       "action": "issue",
                 *       "confirm": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example issue
                     * @enum {string}
                     */
                    action: "issue" | "rotate" | "revoke";
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                    /** @example 1 */
                    generation: number;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "generation": 1,
                     *       "inviteSecret": "demo-only-opaque-secret-never-use"
                     *     }
                     */
                    "application/json": {
                        /** @example 1 */
                        generation: number;
                        /** @example demo-only-opaque-secret-never-use */
                        inviteSecret?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    submitVenueCheck: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token"?: string;
            };
            path: {
                inviteId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "generation": 1,
                 *       "confirm": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    forwardingAccepted?: true;
                    /** @example 1 */
                    generation: number;
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    publicConsent?: true;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "generation": 1,
                     *       "mode": "private",
                     *       "state": "submitted",
                     *       "spaceId": "00000000-0000-4000-8000-000000000001",
                     *       "startsAt": "2027-01-16T17:00:00+05:30",
                     *       "title": "भजन संध्या"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /** @example 1 */
                        generation: number;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /**
                         * @example private
                         * @enum {string}
                         */
                        mode: "private" | "link" | "public" | "venue";
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        spaceId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt: string;
                        /**
                         * @example draft
                         * @enum {string}
                         */
                        state: "draft" | "submitted" | "returned" | "confirmed" | "live" | "revoked" | "expired";
                        /** @example भजन संध्या */
                        title: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listDistricts: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
                q?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "name": "अयोध्या"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /** @example अयोध्या */
                            name: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listLocalities: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                districtId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "name": "अयोध्या"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /** @example अयोध्या */
                            name: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listEvents: {
        parameters: {
            query: {
                categories?: string[];
                cursor?: string;
                date?: string;
                districtId: string;
                limit?: number;
                localityId?: string;
                templeIds?: string[];
                upcoming?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "publicId": "A100",
                     *           "templeId": "00000000-0000-4000-8000-000000000001",
                     *           "templeName": "अयोध्या",
                     *           "version": 1,
                     *           "state": "confirmed",
                     *           "title": "भजन संध्या",
                     *           "venue": "मुख्य प्रांगण",
                     *           "category": "अयोध्या",
                     *           "localDay": "2027-01-16",
                     *           "source": "अयोध्या",
                     *           "confirmedAt": "2027-01-16T17:00:00+05:30",
                     *           "shareUrl": "https://hindughar.com/e/A100"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /** @example अयोध्या */
                            category: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            confirmedAt: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            endsAt?: string;
                            /**
                             * Format: date
                             * @example 2027-01-16
                             */
                            localDay: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            previousStart?: string;
                            /** @example A100 */
                            publicId: string;
                            /** @example समिति ने समय बदला है */
                            reason?: string;
                            /**
                             * Format: uri
                             * @example https://hindughar.com/e/A100
                             */
                            shareUrl: string;
                            /** @example अयोध्या */
                            source: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            startsAt?: string;
                            /**
                             * @example confirmed
                             * @enum {string}
                             */
                            state: "confirmed" | "changed" | "cancelled";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            templeId: string;
                            /** @example अयोध्या */
                            templeName: string;
                            /** @example भजन संध्या */
                            title: string;
                            /** @example मुख्य प्रांगण */
                            venue: string;
                            /** @example 1 */
                            version: number;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    getEvent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                publicId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "publicId": "A100",
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "templeName": "अयोध्या",
                     *       "version": 1,
                     *       "state": "confirmed",
                     *       "title": "भजन संध्या",
                     *       "venue": "मुख्य प्रांगण",
                     *       "category": "अयोध्या",
                     *       "localDay": "2027-01-16",
                     *       "source": "अयोध्या",
                     *       "confirmedAt": "2027-01-15T10:00:00+05:30",
                     *       "shareUrl": "https://hindughar.com/e/A100"
                     *     }
                     */
                    "application/json": {
                        /** @example अयोध्या */
                        category: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        confirmedAt: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        endsAt?: string;
                        /**
                         * Format: date
                         * @example 2027-01-16
                         */
                        localDay: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        previousStart?: string;
                        /** @example A100 */
                        publicId: string;
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: uri
                         * @example https://hindughar.com/e/A100
                         */
                        shareUrl: string;
                        /** @example अयोध्या */
                        source: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        startsAt?: string;
                        /**
                         * @example confirmed
                         * @enum {string}
                         */
                        state: "confirmed" | "changed" | "cancelled";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example अयोध्या */
                        templeName: string;
                        /** @example भजन संध्या */
                        title: string;
                        /** @example मुख्य प्रांगण */
                        venue: string;
                        /** @example 1 */
                        version: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    reportIssue: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "category": "time",
                 *       "details": "समिति ने समय बदला है",
                 *       "publicId": "A100",
                 *       "observedVersion": 1
                 *     }
                 */
                "application/json": {
                    /**
                     * @example time
                     * @enum {string}
                     */
                    category: "time" | "place" | "other";
                    /** @example समिति ने समय बदला है */
                    details: string;
                    /** @example 1 */
                    observedVersion?: number;
                    /** @example A100 */
                    publicId?: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    templeId?: string;
                } & (unknown | unknown);
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "caseId": "00000000-0000-4000-8000-000000000001",
                     *       "status": "received"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        caseId: string;
                        /**
                         * @example received
                         * @enum {string}
                         */
                        status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    suggestTemple: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "districtId": "00000000-0000-4000-8000-000000000001",
                 *       "name": "अयोध्या",
                 *       "locality": "अयोध्या"
                 *     }
                 */
                "application/json": {
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    districtId: string;
                    /** @example demo-evidence-key */
                    landmark?: string;
                    /** @example अयोध्या */
                    locality: string;
                    /** @example अयोध्या */
                    name: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "caseId": "00000000-0000-4000-8000-000000000001",
                     *       "status": "received"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        caseId: string;
                        /**
                         * @example received
                         * @enum {string}
                         */
                        status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    contactSupport: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "category": "general",
                 *       "details": "समिति ने समय बदला है"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example general
                     * @enum {string}
                     */
                    category: "general" | "privacy" | "safety";
                    /** @example समिति ने समय बदला है */
                    details: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "caseId": "00000000-0000-4000-8000-000000000001",
                     *       "status": "received"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        caseId: string;
                        /**
                         * @example received
                         * @enum {string}
                         */
                        status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    searchTemples: {
        parameters: {
            query: {
                cursor?: string;
                districtId: string;
                limit?: number;
                localityId?: string;
                q?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "name": "अयोध्या",
                     *           "localityId": "00000000-0000-4000-8000-000000000001",
                     *           "districtId": "00000000-0000-4000-8000-000000000001",
                     *           "verified": false
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            checkedAt?: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            districtId: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /** @example अयोध्या */
                            landmark?: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            localityId: string;
                            /** @example अयोध्या */
                            name: string;
                            /** @example सादर आमंत्रण */
                            timings?: string;
                            /** @example false */
                            verified: boolean;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    getTemple: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "name": "अयोध्या",
                     *       "localityId": "00000000-0000-4000-8000-000000000001",
                     *       "districtId": "00000000-0000-4000-8000-000000000001",
                     *       "verified": false
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        checkedAt?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        districtId: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /** @example अयोध्या */
                        landmark?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        localityId: string;
                        /** @example अयोध्या */
                        name: string;
                        /** @example सादर आमंत्रण */
                        timings?: string;
                        /** @example false */
                        verified: boolean;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    staffAudit: {
        parameters: {
            query: {
                cursor?: string;
                districtId: string;
                limit?: number;
                subjectId?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "1",
                     *           "action": "अयोध्या",
                     *           "reasonCode": "अयोध्या",
                     *           "at": "2027-01-16T17:00:00+05:30",
                     *           "subjectId": "00000000-0000-4000-8000-000000000001"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /** @example अयोध्या */
                            action: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            at: string;
                            /** @example 1 */
                            id: string;
                            /** @example अयोध्या */
                            reasonCode: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            subjectId: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    staffCases: {
        parameters: {
            query: {
                cursor?: string;
                districtId: string;
                kind?: "suggestion" | "report" | "duplicate" | "support" | "privacy" | "removal" | "safety";
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "caseId": "00000000-0000-4000-8000-000000000001",
                     *           "kind": "report",
                     *           "status": "received",
                     *           "createdAt": "2027-01-16T17:00:00+05:30"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            caseId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            createdAt: string;
                            /**
                             * @example report
                             * @enum {string}
                             */
                            kind: "report" | "suggestion" | "support" | "privacy" | "duplicate" | "removal" | "safety";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            ownerId?: string;
                            /**
                             * @example received
                             * @enum {string}
                             */
                            status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            subjectId?: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    caseDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                caseId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "case": {
                     *         "caseId": "00000000-0000-4000-8000-000000000001",
                     *         "kind": "report",
                     *         "status": "received",
                     *         "createdAt": "2027-01-16T17:00:00+05:30"
                     *       },
                     *       "redactedSummary": "सादर आमंत्रण"
                     *     }
                     */
                    "application/json": {
                        case: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            caseId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T17:00:00+05:30
                             */
                            createdAt: string;
                            /**
                             * @example report
                             * @enum {string}
                             */
                            kind: "report" | "suggestion" | "support" | "privacy" | "duplicate" | "removal" | "safety";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            ownerId?: string;
                            /**
                             * @example received
                             * @enum {string}
                             */
                            status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            subjectId?: string;
                        };
                        /** @example सादर आमंत्रण */
                        redactedSummary: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    resolveCase: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path: {
                caseId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "action": "assign",
                 *       "reason": "समिति ने समय बदला है"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example assign
                     * @enum {string}
                     */
                    action: "assign" | "withhold" | "freeze" | "restore" | "resolve" | "dismiss";
                    /** @example समिति ने समय बदला है */
                    reason: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "caseId": "00000000-0000-4000-8000-000000000001",
                     *       "kind": "report",
                     *       "status": "assigned",
                     *       "createdAt": "2027-01-16T17:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        caseId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        createdAt: string;
                        /**
                         * @example report
                         * @enum {string}
                         */
                        kind: "report" | "suggestion" | "support" | "privacy" | "duplicate" | "removal" | "safety";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        ownerId?: string;
                        /**
                         * @example received
                         * @enum {string}
                         */
                        status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        subjectId?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    reviewDuplicate: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path: {
                caseId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "canonicalId": "00000000-0000-4000-8000-000000000001",
                 *       "duplicateId": "00000000-0000-4000-8000-000000000002",
                 *       "action": "propose",
                 *       "reason": "समिति ने समय बदला है"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example propose
                     * @enum {string}
                     */
                    action: "propose" | "confirm" | "reject";
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    canonicalId: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    duplicateId: string;
                    /** @example समिति ने समय बदला है */
                    reason: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "caseId": "00000000-0000-4000-8000-000000000001",
                     *       "kind": "report",
                     *       "status": "received",
                     *       "createdAt": "2027-01-16T17:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        caseId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        createdAt: string;
                        /**
                         * @example report
                         * @enum {string}
                         */
                        kind: "report" | "suggestion" | "support" | "privacy" | "duplicate" | "removal" | "safety";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        ownerId?: string;
                        /**
                         * @example received
                         * @enum {string}
                         */
                        status: "received" | "assigned" | "escalated" | "resolved" | "dismissed";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        subjectId?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listClaims: {
        parameters: {
            query: {
                cursor?: string;
                districtId: string;
                limit?: number;
                status?: "pending" | "returned" | "approved" | "rejected" | "frozen";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "templeId": "00000000-0000-4000-8000-000000000001",
                     *           "trustName": "Demo trust",
                     *           "status": "pending"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /** @example समिति ने समय बदला है */
                            reason?: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            recheckAt?: string;
                            /**
                             * @example pending
                             * @enum {string}
                             */
                            status: "pending" | "returned" | "approved" | "rejected" | "frozen";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            templeId: string;
                            /** @example Demo trust */
                            trustName: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    reviewClaim: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                claimId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "claim": {
                     *         "id": "00000000-0000-4000-8000-000000000001",
                     *         "templeId": "00000000-0000-4000-8000-000000000001",
                     *         "trustName": "Demo trust",
                     *         "status": "pending"
                     *       },
                     *       "backupAccountId": "00000000-0000-4000-8000-000000000001",
                     *       "evidenceRef": "demo-evidence-key"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        backupAccountId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        callbackAt?: string;
                        claim: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /** @example समिति ने समय बदला है */
                            reason?: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            recheckAt?: string;
                            /**
                             * @example pending
                             * @enum {string}
                             */
                            status: "pending" | "returned" | "approved" | "rejected" | "frozen";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            templeId: string;
                            /** @example Demo trust */
                            trustName: string;
                        };
                        /** @example demo-evidence-key */
                        evidenceRef: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    decideClaim: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path: {
                claimId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "decision": "approve",
                 *       "reason": "समिति ने समय बदला है",
                 *       "callbackVerified": true,
                 *       "recheckAt": "2027-12-31T00:00:00Z"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    callbackVerified?: true;
                    /**
                     * @example approve
                     * @enum {string}
                     */
                    decision: "approve" | "return" | "reject" | "freeze" | "reinstate";
                    /** @example समिति ने समय बदला है */
                    reason: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T18:00:00+05:30
                     */
                    recheckAt?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "templeId": "00000000-0000-4000-8000-000000000001",
                     *       "trustName": "Demo trust",
                     *       "status": "approved"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /** @example समिति ने समय बदला है */
                        reason?: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        recheckAt?: string;
                        /**
                         * @example pending
                         * @enum {string}
                         */
                        status: "pending" | "returned" | "approved" | "rejected" | "frozen";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        templeId: string;
                        /** @example Demo trust */
                        trustName: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    staffLogin: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "identityAssertion": "demo-endpoint"
                 *     }
                 */
                "application/json": {
                    /** @example demo-endpoint */
                    identityAssertion: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    /** @description Browser session only. Secure, HttpOnly, host-only. */
                    "Set-Cookie"?: string;
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "expiresAt": "2027-01-16T18:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        expiresAt: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    staffLogout: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    pilotMetrics: {
        parameters: {
            query: {
                districtId: string;
                from: string;
                to: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "suppressed": true
                     *     }
                     */
                    "application/json": {
                        /** @example 0 */
                        actual?: number;
                        /** @example 0 */
                        eligible?: number;
                        /** @example 15 */
                        gainPoints?: number;
                        /** @example 0 */
                        listed?: number;
                        /** @example 0 */
                        matched?: number;
                        /** @example 0 */
                        repeat?: number;
                        /** @example false */
                        suppressed: boolean;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    staffOverview: {
        parameters: {
            query: {
                districtId: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "pendingClaims": 0,
                     *       "openCases": 0
                     *     }
                     */
                    "application/json": {
                        /** @example 0 */
                        openCases: number;
                        /** @example 0 */
                        pendingClaims: number;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listStaffScopes: {
        parameters: {
            query: {
                cursor?: string;
                districtId: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "staffId": "00000000-0000-4000-8000-000000000001",
                     *           "districtId": "00000000-0000-4000-8000-000000000001",
                     *           "role": "reviewer",
                     *           "expiresAt": "2027-01-16T18:00:00+05:30"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            districtId: string;
                            /**
                             * Format: date-time
                             * @example 2027-01-16T18:00:00+05:30
                             */
                            expiresAt: string;
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /**
                             * @example reviewer
                             * @enum {string}
                             */
                            role: "reviewer" | "admin" | "analyst" | "auditor";
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            staffId: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    grantStaffScope: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "staffId": "00000000-0000-4000-8000-000000000001",
                 *       "districtId": "00000000-0000-4000-8000-000000000001",
                 *       "role": "reviewer",
                 *       "expiresAt": "2027-01-16T18:00:00+05:30",
                 *       "reason": "समिति ने समय बदला है"
                 *     }
                 */
                "application/json": {
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    districtId: string;
                    /**
                     * Format: date-time
                     * @example 2027-01-16T18:00:00+05:30
                     */
                    expiresAt: string;
                    /** @example समिति ने समय बदला है */
                    reason: string;
                    /**
                     * @example reviewer
                     * @enum {string}
                     */
                    role: "reviewer" | "admin" | "analyst" | "auditor";
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    staffId: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "staffId": "00000000-0000-4000-8000-000000000001",
                     *       "districtId": "00000000-0000-4000-8000-000000000001",
                     *       "role": "reviewer",
                     *       "expiresAt": "2027-01-16T18:00:00+05:30"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        districtId: string;
                        /**
                         * Format: date-time
                         * @example 2027-01-16T18:00:00+05:30
                         */
                        expiresAt: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /**
                         * @example reviewer
                         * @enum {string}
                         */
                        role: "reviewer" | "admin" | "analyst" | "auditor";
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        staffId: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    revokeStaffScope: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path: {
                scopeId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "reason": "समिति ने समय बदला है",
                 *       "confirm": true
                 *     }
                 */
                "application/json": {
                    /**
                     * @example true
                     * @enum {boolean}
                     */
                    confirm: true;
                    /** @example समिति ने समय बदला है */
                    reason: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "accepted": true
                     *     }
                     */
                    "application/json": {
                        /**
                         * @example true
                         * @enum {boolean}
                         */
                        accepted: true;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    createTemple: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "districtId": "00000000-0000-4000-8000-000000000001",
                 *       "localityId": "00000000-0000-4000-8000-000000000001",
                 *       "name": "अयोध्या"
                 *     }
                 */
                "application/json": {
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    districtId: string;
                    /** @example अयोध्या */
                    landmark?: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    localityId: string;
                    /** @example अयोध्या */
                    name: string;
                    /**
                     * Format: uuid
                     * @example 00000000-0000-4000-8000-000000000001
                     */
                    suggestionId?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "status": "pending"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /**
                         * @example pending
                         * @enum {string}
                         */
                        status: "pending";
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    manageTemple: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "अयोध्या",
                 *       "aliases": [
                 *         "अयोध्या"
                 *       ],
                 *       "reason": "समिति ने समय बदला है"
                 *     }
                 */
                "application/json": {
                    /**
                     * @example [
                     *       "अयोध्या"
                     *     ]
                     */
                    aliases: string[];
                    /** @example अयोध्या */
                    landmark?: string;
                    /** @example अयोध्या */
                    name: string;
                    /** @example समिति ने समय बदला है */
                    reason: string;
                    /** @example सादर आमंत्रण */
                    timings?: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "name": "अयोध्या",
                     *       "localityId": "00000000-0000-4000-8000-000000000001",
                     *       "districtId": "00000000-0000-4000-8000-000000000001",
                     *       "verified": false
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: date-time
                         * @example 2027-01-16T17:00:00+05:30
                         */
                        checkedAt?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        districtId: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /** @example अयोध्या */
                        landmark?: string;
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        localityId: string;
                        /** @example अयोध्या */
                        name: string;
                        /** @example सादर आमंत्रण */
                        timings?: string;
                        /** @example false */
                        verified: boolean;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    createSpace: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
                /** @description Required for cookie-authenticated writes and staff sign-in. */
                "X-CSRF-Token": string;
            };
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "अयोध्या"
                 *     }
                 */
                "application/json": {
                    /** @example अयोध्या */
                    name: string;
                };
            };
        };
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": "00000000-0000-4000-8000-000000000001",
                     *       "name": "अयोध्या"
                     *     }
                     */
                    "application/json": {
                        /**
                         * Format: uuid
                         * @example 00000000-0000-4000-8000-000000000001
                         */
                        id: string;
                        /** @example अयोध्या */
                        name: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            409: components["responses"]["CONFLICT"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
    listSpaces: {
        parameters: {
            query?: {
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path: {
                templeId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Success */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "items": [
                     *         {
                     *           "id": "00000000-0000-4000-8000-000000000001",
                     *           "name": "अयोध्या"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        items: {
                            /**
                             * Format: uuid
                             * @example 00000000-0000-4000-8000-000000000001
                             */
                            id: string;
                            /** @example अयोध्या */
                            name: string;
                        }[];
                        /** @example opaque-page-token */
                        nextCursor?: string;
                    };
                };
            };
            400: components["responses"]["BAD_REQUEST"];
            401: components["responses"]["AUTH_REQUIRED"];
            403: components["responses"]["SCOPE_DENIED"];
            404: components["responses"]["UNAVAILABLE"];
            422: components["responses"]["VALIDATION_FAILED"];
            429: components["responses"]["RATE_LIMITED"];
            503: components["responses"]["TEMPORARY_FAILURE"];
        };
    };
}
