// Generated from research/phase-4/openapi.json by npm run api:generate.
export const routes = {
  "listDistricts": {
    "method": "GET",
    "path": "/public/districts",
    "actor": "public",
    "staff": false
  },
  "listLocalities": {
    "method": "GET",
    "path": "/public/districts/{districtId}/localities",
    "actor": "public",
    "staff": false
  },
  "searchTemples": {
    "method": "GET",
    "path": "/public/temples",
    "actor": "public",
    "staff": false
  },
  "getTemple": {
    "method": "GET",
    "path": "/public/temples/{templeId}",
    "actor": "public",
    "staff": false
  },
  "listEvents": {
    "method": "GET",
    "path": "/public/events",
    "actor": "public",
    "staff": false
  },
  "getEvent": {
    "method": "GET",
    "path": "/public/events/{publicId}",
    "actor": "public",
    "staff": false
  },
  "suggestTemple": {
    "method": "POST",
    "path": "/public/suggestions",
    "actor": "public",
    "staff": false
  },
  "reportIssue": {
    "method": "POST",
    "path": "/public/reports",
    "actor": "public",
    "staff": false
  },
  "contactSupport": {
    "method": "POST",
    "path": "/public/support",
    "actor": "public",
    "staff": false
  },
  "requestOtp": {
    "method": "POST",
    "path": "/auth/challenges",
    "actor": "public",
    "staff": false
  },
  "verifyOtp": {
    "method": "POST",
    "path": "/auth/verify",
    "actor": "public",
    "staff": false
  },
  "refreshSession": {
    "method": "POST",
    "path": "/auth/refresh",
    "actor": "public",
    "staff": false
  },
  "getProfile": {
    "method": "GET",
    "path": "/me",
    "actor": "account",
    "staff": false
  },
  "signOut": {
    "method": "POST",
    "path": "/auth/logout",
    "actor": "account",
    "staff": false
  },
  "requestDeletion": {
    "method": "POST",
    "path": "/me/deletion",
    "actor": "account",
    "staff": false
  },
  "staffLogin": {
    "method": "POST",
    "path": "/staff/login",
    "actor": "public",
    "staff": true
  },
  "staffLogout": {
    "method": "POST",
    "path": "/staff/logout",
    "actor": "staff",
    "staff": true
  },
  "staffOverview": {
    "method": "GET",
    "path": "/staff/overview",
    "actor": "staff",
    "staff": true
  },
  "listClaims": {
    "method": "GET",
    "path": "/staff/claims",
    "actor": "staff",
    "staff": true
  },
  "reviewClaim": {
    "method": "GET",
    "path": "/staff/claims/{claimId}",
    "actor": "staff",
    "staff": true
  },
  "decideClaim": {
    "method": "POST",
    "path": "/staff/claims/{claimId}/decisions",
    "actor": "staff",
    "staff": true
  },
  "staffCases": {
    "method": "GET",
    "path": "/staff/cases",
    "actor": "staff",
    "staff": true
  },
  "caseDetail": {
    "method": "GET",
    "path": "/staff/cases/{caseId}",
    "actor": "staff",
    "staff": true
  },
  "resolveCase": {
    "method": "POST",
    "path": "/staff/cases/{caseId}/decisions",
    "actor": "staff",
    "staff": true
  },
  "reviewDuplicate": {
    "method": "POST",
    "path": "/staff/cases/{caseId}/duplicate",
    "actor": "staff",
    "staff": true
  },
  "listStaffScopes": {
    "method": "GET",
    "path": "/staff/scopes",
    "actor": "staff",
    "staff": true
  },
  "grantStaffScope": {
    "method": "POST",
    "path": "/staff/scopes",
    "actor": "staff",
    "staff": true
  },
  "revokeStaffScope": {
    "method": "POST",
    "path": "/staff/scopes/{scopeId}/revoke",
    "actor": "staff",
    "staff": true
  },
  "staffAudit": {
    "method": "GET",
    "path": "/staff/audit",
    "actor": "staff",
    "staff": true
  },
  "submitClaim": {
    "method": "POST",
    "path": "/committee/claims",
    "actor": "account",
    "staff": false
  },
  "myClaims": {
    "method": "GET",
    "path": "/committee/claims",
    "actor": "account",
    "staff": false
  },
  "resubmitClaim": {
    "method": "PUT",
    "path": "/committee/claims/{claimId}",
    "actor": "account",
    "staff": false
  },
  "myAssignments": {
    "method": "GET",
    "path": "/committee/assignments",
    "actor": "account",
    "staff": false
  },
  "listDelegates": {
    "method": "GET",
    "path": "/committee/temples/{templeId}/delegates",
    "actor": "owner",
    "staff": false
  },
  "grantDelegate": {
    "method": "POST",
    "path": "/committee/temples/{templeId}/delegates",
    "actor": "owner",
    "staff": false
  },
  "acceptDelegate": {
    "method": "POST",
    "path": "/committee/assignments/{assignmentId}/accept",
    "actor": "account",
    "staff": false
  },
  "revokeDelegate": {
    "method": "POST",
    "path": "/committee/temples/{templeId}/delegates/{assignmentId}/revoke",
    "actor": "owner",
    "staff": false
  },
  "committeeHistory": {
    "method": "GET",
    "path": "/committee/temples/{templeId}/history",
    "actor": "committee",
    "staff": false
  },
  "committeeCases": {
    "method": "GET",
    "path": "/committee/temples/{templeId}/reports",
    "actor": "committee",
    "staff": false
  },
  "readReport": {
    "method": "GET",
    "path": "/committee/reports/{caseId}",
    "actor": "committee",
    "staff": false
  },
  "triageReport": {
    "method": "POST",
    "path": "/committee/reports/{caseId}/decisions",
    "actor": "committee",
    "staff": false
  },
  "listDrafts": {
    "method": "GET",
    "path": "/committee/temples/{templeId}/drafts",
    "actor": "editor",
    "staff": false
  },
  "createDraft": {
    "method": "POST",
    "path": "/committee/temples/{templeId}/drafts",
    "actor": "editor",
    "staff": false
  },
  "getDraft": {
    "method": "GET",
    "path": "/committee/drafts/{draftId}",
    "actor": "editor",
    "staff": false
  },
  "replaceDraft": {
    "method": "PUT",
    "path": "/committee/drafts/{draftId}",
    "actor": "editor",
    "staff": false
  },
  "publishDraft": {
    "method": "POST",
    "path": "/committee/drafts/{draftId}/publish",
    "actor": "publisher",
    "staff": false
  },
  "correctEvent": {
    "method": "POST",
    "path": "/committee/events/{publicId}/corrections",
    "actor": "publisher",
    "staff": false
  },
  "cancelEvent": {
    "method": "POST",
    "path": "/committee/events/{publicId}/cancellations",
    "actor": "publisher",
    "staff": false
  },
  "registerInstallation": {
    "method": "POST",
    "path": "/installations",
    "actor": "public",
    "staff": false
  },
  "updateEndpoint": {
    "method": "PUT",
    "path": "/installations/current/endpoint",
    "actor": "device",
    "staff": false
  },
  "getPreferences": {
    "method": "GET",
    "path": "/installations/current/preferences",
    "actor": "device",
    "staff": false
  },
  "setMute": {
    "method": "PUT",
    "path": "/installations/current/preferences",
    "actor": "device",
    "staff": false
  },
  "listFollows": {
    "method": "GET",
    "path": "/installations/current/follows",
    "actor": "device",
    "staff": false
  },
  "setFollow": {
    "method": "PUT",
    "path": "/installations/current/follows/{templeId}",
    "actor": "device",
    "staff": false
  },
  "unfollow": {
    "method": "DELETE",
    "path": "/installations/current/follows/{templeId}",
    "actor": "device",
    "staff": false
  },
  "listSaves": {
    "method": "GET",
    "path": "/installations/current/saves",
    "actor": "device",
    "staff": false
  },
  "setSave": {
    "method": "PUT",
    "path": "/installations/current/saves/{publicId}",
    "actor": "device",
    "staff": false
  },
  "removeSave": {
    "method": "DELETE",
    "path": "/installations/current/saves/{publicId}",
    "actor": "device",
    "staff": false
  },
  "listUpdates": {
    "method": "GET",
    "path": "/installations/current/updates",
    "actor": "device",
    "staff": false
  },
  "markRead": {
    "method": "PUT",
    "path": "/installations/current/updates/{deliveryId}",
    "actor": "device",
    "staff": false
  },
  "pilotMetrics": {
    "method": "GET",
    "path": "/staff/metrics",
    "actor": "staff",
    "staff": true
  },
  "listSpaces": {
    "method": "GET",
    "path": "/temples/{templeId}/spaces",
    "actor": "account",
    "staff": false
  },
  "listInvites": {
    "method": "GET",
    "path": "/me/invitations",
    "actor": "account",
    "staff": false
  },
  "createInvitation": {
    "method": "POST",
    "path": "/me/invitations",
    "actor": "account",
    "staff": false
  },
  "openInvitation": {
    "method": "GET",
    "path": "/me/invitations/{inviteId}",
    "actor": "host",
    "staff": false
  },
  "reviseInvitation": {
    "method": "PUT",
    "path": "/me/invitations/{inviteId}",
    "actor": "host",
    "staff": false
  },
  "submitVenueCheck": {
    "method": "POST",
    "path": "/me/invitations/{inviteId}/submit",
    "actor": "host",
    "staff": false
  },
  "closeInvitation": {
    "method": "POST",
    "path": "/me/invitations/{inviteId}/close",
    "actor": "host",
    "staff": false
  },
  "listVenueRequests": {
    "method": "GET",
    "path": "/committee/temples/{templeId}/venue-requests",
    "actor": "venue",
    "staff": false
  },
  "decideVenue": {
    "method": "POST",
    "path": "/committee/venue-requests/{inviteId}/decision",
    "actor": "venue",
    "staff": false
  },
  "listPublicProposals": {
    "method": "GET",
    "path": "/committee/temples/{templeId}/public-proposals",
    "actor": "publisher",
    "staff": false
  },
  "readPublicProposal": {
    "method": "GET",
    "path": "/committee/public-proposals/{inviteId}",
    "actor": "publisher",
    "staff": false
  },
  "publishFamilyEvent": {
    "method": "POST",
    "path": "/committee/public-proposals/{inviteId}/publish",
    "actor": "publisher",
    "staff": false
  },
  "manageLink": {
    "method": "POST",
    "path": "/me/invitations/{inviteId}/link",
    "actor": "host",
    "staff": false
  },
  "listGuests": {
    "method": "GET",
    "path": "/me/invitations/{inviteId}/guests",
    "actor": "host",
    "staff": false
  },
  "decideGuest": {
    "method": "POST",
    "path": "/me/invitations/{inviteId}/guests/{accountId}/decision",
    "actor": "host",
    "staff": false
  },
  "exchangeInvite": {
    "method": "POST",
    "path": "/invites/exchange",
    "actor": "public",
    "staff": false
  },
  "linkPreview": {
    "method": "GET",
    "path": "/invites/forwardable",
    "actor": "link",
    "staff": false
  },
  "requestGuestAccess": {
    "method": "POST",
    "path": "/invites/access",
    "actor": "guest",
    "staff": false
  },
  "guestStatus": {
    "method": "GET",
    "path": "/invites/access",
    "actor": "guest",
    "staff": false
  },
  "readGuestCard": {
    "method": "GET",
    "path": "/invites/current",
    "actor": "guest",
    "staff": false
  },
  "replyToInvite": {
    "method": "PUT",
    "path": "/invites/current/me/reply",
    "actor": "guest",
    "staff": false
  },
  "createTemple": {
    "method": "POST",
    "path": "/staff/temples",
    "actor": "staff",
    "staff": true
  },
  "manageTemple": {
    "method": "PUT",
    "path": "/staff/temples/{templeId}",
    "actor": "staff",
    "staff": true
  },
  "createSpace": {
    "method": "POST",
    "path": "/staff/temples/{templeId}/spaces",
    "actor": "staff",
    "staff": true
  },
  "listPendingAssignments": {
    "method": "GET",
    "path": "/committee/assignments/pending",
    "actor": "account",
    "staff": false
  },
  "lookupDelegate": {
    "method": "POST",
    "path": "/committee/claims/{claimId}/delegate-lookup",
    "actor": "owner",
    "staff": false
  },
  "familyUpdates": {
    "method": "GET",
    "path": "/me/family-updates",
    "actor": "account",
    "staff": false
  }
} as const;
