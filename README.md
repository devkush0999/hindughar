# HinduGhar

HinduGhar helps people stay connected to temples in their home district. The Ayodhya pilot covers event announcements, schedule changes, cancellations and reminders.

| Folder | Contents |
| --- | --- |
| [Research](hindughar/research/proper.md) | Product plan, design studies, PostgreSQL migrations and API contracts |
| [Backend](hindughar/backend/README.md) | Go API and PostgreSQL setup |
| [Mobile](hindughar/mobile) | React Native app with Expo |
| [Admin and web](hindughar/admin-web) | Staff and committee apps and shared frontend packages |

## Local development

Use Node 24.3 or a later 24.x release. The mobile preview uses demo data.

```sh
cd hindughar
npm ci
npm run mobile:go
```

See the [workspace guide](hindughar/README.md) for the web apps, validation commands and demo sign-in.
