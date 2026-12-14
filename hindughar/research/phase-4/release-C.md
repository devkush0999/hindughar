# Release C · API handbook

[Shared rules](README.md) · [OpenAPI](openapi.json) · [Cases](test-cases.csv)

## listSpaces

**GET /temples/{templeId}/spaces** · account · F02

Offer named spaces without disclosing reservations.

Primary tables · spaces

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/temples/00000000-0000-4000-8000-000000000001/spaces",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "name": "अयोध्या"
      }
    ]
  }
}
```

Negative test · 404 Inactive temple

## listInvites

**GET /me/invitations** · account · F01

Own invitations only.

Primary tables · invitations invite_versions

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/me/invitations",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "generation": 1,
        "mode": "private",
        "state": "draft",
        "spaceId": "00000000-0000-4000-8000-000000000001",
        "startsAt": "2027-01-16T17:00:00+05:30",
        "title": "भजन संध्या"
      }
    ]
  }
}
```

Negative test · 401 Session expired

## createInvitation

**POST /me/invitations** · account · F02 F03 F04

Persist complete private draft on preview. Default client mode private.

Primary tables · invitations invite_versions

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | spaceId | Yes | string · uuid |
| JSON | title | Yes | string · length 1–100 |
| JSON | startsAt | Yes | string · date-time |
| JSON | endsAt | Conditional / optional | string · date-time |
| JSON | bookingReference | Yes | string · length 1–80 |
| JSON | mode | Yes | string · private / link / public / venue |
| JSON | message | Conditional / optional | string · length 1–500 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/me/invitations",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "spaceId": "00000000-0000-4000-8000-000000000001",
    "title": "भजन संध्या",
    "startsAt": "2027-01-16T17:00:00+05:30",
    "bookingReference": "DEMO-REF",
    "mode": "private",
    "endsAt": "2027-01-16T18:00:00+05:30"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "generation": 1,
    "mode": "private",
    "state": "draft",
    "spaceId": "00000000-0000-4000-8000-000000000001",
    "startsAt": "2027-01-16T17:00:00+05:30",
    "title": "भजन संध्या"
  }
}
```

Negative test · 422 Missing booking reference

## openInvitation

**GET /me/invitations/{inviteId}** · host · F04 F05 F06

Only host can inspect counts.

Primary tables · invitations invite_versions guests

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/me/invitations/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "invitation": {
      "id": "00000000-0000-4000-8000-000000000001",
      "generation": 1,
      "mode": "private",
      "state": "draft",
      "spaceId": "00000000-0000-4000-8000-000000000001",
      "startsAt": "2027-01-16T17:00:00+05:30",
      "title": "भजन संध्या"
    },
    "accepted": 0,
    "declined": 0,
    "waiting": 0
  }
}
```

Negative test · 404 Non-owner

## reviseInvitation

**PUT /me/invitations/{inviteId}** · host · F02 F03 F04

New generation. Retire former link, grants and public copy.

Primary tables · invitations invite_versions occurrences guests

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | generation | Yes | integer · range 1–2147483647 |
| JSON | spaceId | Yes | string · uuid |
| JSON | title | Yes | string · length 1–100 |
| JSON | startsAt | Yes | string · date-time |
| JSON | endsAt | Conditional / optional | string · date-time |
| JSON | bookingReference | Yes | string · length 1–80 |
| JSON | mode | Yes | string · private / link / public / venue |
| JSON | message | Conditional / optional | string · length 1–500 |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://hindughar.example.invalid/api/v1/me/invitations/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "generation": 1,
    "spaceId": "00000000-0000-4000-8000-000000000001",
    "title": "भजन संध्या",
    "startsAt": "2027-01-16T17:00:00+05:30",
    "bookingReference": "DEMO-REF",
    "mode": "private",
    "endsAt": "2027-01-16T18:00:00+05:30"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "generation": 2,
    "mode": "private",
    "state": "draft",
    "spaceId": "00000000-0000-4000-8000-000000000001",
    "startsAt": "2027-01-16T17:00:00+05:30",
    "title": "भजन संध्या"
  }
}
```

Negative test · 409 Old generation

## submitVenueCheck

**POST /me/invitations/{inviteId}/submit** · host · F04 F05

Require matching audience consent before review.

Primary tables · invite_versions invitations

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | generation | Yes | integer · range 1–2147483647 |
| JSON | confirm | Yes | boolean · true |
| JSON | publicConsent | Conditional / optional | boolean · true |
| JSON | forwardingAccepted | Conditional / optional | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/me/invitations/00000000-0000-4000-8000-000000000001/submit",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "generation": 1,
    "confirm": true
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "generation": 1,
    "mode": "private",
    "state": "submitted",
    "spaceId": "00000000-0000-4000-8000-000000000001",
    "startsAt": "2027-01-16T17:00:00+05:30",
    "title": "भजन संध्या"
  }
}
```

