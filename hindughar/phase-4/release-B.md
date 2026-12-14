# Release B · API handbook

[Shared rules](README.md) · [OpenAPI](openapi.json) · [Cases](test-cases.csv)

## registerInstallation

**POST /installations** · public · P02 E02

Issue random device credential once. No account binding.

Primary tables · installations

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| JSON | platform | Yes | string · android / ios |

Request example and HTTP 200 response shape

```json
{
  "method": "POST",
  "url": "https://hindughar.example.invalid/api/v1/installations",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001"
  },
  "body": {
    "platform": "android"
  },
  "success": {
    "installationId": "00000000-0000-4000-8000-000000000001",
    "installationKey": "demo-only-opaque-secret-never-use"
  }
}
```

Negative test · 429 Registration burst

## updateEndpoint

**PUT /installations/current/endpoint** · device · P02 E04

Token required on enable. Clear endpoint on disable.

Primary tables · installations

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| JSON | enabled | Yes | boolean |
| JSON | token | Conditional / optional | string · length 1–4096 |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/endpoint",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-Installation-Key": "<device-key>"
  },
  "body": {
    "enabled": false
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 422 Missing token on enable

## getPreferences

**GET /installations/current/preferences** · device · P02 V01

Device preferences only.

Primary tables · installations

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/preferences",
  "headers": {
    "X-Installation-Key": "<device-key>"
  },
  "success": {
    "muted": false,
    "pushAvailable": false
  }
}
```

Negative test · 401 Disabled installation

## setMute

**PUT /installations/current/preferences** · device · P02

Mute suppresses all outbound alerts.

Primary tables · installations

| In | Field | Required | Type and validation |
|---|---|---|---|
| header | Idempotency-Key | Yes | string · uuid |
| JSON | muted | Yes | boolean |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/preferences",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-Installation-Key": "<device-key>"
  },
  "body": {
    "muted": false
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 401 Unknown installation

## listFollows

**GET /installations/current/follows** · device · V01 P02 T03

Independent of event reminders.

Primary tables · follows

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/follows",
  "headers": {
    "X-Installation-Key": "<device-key>"
  },
  "success": {
    "items": []
  }
}
```

Negative test · 401 Unknown installation

## setFollow

**PUT /installations/current/follows/{templeId}** · device · T02 T03

Non-silent mode requires enabled endpoint.

Primary tables · follows installations

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |
| JSON | mode | Yes | string · silent / changes / digest |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/follows/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-Installation-Key": "<device-key>"
  },
  "body": {
    "mode": "silent"
  },
  "success": {
    "templeId": "00000000-0000-4000-8000-000000000001",
    "mode": "silent"
  }
}
```

Negative test · 409 Endpoint unavailable

## unfollow

**DELETE /installations/current/follows/{templeId}** · device · T03

Leave independent reminders unchanged.

Primary tables · follows

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | templeId | Yes | string · uuid |
| header | Idempotency-Key | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "DELETE",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/follows/00000000-0000-4000-8000-000000000001",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-Installation-Key": "<device-key>"
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 401 Invalid device key

## listSaves

**GET /installations/current/saves** · device · V01

Sort by trigger. Reopen latest event.

Primary tables · saves occurrences

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/saves",
  "headers": {
    "X-Installation-Key": "<device-key>"
  },
  "success": {
    "items": []
  }
}
```

Negative test · 401 Invalid device key

## setSave

**PUT /installations/current/saves/{publicId}** · device · E02 E03 E04 V01

Empty object saves quietly. Trigger must be future. Replace generation on change.

Primary tables · saves occurrences revisions installations

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | publicId | Yes | string · ^[A-Za-z0-9_-]+$ · length 1–80 |
| header | Idempotency-Key | Yes | string · uuid |
| JSON | leadHours | Conditional / optional | integer · 1 / 24 / 48 |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/saves/A100",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-Installation-Key": "<device-key>"
  },
  "body": {
    "leadHours": 1
  },
  "success": {
    "publicId": "A100",
    "leadHours": 1,
    "triggerAt": "2027-01-16T16:00:00+05:30"
  }
}
```

Negative test · 409 Cancelled or past trigger

## removeSave

**DELETE /installations/current/saves/{publicId}** · device · V01 E03

Remove reminder and save. Keep follow.

Primary tables · saves

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | publicId | Yes | string · ^[A-Za-z0-9_-]+$ · length 1–80 |
| header | Idempotency-Key | Yes | string · uuid |

Request example and HTTP 200 response shape

```json
{
  "method": "DELETE",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/saves/A100",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-Installation-Key": "<device-key>"
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 401 Missing device key

## listUpdates

**GET /installations/current/updates** · device · N01

Only readable accepted device updates.

Primary tables · deliveries

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | cursor | Conditional / optional | string · length 1–512 |
| query | limit | Conditional / optional | integer · range 1–50 |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/updates",
  "headers": {
    "X-Installation-Key": "<device-key>"
  },
  "success": {
    "items": [
      {
        "id": "1",
        "kind": "change",
        "read": false
      }
    ]
  }
}
```

Negative test · 401 Wrong device

## markRead

**PUT /installations/current/updates/{deliveryId}** · device · N01

Record read separately from delivery.

Primary tables · deliveries

| In | Field | Required | Type and validation |
|---|---|---|---|
| path | deliveryId | Yes | string · ^[1-9][0-9]{0,18}$ |
| header | Idempotency-Key | Yes | string · uuid |
| JSON | read | Yes | boolean · true |

Request example and HTTP 200 response shape

```json
{
  "method": "PUT",
  "url": "https://hindughar.example.invalid/api/v1/installations/current/updates/1",
  "headers": {
    "Idempotency-Key": "00000000-0000-4000-8000-000000000001",
    "X-Installation-Key": "<device-key>"
  },
  "body": {
    "read": true
  },
  "success": {
    "accepted": true
  }
}
```

Negative test · 404 Another device owns update

## pilotMetrics

**GET /staff/metrics** · staff · W09

Analyst only. Suppress groups under five. Missing denominators remain absent.

Primary tables · panel observations weekly_metrics

| In | Field | Required | Type and validation |
|---|---|---|---|
| query | districtId | Yes | string · uuid |
| query | from | Yes | string · date |
| query | to | Yes | string · date |

Request example and HTTP 200 response shape

```json
{
  "method": "GET",
  "url": "https://staff.hindughar.example.invalid/api/v1/staff/metrics?districtId=00000000-0000-4000-8000-000000000001&from=2027-01-16&to=2027-01-16",
  "headers": {
    "Cookie": "hg_staff=<session>"
  },
  "success": {
    "suppressed": true
  }
}
```

Negative test · 422 Reversed interval

