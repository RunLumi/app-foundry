# 2027-01-01: tape measure (ASO cohort rank 8) skipped by the build cycle

- **Idea:** Ruler & Tape Measure: Inchly (`apps/ideas/tape-measure`), primary keyword `tape measure`.
- **Decision:** skipped for the unattended build cycle, run `20270101-1029`.
- **Reason:** the job needs AR or camera measurement to beat the market, and this cycle cannot verify camera or
  sensor accuracy (no physical device, and an on-screen ruler depends on exact screen geometry per model). A ruler
  that is wrong by a few millimetres does the user harm, and we cannot check it here.
- **Next:** rank 10, tally counter, built this run as Clicktick.
- **Resume when:** a run with a physical device and a calibration plan can test measured lengths against a real rule.