Negative test · 422 Missing public consent

## closeInvitation

**POST /me/invitations/{inviteId}/close** · host · F05 F06 F08

End sharing and withhold public copy. Offline booking stays separate.

Primary tables · invitations invite_versions occurrences guests

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | generation | Yes | integer · range 1–2147483647 |
| JSON | confirm | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/me/invitations/00000000-0000-4000-8000-000000000001/close",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "generation": 1,
    "confirm": true
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 409 Stale generation

## listVenueRequests

**GET /committee/temples/{templeId}/venue-requests** · venue · M02 M03

Only submitted venue requests. No host title or guest details.

Primary tables · spaces invite_versions

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/temples/00000000-0000-4000-8000-000000000001/venue-requests",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "generation": 1,
        "spaceId": "00000000-0000-4000-8000-000000000001",
        "startsAt": "2027-01-16T17:00:00+05:30",
        "bookingReference": "DEMO-REF"
      }
    ]
  }
}
```

Negative test · 403 Publisher lacks venue role

## decideVenue

**POST /committee/venue-requests/{inviteId}/decision** · venue · M03 F05

Known end required on confirmation. Return requires reason.

Primary tables · spaces invite_versions audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | generation | Yes | integer · range 1–2147483647 |
| JSON | decision | Yes | string · confirm / return |
| JSON | endsAt | Conditional / optional | string · date-time |
| JSON | reason | Conditional / optional | string · length 1–180 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/venue-requests/00000000-0000-4000-8000-000000000001/decision",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "generation": 1,
    "decision": "confirm",
    "endsAt": "2027-01-16T18:00:00+05:30"
  },
  "success": {
    "inviteId": "00000000-0000-4000-8000-000000000001",
    "state": "confirmed",
    "generation": 1
  }
}
```

Negative test · 409 Overlapping slot

## listPublicProposals

**GET /committee/temples/{templeId}/public-proposals** · publisher · M05

Only confirmed slots with explicit public consent.

Primary tables · invite_versions spaces

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/temples/00000000-0000-4000-8000-000000000001/public-proposals",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      "00000000-0000-4000-8000-000000000001"
    ]
  }
}
```

Negative test · 403 Wrong scope

## readPublicProposal

**GET /committee/public-proposals/{inviteId}** · publisher · M05

Only consented fields. No reference or private message.

Primary tables · invite_versions spaces

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/public-proposals/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "generation": 1,
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "startsAt": "2027-01-16T17:00:00+05:30",
    "endsAt": "2027-01-16T18:00:00+05:30"
  }
}
```

Negative test · 404 Consent withdrawn

## publishFamilyEvent

**POST /committee/public-proposals/{inviteId}/publish** · publisher · M05 F06

Publish exactly the consented copy with category family.

Primary tables · invite_versions occurrences revisions audit outbox

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | generation | Yes | integer · range 1–2147483647 |
| JSON | confirm | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/public-proposals/00000000-0000-4000-8000-000000000001/publish",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "generation": 1,
    "confirm": true
  },
  "success": {
    "publicId": "A100",
    "templeId": "00000000-0000-4000-8000-000000000001",
    "templeName": "अयोध्या",
    "version": 1,
    "state": "confirmed",
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "category": "अयोध्या",
    "localDay": "2027-01-16",
    "source": "अयोध्या",
    "confirmedAt": "2027-01-15T10:00:00+05:30",
    "shareUrl": "https://hindughar.com/e/A100"
  }
}
```

Negative test · 409 Changed or revoked consent

## manageLink

**POST /me/invitations/{inviteId}/link** · host · F06 F08

Issue only after approval. Return secret once. Rotation and revoke require fresh verification.

Primary tables · invite_versions invitations guests

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | generation | Yes | integer · range 1–2147483647 |
| JSON | action | Yes | string · issue / rotate / revoke |
| JSON | confirm | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/me/invitations/00000000-0000-4000-8000-000000000001/link",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "generation": 1,
    "action": "issue",
    "confirm": true
  },
  "success": {
    "generation": 1,
    "inviteSecret": "demo-only-opaque-secret-never-use"
  }
}
```

