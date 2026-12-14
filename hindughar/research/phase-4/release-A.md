# Release A · API handbook

[Shared rules](README.md) · [OpenAPI](openapi.json) · [Cases](test-cases.csv)

## listDistricts

**GET /public/districts** · public · L01

Expose enabled districts only.

Primary tables · districts

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | q | Conditional / optional | string · length 1–80 |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/public/districts",
  "headers": {},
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

Negative test · 422 Empty query supplied

## listLocalities

**GET /public/districts/{districtId}/localities** · public · L02

Only localities belonging to district.

Primary tables · districts localities

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | districtId | Yes | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/public/districts/00000000-0000-4000-8000-000000000001/localities",
  "headers": {},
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

Negative test · 404 Unsupported district

## searchTemples

**GET /public/temples** · public · H01 S01 C02

Normalized aliases, stable namesake results by locality then ID.

Primary tables · temples aliases localities

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | districtId | Yes | string · uuid |
| query | localityId | Conditional / optional | string · uuid |
| query | q | Conditional / optional | string · length 1–80 |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/public/temples?districtId=00000000-0000-4000-8000-000000000001",
  "headers": {},
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "name": "अयोध्या",
        "localityId": "00000000-0000-4000-8000-000000000001",
        "districtId": "00000000-0000-4000-8000-000000000001",
        "verified": false
      }
    ]
  }
}
```

Negative test · 422 Locality outside district

## getTemple

**GET /public/temples/{templeId}** · public · T01 T03

Dated timings and current verification status only.

Primary tables · temples localities claims

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/public/temples/00000000-0000-4000-8000-000000000001",
  "headers": {},
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "name": "अयोध्या",
    "localityId": "00000000-0000-4000-8000-000000000001",
    "districtId": "00000000-0000-4000-8000-000000000001",
    "verified": false
  }
}
```

Negative test · 404 Hidden record

## listEvents

**GET /public/events** · public · H01 C01 C02 T01

IST day. OR within each group. Upcoming excludes cancelled and elapsed. Unknown times separate.

Primary tables · occurrences revisions temples

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | districtId | Yes | string · uuid |
| query | localityId | Conditional / optional | string · uuid |
| query | date | Conditional / optional | string · date |
| query | templeIds | Conditional / optional | array · up to 50 string items |
| query | categories | Conditional / optional | array · up to 50 string items |
| query | upcoming | Conditional / optional | boolean |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/public/events?districtId=00000000-0000-4000-8000-000000000001",
  "headers": {},
  "success": {
    "items": [
      {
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
        "confirmedAt": "2027-01-16T17:00:00+05:30",
        "shareUrl": "https://hindughar.com/e/A100"
      }
    ]
  }
}
```

Negative test · 422 Invalid date

## getEvent

**GET /public/events/{publicId}** · public · E01 E02 E05 E08 N01

Current version. Cancellation stays visible. Refresh before sharing.

Primary tables · occurrences revisions temples

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | publicId | Yes | string · ^[A-Za-z0-9_-]+$ · length 1–80 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/public/events/A100",
  "headers": {},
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

Negative test · 404 Withheld event

## suggestTemple

**POST /public/suggestions** · public · S02 S03

Manual review only.

Primary tables · cases districts

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| JSON | districtId | Yes | string · uuid |
| JSON | name | Yes | string · length 1–100 |
| JSON | locality | Yes | string · length 1–100 |
| JSON | landmark | Conditional / optional | string · length 1–120 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/public/suggestions",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001"
  },
  "body": {
    "districtId": "00000000-0000-4000-8000-000000000001",
    "name": "अयोध्या",
    "locality": "अयोध्या"
  },
  "success": {
    "caseId": "00000000-0000-4000-8000-000000000001",
    "status": "received"
  }
}
```

Negative test · 422 Blank locality

## reportIssue

**POST /public/reports** · public · E06 E07 T01

Exactly one target. Event needs observed version. Never edit a notice.

