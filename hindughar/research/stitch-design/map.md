# Screen map

Green frames were visible in Stitch during review. Arrows are intended routes. Test each link in prototype mode before acceptance.

```mermaid
flowchart LR
  H01["H01 · Home"]
  H01 --> D01
  H01 --> L01
  H01 --> S01
  H01 --> N01
  H01 --> E01
  H01 --> C01
  H01 --> V01
  H01 --> P01
  E01["E01 · Event details"]
  E01 --> E02
  E01 --> E05
  E01 --> E06
  E01 --> T01
  E01 --> E08
  E02["E02 · Choose a reminder"]
  E02 --> E01
  E02 --> E03
  E02 --> E04
  E03["E03 · Reminder active"]
  E03 --> E01
  E03 --> E02
  E03 --> V01
  E04["E04 · Notification permission off"]
  E04 --> E03
  E04 --> V01
  E05["E05 · Share event"]
  E05 --> E01
  E06["E06 · Report a correction"]
  E06 --> E01
  E06 --> E07
  E07["E07 · Correction received"]
  E07 --> E01
  E08["E08 · Cancelled event"]
  E08 --> E01
  E08 --> E05
  E08 --> T01
  T01["T01 · Temple profile"]
  T01 --> E01
  T01 --> T02
  T01 --> E06
  T02["T02 · Temple alert settings"]
  T02 --> T03
  T02 --> T01
  T03["T03 · Following temple"]
  T03 --> T01
  T03 --> T02
  L01["L01 · District selection"]
  L01 --> L02
  L02["L02 · Local scope"]
  L02 --> H01
  S01["S01 · Find a temple"]
  S01 --> T01
  S01 --> S02
  S02["S02 · Suggest missing temple"]
  S02 --> S03
  S03["S03 · Suggestion receipt"]
  S03 --> S01
  N01["N01 · Updates"]
  N01 --> E01
  N01 --> E08
  N01 --> G01
  N01 --> P02
  D01["D01 · Drawer"]
  D01 --> H01
  D01 --> A01
  D01 --> D02
  D01 --> F01
  D01 --> M01
  D01 --> D03
  D02["D02 · Language"]
  D03["D03 · Help and support"]
  D03 --> E07
  D03 --> D01
  C01["C01 · Programme calendar"]
  C01 --> E01
  C01 --> C02
  C02["C02 · Calendar filters"]
  C02 --> C01
  V01["V01 · My saved list"]
  V01 --> E03
  V01 --> T03
  V01 --> S01
  P01["P01 · Profile"]
  P01 --> A01
  P01 --> P02
  P01 --> P03
  P01 --> F01
  P01 --> D02
  P02["P02 · Notification settings"]
  P02 --> T02
  P03["P03 · Account and privacy"]
  P03 --> A02
  P03 --> P01
  A01["A01 · Phone entry"]
  A01 --> P03
  A01 --> A02
  A02["A02 · Verify mobile"]
  F01["F01 · Family programmes"]
  F01 --> A01
  F01 --> F02
  F01 --> F05
  F02["F02 · Request a venue check"]
  F02 --> F03
  F03["F03 · Audience"]
  F03 --> F04
  F04["F04 · Invitation preview"]
  F04 --> F05
  F05["F05 · Awaiting committee"]
  F05 --> F02
  F05 --> F06
  F06["F06 · Invitation manager"]
  F06 --> F07
  F06 --> F08
  F07["F07 · Guest requests"]
  F07 --> G02
  F07 --> G01
  F07 --> F06
  F08["F08 · Revoke link"]
  F08 --> G03
  F08 --> F06
  G01["G01 · Private invitation gate"]
  G01 --> A01
  G01 --> G02
  G02["G02 · Guest invitation"]
  G03["G03 · Expired access"]
  G03 --> H01
  M01["M01 · Committee authorization"]
  M01 --> M02
  M02["M02 · Committee desk"]
  M02 --> M03
  M02 --> M04
  M02 --> M06
  M02 --> M09
  M02 --> M10
  M03["M03 · Venue verification"]
  M03 --> F02
  M03 --> F06
  M04["M04 · Draft notice"]
  M04 --> M05
  M05["M05 · Publisher review"]
  M05 --> M06
  M06["M06 · Published notice"]
  M06 --> M07
  M06 --> M08
  M06 --> M10
  M07["M07 · Time correction"]
  M07 --> M06
  M08["M08 · Cancel programme"]
  M08 --> E08
  M09["M09 · Correction inbox"]
  M09 --> M07
  M09 --> W05
  M10["M10 · Activity and delegates"]
  W01["W01 · Staff sign-in"]
  W01 --> W02
  W02["W02 · Operations overview"]
  W02 --> W03
  W02 --> W05
  W02 --> W06
  W02 --> W07
  W02 --> W08
  W02 --> W09
  W03["W03 · Verification queue"]
  W03 --> W04
  W04["W04 · Temple claim review"]
  W04 --> M02
  W05["W05 · Trust and safety"]
  W06["W06 · Duplicate resolution"]
  W07["W07 · Staff permissions"]
  W08["W08 · Audit log"]
  W09["W09 · Pilot outcomes"]
  classDef generated fill:#e3f4ed,stroke:#0d6055,color:#0d6055
  class H01,E01,E02,E03,E04,E05,E06,E07,E08,T01,T02,T03,L01,L02,S01,S02,S03,N01,D01,D02,D03,C01,C02,V01,P01,P02,P03,A01,A02,F01,F02,F03,F04,F05,F06,F07,F08,G01,G02,G03,M01,M02,M03,M04,M05,M06,M07,M08,M09,M10,W01,W02,W03,W04,W05,W06,W07,W08,W09 generated
```