Negative test · 409 Venue-only or pending request

## listGuests

**GET /me/invitations/{inviteId}/guests** · host · F06 F07

Only current generation. Mask contact.

Primary tables · guests invitations

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |
| query | generation | Yes | integer · range 1–2147483647 |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/me/invitations/00000000-0000-4000-8000-000000000001/guests?generation=1",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "accountId": "00000000-0000-4000-8000-000000000001",
        "displayName": "Demo",
        "maskedPhone": "******9999",
        "decision": "pending"
      }
    ]
  }
}
```

Negative test · 404 Wrong host

## decideGuest

**POST /me/invitations/{inviteId}/guests/{accountId}/decision** · host · F07

Only valid transition. Revoke excludes prior response.

Primary tables · guests invite_versions

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | inviteId | Yes | string · uuid |
| path | accountId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | generation | Yes | integer · range 1–2147483647 |
| JSON | decision | Yes | string · approve / deny / revoke / reopen |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/me/invitations/00000000-0000-4000-8000-000000000001/guests/00000000-0000-4000-8000-000000000001/decision",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "generation": 1,
    "decision": "approve"
  },
  "success": {
    "accountId": "00000000-0000-4000-8000-000000000001",
    "displayName": "Demo",
    "maskedPhone": "******9999",
    "decision": "approved"
  }
}
```

Negative test · 409 Stale decision

## exchangeInvite

**POST /invites/exchange** · public · G01 G03

Validate active link and issue a short-lived opaque handle. Generic preview.

Primary tables · invite_versions invitations

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| JSON | secret | Yes | string · length 24–512 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/invites/exchange",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001"
  },
  "body": {
    "secret": "demo-only-opaque-secret-never-use"
  },
  "success": {
    "handle": "demo-only-opaque-secret-never-use",
    "expiresAt": "2027-01-16T18:00:00+05:30",
    "mode": "private"
  }
}
```

Negative test · 404 Invalid or revoked link

## linkPreview

**GET /invites/forwardable** · link · G02

Only acknowledged forwardable mode. No RSVP.

Primary tables · invite_versions

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/invites/forwardable",
  "headers": {
    "X-Invite-Handle": "<handle>"
  },
  "success": {
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "startsAt": "2027-01-16T17:00:00+05:30"
  }
}
```

Negative test · 404 Private invite

## requestGuestAccess

**POST /invites/access** · guest · G01

One verified requester per active generation.

Primary tables · invite_versions guests

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | displayName | Yes | string · length 1–60 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/invites/access",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>",
    "X-Invite-Handle": "<handle>"
  },
  "body": {
    "displayName": "Demo"
  },
  "success": {
    "status": "pending"
  }
}
```

Negative test · 409 Already denied

## guestStatus

**GET /invites/access** · guest · G01 G03

Only own decision. Revoked is unavailable.

Primary tables · guests invite_versions

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/invites/access",
  "headers": {
    "Authorization": "Bearer <access-token>",
    "X-Invite-Handle": "<handle>"
  },
  "success": {
    "status": "new"
  }
}
```

Negative test · 404 Expired

## readGuestCard

**GET /invites/current** · guest · G02 G03

Check live version, grant, expiry and current identity.

Primary tables · guests invite_versions spaces

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/invites/current",
  "headers": {
    "Authorization": "Bearer <access-token>",
    "X-Invite-Handle": "<handle>"
  },
  "success": {
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "startsAt": "2027-01-16T17:00:00+05:30"
  }
}
```

Negative test · 404 No current grant

## replyToInvite

**PUT /invites/current/me/reply** · guest · G02

Update one reply before start, recheck grant under lock.

Primary tables · guests invite_versions

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | attending | Yes | boolean |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://hindughar.example.invalid/api/v1/invites/current/me/reply",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>",
    "X-Invite-Handle": "<handle>"
  },
  "body": {
    "attending": false
  },
  "success": {
    "attending": false
  }
}
```

Negative test · 409 RSVP closed

## familyUpdates

**GET /me/family-updates** · account · N01 F07 G01

Compute from current requests and grants. No event name, venue or family details.

Primary tables · guests invitations invite_versions

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/me/family-updates",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "kind": "request",
        "inviteId": "00000000-0000-4000-8000-000000000001"
      }
    ]
  }
}
```

Negative test · 401 Signed out