Primary tables · cases occurrences revisions temples

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| JSON | category | Yes | string · time / place / other |
| JSON | details | Yes | string · length 1–180 |
| JSON | publicId | Conditional / optional | string · ^[A-Za-z0-9_-]+$ · length 1–80 |
| JSON | observedVersion | Conditional / optional | integer · range 1–2147483647 |
| JSON | templeId | Conditional / optional | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/public/reports",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001"
  },
  "body": {
    "category": "time",
    "details": "समिति ने समय बदला है",
    "publicId": "A100",
    "observedVersion": 1
  },
  "success": {
    "caseId": "00000000-0000-4000-8000-000000000001",
    "status": "received"
  }
}
```

Negative test · 422 Missing target

## contactSupport

**POST /public/support** · public · D03 E07

No event attachment. Escalate privacy cases to staff.

Primary tables · cases

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| JSON | category | Yes | string · general / privacy / safety |
| JSON | details | Yes | string · length 1–180 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/public/support",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001"
  },
  "body": {
    "category": "general",
    "details": "समिति ने समय बदला है"
  },
  "success": {
    "caseId": "00000000-0000-4000-8000-000000000001",
    "status": "received"
  }
}
```

Negative test · 422 Blank details

## requestOtp

**POST /auth/challenges** · public · A01 A02

Uniform response. Replacement closes previous challenge.

Primary tables · challenges

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | phone | Yes | string · ^\+91[6-9][0-9]{9}$ · length 13–13 |
| JSON | purpose | Yes | string · login / reauth |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/auth/challenges",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001"
  },
  "body": {
    "phone": "+919999999999",
    "purpose": "login"
  },
  "success": {
    "challengeId": "00000000-0000-4000-8000-000000000001",
    "expiresAt": "2027-01-16T18:00:00+05:30",
    "resendAfterSeconds": 60
  }
}
```

Negative test · 429 Resend within 60 seconds

## verifyOtp

**POST /auth/verify** · public · A02 P03

Consume once. Reauth requires existing session matching challenge at verification.

Primary tables · challenges accounts sessions

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | challengeId | Yes | string · uuid |
| JSON | code | Yes | string · ^[0-9]{6}$ · length 6–6 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/auth/verify",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001"
  },
  "body": {
    "challengeId": "00000000-0000-4000-8000-000000000001",
    "code": "000000"
  },
  "success": {
    "expiresAt": "2027-01-16T18:00:00+05:30",
    "accessToken": "demo-only-opaque-secret-never-use",
    "refreshToken": "demo-only-opaque-secret-never-use"
  }
}
```

Negative test · 422 Expired or wrong code

## refreshSession

**POST /auth/refresh** · public · P01

Native only. Rotate refresh credential.

Primary tables · sessions accounts

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| JSON | refreshToken | Yes | string · length 24–512 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/auth/refresh",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001"
  },
  "body": {
    "refreshToken": "demo-only-opaque-secret-never-use"
  },
  "success": {
    "expiresAt": "2027-01-16T18:00:00+05:30",
    "accessToken": "demo-only-opaque-secret-never-use",
    "refreshToken": "demo-only-opaque-secret-never-use"
  }
}
```

Negative test · 404 Invalid refresh credential

## getProfile

**GET /me** · account · D01 P01 P03

Return effective roles and masked number only.

Primary tables · accounts assignments

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/me",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "maskedPhone": "******9999",
    "roles": [
      "editor"
    ]
  }
}
```

Negative test · 401 Session expired

## signOut

**POST /auth/logout** · account · P03

Revoke current session. Clear local protected state.

Primary tables · sessions

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/auth/logout",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 401 Invalid session

## requestDeletion

**POST /me/deletion** · account · P03

Fresh reauth. Restrict account, end sessions and open transfer review.

Primary tables · accounts cases invitations sessions

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | confirm | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/me/deletion",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "confirm": true
  },
  "success": {
    "caseId": "00000000-0000-4000-8000-000000000001",
    "status": "received"
  }
}
```

Negative test · 403 Reauthentication missing

## staffLogin

**POST /staff/login** · public · W01

Exchange external work identity assertion with MFA proof for host-only session.

Primary tables · staff sessions staff_scopes

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |
| JSON | identityAssertion | Yes | string · length 1–4096 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/login",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use"
  },
  "body": {
    "identityAssertion": "demo-endpoint"
  },
  "success": {
    "expiresAt": "2027-01-16T18:00:00+05:30"
  }
}
```

Negative test · 404 Unverified work identity

## staffLogout

**POST /staff/logout** · staff · W01

End staff session.

Primary tables · sessions

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/logout",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use",
    "Cookie": "hg_staff=<session>"
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 401 Expired session

## staffOverview

**GET /staff/overview** · staff · W02

Scope counts to reviewer district.

Primary tables · cases claims staff_scopes

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | districtId | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/overview?districtId=00000000-0000-4000-8000-000000000001",
  "headers": {
    "Cookie": "hg_staff=<session>"
  },
  "success": {
    "pendingClaims": 0,
    "openCases": 0
  }
}
```

Negative test · 403 Wrong district

## listClaims

**GET /staff/claims** · staff · W03

Only assigned claims.

Primary tables · claims temples

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | districtId | Yes | string · uuid |
| query | status | Conditional / optional | string · pending / returned / approved / rejected / frozen |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/claims?districtId=00000000-0000-4000-8000-000000000001",
  "headers": {
    "Cookie": "hg_staff=<session>"
  },
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "templeId": "00000000-0000-4000-8000-000000000001",
        "trustName": "Demo trust",
        "status": "pending"
      }
    ]
  }
}
```

Negative test · 403 Out of scope

## reviewClaim

**GET /staff/claims/{claimId}** · staff · W04

Reviewer gets restricted reference only.

Primary tables · claims accounts

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | claimId | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/claims/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Cookie": "hg_staff=<session>"
  },
  "success": {
    "claim": {
      "id": "00000000-0000-4000-8000-000000000001",
      "templeId": "00000000-0000-4000-8000-000000000001",
      "trustName": "Demo trust",
      "status": "pending"
    },
    "backupAccountId": "00000000-0000-4000-8000-000000000001",
    "evidenceRef": "demo-evidence-key"
  }
}
```

Negative test · 404 Inaccessible claim

## decideClaim

**POST /staff/claims/{claimId}/decisions** · staff · W04

Independent callback, expiry, distinct backup and no self-approval.

Primary tables · claims assignments temples audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | claimId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |
| JSON | decision | Yes | string · approve / return / reject / freeze / reinstate |
| JSON | callbackVerified | Conditional / optional | boolean · true |
| JSON | recheckAt | Conditional / optional | string · date-time |
| JSON | reason | Yes | string · length 1–180 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/claims/00000000-0000-4000-8000-000000000001/decisions",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use",
    "Cookie": "hg_staff=<session>"
  },
  "body": {
    "decision": "approve",
    "reason": "समिति ने समय बदला है",
    "callbackVerified": true,
    "recheckAt": "2027-12-31T00:00:00Z"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "templeId": "00000000-0000-4000-8000-000000000001",
    "trustName": "Demo trust",
    "status": "approved"
  }
}
```

Negative test · 409 Claim already decided

## staffCases

**GET /staff/cases** · staff · W02 W03 W05 W06

Filter by district and assigned scope.

Primary tables · cases

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | districtId | Yes | string · uuid |
| query | kind | Conditional / optional | string · suggestion / report / duplicate / support / privacy / removal / safety |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/cases?districtId=00000000-0000-4000-8000-000000000001",
  "headers": {
    "Cookie": "hg_staff=<session>"
  },
  "success": {
    "items": [
      {
        "caseId": "00000000-0000-4000-8000-000000000001",
        "kind": "report",
        "status": "received",
        "createdAt": "2027-01-16T17:00:00+05:30"
      }
    ]
  }
}
```

Negative test · 403 Outside assignment

## caseDetail

**GET /staff/cases/{caseId}** · staff · W05 W06

No raw guest list, proof or OTP.

Primary tables · cases

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | caseId | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/cases/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Cookie": "hg_staff=<session>"
  },
  "success": {
    "case": {
      "caseId": "00000000-0000-4000-8000-000000000001",
      "kind": "report",
      "status": "received",
      "createdAt": "2027-01-16T17:00:00+05:30"
    },
    "redactedSummary": "सादर आमंत्रण"
  }
}
```

Negative test · 404 Unassigned case

## resolveCase

**POST /staff/cases/{caseId}/decisions** · staff · W05

Resolve target from case. Recheck consent and authority before restore.

Primary tables · cases occurrences temples audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | caseId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |
| JSON | action | Yes | string · assign / withhold / freeze / restore / resolve / dismiss |
| JSON | reason | Yes | string · length 1–180 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/cases/00000000-0000-4000-8000-000000000001/decisions",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use",
    "Cookie": "hg_staff=<session>"
  },
  "body": {
    "action": "assign",
    "reason": "समिति ने समय बदला है"
  },
  "success": {
    "caseId": "00000000-0000-4000-8000-000000000001",
    "kind": "report",
    "status": "assigned",
    "createdAt": "2027-01-16T17:00:00+05:30"
  }
}
```

Negative test · 409 Cancellation cannot be reversed

## reviewDuplicate

**POST /staff/cases/{caseId}/duplicate** · staff · W06

Two distinct reviewers. Records decision only. Manual link reconciliation before merge.

Primary tables · cases temples audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | caseId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |
| JSON | canonicalId | Yes | string · uuid |
| JSON | duplicateId | Yes | string · uuid |
| JSON | action | Yes | string · propose / confirm / reject |
| JSON | reason | Yes | string · length 1–180 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/cases/00000000-0000-4000-8000-000000000001/duplicate",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use",
    "Cookie": "hg_staff=<session>"
  },
  "body": {
    "canonicalId": "00000000-0000-4000-8000-000000000001",
    "duplicateId": "00000000-0000-4000-8000-000000000002",
    "action": "propose",
    "reason": "समिति ने समय बदला है"
  },
  "success": {
    "caseId": "00000000-0000-4000-8000-000000000001",
    "kind": "report",
    "status": "received",
    "createdAt": "2027-01-16T17:00:00+05:30"
  }
}
```

Negative test · 403 Same reviewer confirms

## listStaffScopes

**GET /staff/scopes** · staff · W07

Admin only.

Primary tables · staff_scopes

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | districtId | Yes | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/scopes?districtId=00000000-0000-4000-8000-000000000001",
  "headers": {
    "Cookie": "hg_staff=<session>"
  },
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "staffId": "00000000-0000-4000-8000-000000000001",
        "districtId": "00000000-0000-4000-8000-000000000001",
        "role": "reviewer",
        "expiresAt": "2027-01-16T18:00:00+05:30"
      }
    ]
  }
}
```

Negative test · 403 Analyst attempts grant listing

## grantStaffScope

**POST /staff/scopes** · staff · W07

Existing staff only. Fresh MFA and no self elevation.

Primary tables · staff staff_scopes audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |
| JSON | staffId | Yes | string · uuid |
| JSON | districtId | Yes | string · uuid |
| JSON | role | Yes | string · reviewer / admin / analyst / auditor |
| JSON | expiresAt | Yes | string · date-time |
| JSON | reason | Yes | string · length 1–180 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/scopes",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use",
    "Cookie": "hg_staff=<session>"
  },
  "body": {
    "staffId": "00000000-0000-4000-8000-000000000001",
    "districtId": "00000000-0000-4000-8000-000000000001",
    "role": "reviewer",
    "expiresAt": "2027-01-16T18:00:00+05:30",
    "reason": "समिति ने समय बदला है"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "staffId": "00000000-0000-4000-8000-000000000001",
    "districtId": "00000000-0000-4000-8000-000000000001",
    "role": "reviewer",
    "expiresAt": "2027-01-16T18:00:00+05:30"
  }
}
```

Negative test · 409 Active duplicate grant

## revokeStaffScope

**POST /staff/scopes/{scopeId}/revoke** · staff · W07

Lock district and retain an admin.

Primary tables · staff_scopes audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | scopeId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |
| JSON | reason | Yes | string · length 1–180 |
| JSON | confirm | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/scopes/00000000-0000-4000-8000-000000000001/revoke",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use",
    "Cookie": "hg_staff=<session>"
  },
  "body": {
    "reason": "समिति ने समय बदला है",
    "confirm": true
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 409 Last active admin

## staffAudit

**GET /staff/audit** · staff · W08

Auditor scope, redacted history.

Primary tables · audit staff_scopes

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | districtId | Yes | string · uuid |
| query | subjectId | Conditional / optional | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/audit?districtId=00000000-0000-4000-8000-000000000001",
  "headers": {
    "Cookie": "hg_staff=<session>"
  },
  "success": {
    "items": [
      {
        "id": "1",
        "action": "अयोध्या",
        "reasonCode": "अयोध्या",
        "at": "2027-01-16T17:00:00+05:30",
        "subjectId": "00000000-0000-4000-8000-000000000001"
      }
    ]
  }
}
```

Negative test · 403 Wrong role

## submitClaim

**POST /committee/claims** · account · M01

Resolve verified backup privately. Return neutral validation if ineligible.

Primary tables · claims accounts

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | templeId | Yes | string · uuid |
| JSON | trustName | Yes | string · length 1–120 |
| JSON | proofRef | Yes | string · length 1–120 |
| JSON | backupPhone | Yes | string · ^\+91[6-9][0-9]{9}$ · length 13–13 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/claims",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "templeId": "00000000-0000-4000-8000-000000000001",
    "trustName": "Demo trust",
    "proofRef": "demo-evidence-key",
    "backupPhone": "+919999999999"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "templeId": "00000000-0000-4000-8000-000000000001",
    "trustName": "Demo trust",
    "status": "pending"
  }
}
```

Negative test · 422 Applicant equals backup

## myClaims

**GET /committee/claims** · account · M01 M02

Own claims only.

Primary tables · claims assignments

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/claims",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "templeId": "00000000-0000-4000-8000-000000000001",
        "trustName": "Demo trust",
        "status": "pending"
      }
    ]
  }
}
```

Negative test · 401 Expired session

## resubmitClaim

**PUT /committee/claims/{claimId}** · account · M01

Only own returned claim.

Primary tables · claims

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | claimId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | trustName | Yes | string · length 1–120 |
| JSON | proofRef | Yes | string · length 1–120 |
| JSON | backupPhone | Yes | string · ^\+91[6-9][0-9]{9}$ · length 13–13 |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://hindughar.example.invalid/api/v1/committee/claims/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "trustName": "Demo trust",
    "proofRef": "demo-evidence-key",
    "backupPhone": "+919999999999"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "templeId": "00000000-0000-4000-8000-000000000001",
    "trustName": "Demo trust",
    "status": "pending"
  }
}
```

Negative test · 409 Claim already active

## myAssignments

**GET /committee/assignments** · account · M02 D01

Return accessible temple IDs.

Primary tables · assignments claims

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/assignments",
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

Negative test · 401 Missing session

## listDelegates

**GET /committee/temples/{templeId}/delegates** · owner · M10

Only current temple.

Primary tables · assignments

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/temples/00000000-0000-4000-8000-000000000001/delegates",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "accountId": "00000000-0000-4000-8000-000000000001",
        "role": "editor",
        "expiresAt": "2027-01-16T18:00:00+05:30"
      }
    ]
  }
}
```

Negative test · 403 Editor lacks owner rights

## grantDelegate

**POST /committee/temples/{templeId}/delegates** · owner · M10

Pending acceptance. Reauthenticate. No privilege escalation.

Primary tables · assignments claims audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | accountId | Yes | string · uuid |
| JSON | claimId | Yes | string · uuid |
| JSON | role | Yes | string · editor / publisher / owner / venue |
| JSON | expiresAt | Yes | string · date-time |
| JSON | reason | Yes | string · length 1–180 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/temples/00000000-0000-4000-8000-000000000001/delegates",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "accountId": "00000000-0000-4000-8000-000000000001",
    "claimId": "00000000-0000-4000-8000-000000000001",
    "role": "editor",
    "expiresAt": "2027-01-16T18:00:00+05:30",
    "reason": "समिति ने समय बदला है"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "accountId": "00000000-0000-4000-8000-000000000001",
    "role": "editor",
    "expiresAt": "2027-01-16T18:00:00+05:30"
  }
}
```

Negative test · 409 Existing assignment

## acceptDelegate

**POST /committee/assignments/{assignmentId}/accept** · account · M01 M10

Only intended delegate before expiry.

Primary tables · assignments audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | assignmentId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | confirm | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/assignments/00000000-0000-4000-8000-000000000001/accept",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "confirm": true
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 403 Wrong delegate

## revokeDelegate

**POST /committee/temples/{templeId}/delegates/{assignmentId}/revoke** · owner · M10

Reauthenticate and serialize ownership changes.

Primary tables · assignments audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| path | assignmentId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | reason | Yes | string · length 1–180 |
| JSON | confirm | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/temples/00000000-0000-4000-8000-000000000001/delegates/00000000-0000-4000-8000-000000000001/revoke",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "reason": "समिति ने समय बदला है",
    "confirm": true
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 409 Last active owner

## committeeHistory

**GET /committee/temples/{templeId}/history** · committee · M10

Redacted activity for own temple.

Primary tables · audit assignments

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/temples/00000000-0000-4000-8000-000000000001/history",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "id": "1",
        "action": "अयोध्या",
        "reasonCode": "अयोध्या",
        "at": "2027-01-16T17:00:00+05:30",
        "subjectId": "00000000-0000-4000-8000-000000000001"
      }
    ]
  }
}
```

Negative test · 403 Revoked role

## committeeCases

**GET /committee/temples/{templeId}/reports** · committee · M02 M09

Only scoped schedule cases.

Primary tables · cases occurrences

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/temples/00000000-0000-4000-8000-000000000001/reports",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "caseId": "00000000-0000-4000-8000-000000000001",
        "kind": "report",
        "status": "received",
        "createdAt": "2027-01-16T17:00:00+05:30"
      }
    ]
  }
}
```

Negative test · 403 Disputed authority

## readReport

**GET /committee/reports/{caseId}** · committee · M09

Redact personal content.

Primary tables · cases

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | caseId | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/reports/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "case": {
      "caseId": "00000000-0000-4000-8000-000000000001",
      "kind": "report",
      "status": "received",
      "createdAt": "2027-01-16T17:00:00+05:30"
    },
    "details": "समिति ने समय बदला है"
  }
}
```

Negative test · 404 Staff-only complaint

## triageReport

**POST /committee/reports/{caseId}/decisions** · committee · M09

Resolution references a verified correction. No implicit edit.

Primary tables · cases audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | caseId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | decision | Yes | string · resolve / dismiss / escalate |
| JSON | reason | Yes | string · length 1–180 |
| JSON | revision | Conditional / optional | integer · range 1–2147483647 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/reports/00000000-0000-4000-8000-000000000001/decisions",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "decision": "resolve",
    "reason": "समिति ने समय बदला है",
    "revision": 2
  },
  "success": {
    "caseId": "00000000-0000-4000-8000-000000000001",
    "kind": "report",
    "status": "resolved",
    "createdAt": "2027-01-16T17:00:00+05:30"
  }
}
```

Negative test · 409 Already closed

## listDrafts

**GET /committee/temples/{templeId}/drafts** · editor · M02 M04

Temple scope only.

Primary tables · drafts

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/temples/00000000-0000-4000-8000-000000000001/drafts",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "version": 1,
        "templeId": "00000000-0000-4000-8000-000000000001"
      }
    ]
  }
}
```

Negative test · 403 Out of scope

## createDraft

**POST /committee/temples/{templeId}/drafts** · editor · M04

Incomplete body allowed. No public output.

Primary tables · drafts

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | title | Conditional / optional | string · length 1–100 |
| JSON | venue | Conditional / optional | string · length 1–100 |
| JSON | category | Conditional / optional | string · length 1–100 |
| JSON | localDay | Conditional / optional | string · date |
| JSON | startsAt | Conditional / optional | string · date-time |
| JSON | endsAt | Conditional / optional | string · date-time |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/temples/00000000-0000-4000-8000-000000000001/drafts",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "category": "music",
    "localDay": "2027-01-16",
    "startsAt": "2027-01-16T17:00:00+05:30"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "version": 1,
    "templeId": "00000000-0000-4000-8000-000000000001",
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "category": "music",
    "localDay": "2027-01-16",
    "startsAt": "2027-01-16T17:00:00+05:30"
  }
}
```

Negative test · 403 Frozen scope

## getDraft

**GET /committee/drafts/{draftId}** · editor · M04 M05

Editor or assigned publisher.

Primary tables · drafts

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | draftId | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/drafts/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "version": 1,
    "templeId": "00000000-0000-4000-8000-000000000001"
  }
}
```

Negative test · 404 Draft outside scope

## replaceDraft

**PUT /committee/drafts/{draftId}** · editor · M04

Replace editable fields and increment revision.

Primary tables · drafts

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | draftId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | expectedRevision | Yes | integer · range 1–2147483647 |
| JSON | title | Conditional / optional | string · length 1–100 |
| JSON | venue | Conditional / optional | string · length 1–100 |
| JSON | category | Conditional / optional | string · length 1–100 |
| JSON | localDay | Conditional / optional | string · date |
| JSON | startsAt | Conditional / optional | string · date-time |
| JSON | endsAt | Conditional / optional | string · date-time |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://hindughar.example.invalid/api/v1/committee/drafts/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "expectedRevision": 1,
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "category": "music",
    "localDay": "2027-01-16",
    "startsAt": "2027-01-16T17:00:00+05:30"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "version": 2,
    "templeId": "00000000-0000-4000-8000-000000000001",
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "category": "music",
    "localDay": "2027-01-16",
    "startsAt": "2027-01-16T17:00:00+05:30"
  }
}
```

Negative test · 409 Stale draft

## publishDraft

**POST /committee/drafts/{draftId}/publish** · publisher · M05 M06

Validate complete draft. Explicit unknown time allowed. Source and actor server-derived.

Primary tables · drafts occurrences revisions outbox audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | draftId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | expectedRevision | Yes | integer · range 1–2147483647 |
| JSON | confirm | Yes | boolean · true |
| JSON | timePending | Yes | boolean |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/drafts/00000000-0000-4000-8000-000000000001/publish",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "expectedRevision": 1,
    "confirm": true,
    "timePending": false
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
    "shareUrl": "https://hindughar.com/e/A100",
    "startsAt": "2027-01-16T17:00:00+05:30"
  }
}
```

Negative test · 409 Already published with another key

## correctEvent

**POST /committee/events/{publicId}/corrections** · publisher · M07 M09

At least one material change. Old schedules invalidated on commit.

Primary tables · occurrences revisions outbox audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | publicId | Yes | string · ^[A-Za-z0-9_-]+$ · length 1–80 |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | expectedRevision | Yes | integer · range 1–2147483647 |
| JSON | startsAt | Conditional / optional | string · date-time |
| JSON | endsAt | Conditional / optional | string · date-time |
| JSON | venue | Conditional / optional | string · length 1–100 |
| JSON | localDay | Conditional / optional | string · date |
| JSON | timePending | Conditional / optional | boolean |
| JSON | reason | Yes | string · length 1–180 |
| JSON | confirm | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/events/A100/corrections",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "expectedRevision": 1,
    "reason": "समिति ने समय बदला है",
    "confirm": true,
    "startsAt": "2027-01-16T17:00:00+05:30"
  },
  "success": {
    "publicId": "A100",
    "templeId": "00000000-0000-4000-8000-000000000001",
    "templeName": "अयोध्या",
    "version": 2,
    "state": "changed",
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "category": "अयोध्या",
    "localDay": "2027-01-16",
    "source": "अयोध्या",
    "confirmedAt": "2027-01-15T10:00:00+05:30",
    "shareUrl": "https://hindughar.com/e/A100",
    "startsAt": "2027-01-16T17:00:00+05:30",
    "previousStart": "2027-01-16T18:00:00+05:30",
    "reason": "समिति ने समय बदला है"
  }
}
```

Negative test · 409 Stale revision

## cancelEvent

**POST /committee/events/{publicId}/cancellations** · publisher · M08 E08

Terminal cancellation, retain public URL.

Primary tables · occurrences revisions outbox audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | publicId | Yes | string · ^[A-Za-z0-9_-]+$ · length 1–80 |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | expectedRevision | Yes | integer · range 1–2147483647 |
| JSON | reason | Yes | string · length 1–180 |
| JSON | confirm | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/events/A100/cancellations",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "expectedRevision": 1,
    "reason": "समिति ने समय बदला है",
    "confirm": true
  },
  "success": {
    "publicId": "A100",
    "templeId": "00000000-0000-4000-8000-000000000001",
    "templeName": "अयोध्या",
    "version": 3,
    "state": "cancelled",
    "title": "भजन संध्या",
    "venue": "मुख्य प्रांगण",
    "category": "अयोध्या",
    "localDay": "2027-01-16",
    "source": "अयोध्या",
    "confirmedAt": "2027-01-15T10:00:00+05:30",
    "shareUrl": "https://hindughar.com/e/A100",
    "reason": "समिति ने समय बदला है"
  }
}
```

Negative test · 409 Already cancelled

## createTemple

**POST /staff/temples** · staff · W03 W04

District reviewer creates a pending temple after duplicate review. Share ID with applicant offline.

Primary tables · temples localities cases aliases audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |
| JSON | districtId | Yes | string · uuid |
| JSON | localityId | Yes | string · uuid |
| JSON | name | Yes | string · length 1–100 |
| JSON | landmark | Conditional / optional | string · length 1–100 |
| JSON | suggestionId | Conditional / optional | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/temples",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use",
    "Cookie": "hg_staff=<session>"
  },
  "body": {
    "districtId": "00000000-0000-4000-8000-000000000001",
    "localityId": "00000000-0000-4000-8000-000000000001",
    "name": "अयोध्या"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "status": "pending"
  }
}
```

Negative test · 409 Duplicate unresolved

## manageTemple

**PUT /staff/temples/{templeId}** · staff · W04 T01

Replace approved directory data only. Record checked time and audit.

Primary tables · temples aliases audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |
| JSON | name | Yes | string · length 1–100 |
| JSON | landmark | Conditional / optional | string · length 1–100 |
| JSON | aliases | Yes | array · up to 50 string items |
| JSON | timings | Conditional / optional | string · length 1–500 |
| JSON | reason | Yes | string · length 1–180 |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/temples/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use",
    "Cookie": "hg_staff=<session>"
  },
  "body": {
    "name": "अयोध्या",
    "aliases": [
      "अयोध्या"
    ],
    "reason": "समिति ने समय बदला है"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "name": "अयोध्या",
    "localityId": "00000000-0000-4000-8000-000000000001",
    "districtId": "00000000-0000-4000-8000-000000000001",
    "verified": false
  }
}
```

Negative test · 403 Outside district

## createSpace

**POST /staff/temples/{templeId}/spaces** · staff · W04

Staff provision exclusive register spaces before family trial.

Primary tables · spaces temples audit

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Yes | string · length 24–512 |
| JSON | name | Yes | string · length 1–100 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/temples/00000000-0000-4000-8000-000000000001/spaces",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-CSRF-Token": "demo-only-opaque-secret-never-use",
    "Cookie": "hg_staff=<session>"
  },
  "body": {
    "name": "अयोध्या"
  },
  "success": {
    "id": "00000000-0000-4000-8000-000000000001",
    "name": "अयोध्या"
  }
}
```

Negative test · 409 Duplicate space name

## listPendingAssignments

**GET /committee/assignments/pending** · account · M01 M10

Only intended delegate sees a pending offer.

Primary tables · assignments

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/committee/assignments/pending",
  "headers": {
    "Authorization": "Bearer <access-token>"
  },
  "success": {
    "items": [
      {
        "id": "00000000-0000-4000-8000-000000000001",
        "accountId": "00000000-0000-4000-8000-000000000001",
        "role": "editor",
        "expiresAt": "2027-01-16T18:00:00+05:30"
      }
    ]
  }
}
```

Negative test · 401 Session expired

## lookupDelegate

**POST /committee/claims/{claimId}/delegate-lookup** · owner · M10

After reauth match only approved backup on the scoped claim. No public phone lookup.

Primary tables · accounts assignments claims

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | claimId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| header | X-CSRF-Token | Conditional / optional | string · length 24–512 |
| JSON | phone | Yes | string · ^\+91[6-9][0-9]{9}$ · length 13–13 |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/committee/claims/00000000-0000-4000-8000-000000000001/delegate-lookup",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "Authorization": "Bearer <access-token>"
  },
  "body": {
    "phone": "+919999999999"
  },
  "success": {
    "accountId": "00000000-0000-4000-8000-000000000001"
  }
}
```

Negative test · 404 Unknown or ineligible delegate

