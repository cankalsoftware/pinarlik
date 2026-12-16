---
doc_id: PLAN-PINARLIK-001
planning_skill: project-plan
estimation_methods: [t-shirt, fibonacci, planning-poker, pert, monte-carlo]
target_milestone: 2027-01-29-ceviziq-launch-and-zero-drift
status: active
---

# `pinarlik.com` Delivery Plan, Dependency Map & Kanban Flow

> **Baseline Context**: Phase 1 (`Now`) shipped `15/17` user stories (`EPIC-01`, `EPIC-03`, `EPIC-04`, plus `US-201`, `US-202`, `US-205`, `US-501`–`US-503`). This plan covers the remaining `Next` horizon work (`US-290` & `US-590`) through target store-launch & zero-drift readiness.

## 1. Vertically Sliced Work Packages, Hybrid Sizing & PERT Estimates
*(All implementation slices capped at T-Shirt `S`/`M` and at most 8 Fibonacci points; Planning Poker divergence logged between Human Lead and Reviewer.)*

> PERT formulas: `E = (O + 4M + P) / 6`, `sigma = (P - O) / 6`.

| Slice ID | Vertical Slice (Epic / Story) | T-Shirt | Fib Pts | Poker Spread (Lead / Reviewer) | PERT `O / M / P` (Days) | Expected `E` (Days) | Std Dev `sigma` | Dependencies |
| :--- | :--- | :---: | :---: | :--- | :---: | :---: | :---: | :--- |
| `SL-01` | CevizIQ Privacy & Account-Deletion Routes + `src/proxy.ts` Subpaths (`US-290`, `ADR-0001`) | S | 3 | `3 / 2` *(Reviewer verified static routes need minimal UI boilerplate)* | `1 / 2 / 4` | `2.2` | `0.50` | Legal policy copy confirmed |
| `SL-02` | Automated `llms.txt` / `llms-full.txt` Generation + Homepage Flagship Product Unification (`US-590`, `EPIC-04`) | M | 5 | `5 / 3` *(Lead added snapshot check against live `public/llms*.txt` output)* | `2 / 3 / 6` | `3.3` | `0.67` | None |
| `SL-03` | AdSense Conversion-Page Review & Runtime Performance Baseline (`US-590`, `ISO-25010`) | S | 2 | `2 / 2` *(Consensus: Lighthouse check + optional route-level scoping)* | `1 / 2 / 3` | `2.0` | `0.33` | None |
| `SL-04` | CevizIQ Store Launch Flip: Play Store / App Store Links, `downloadUrl` & `softwareVersion`, Retire Pre-Launch Waitlist (`US-290`, `EPIC-02`) | M | 5 | `5 / 8` *(Reviewer accounted for external Google Play / App Store review lead time)* | `2 / 4 / 8` | `4.3` | `1.00` | `SL-01`, External Store Approval |
| `SL-05` | Pre-Release OWASP, ISO 25010, SEO/GEO & Full Test/Build Verification Gate (`EPIC-05`, `ADR-0003`) | S | 3 | `3 / 2` *(Consensus: `pnpm run lint`, `pnpm test`, `pnpm run build`, HTTP smoke check)* | `1 / 2 / 4` | `2.2` | `0.50` | `SL-02`, `SL-03`, `SL-04` |

## 2. Probabilistic Monte Carlo & Critical-Path Summary
- **Critical Path**: `SL-01 -> SL-04 -> SL-05` (`8.7` PERT expected working days, `sigma_path = 1.22` days; parallel tracks `SL-02 -> SL-05` at `5.5` days and `SL-03 -> SL-05` at `4.2` days run concurrently).
- **Monte Carlo Simulation (20,000 Triangular Trials across `max(SL-01 + SL-04, SL-02, SL-03) + SL-05`)**:
  - **50th Percentile (Median — Internal Reference Only)**: `9.2` working days (`~1.8` weeks raw effort).
  - **85th Percentile (Target Delivery Commitment)**: `11.0` working days (`~2.2` weeks raw effort; **`~3.0` weeks** adjusted at a `0.75` solo-maintainer focus factor reserving review/QA buffer).
  - **95th Percentile (Hard Release Buffer)**: `12.0` working days (`~2.4` weeks raw effort; **`~3.2` weeks** at `0.75` focus factor, excluding external Google Play / App Store review turnaround).

## 3. Dependency Graph (Mermaid DAG)
```mermaid
flowchart LR
    SF(["Store Policy Copy Confirmed"]) --> SL01["SL-01: Policy Subpaths (US-290)"]
    BK(["Phase 1 Shipped Baseline"]) --> SL02["SL-02: Automated llms.txt & Catalog DRY (US-590)"]
    BK --> SL03["SL-03: AdSense & Perf Baseline (US-590)"]
    SL01 --> SL04["SL-04: Store Launch Flip (US-290)"]
    SL02 --> SL05["SL-05: OWASP, ISO 25010 & Regression Gate"]
    SL03 --> SL05
    SL04 --> SL05
```

## 4. WIP-Limited Kanban Workflow
| Column | WIP Limit | Entry Rule | Exit Gate |
| :--- | :---: | :--- | :--- |
| **Backlog (Ordered)** | `—` | Slice meets `S`/`M` and `<= 8` pt cap | Dependencies met; `docs/adrs/` guardrails reviewed |
| **In Progress** | `1–2` | Pull only when capacity opens | `pnpm run lint` (`0` errors), `pnpm test` (`15+` passing), and `pnpm run build` green |
| **Verification / Review** | `2` | Diff clean; Negative Scope Fence respected | OWASP / ISO 25010 checks, Turkish copy hygiene scan & HTTP smoke checks passed |
| **Done** | `—` | Merged with story status & `EGM.md` updated | Deployed on Vercel with automatic `postbuild` IndexNow confirmation |

## 5. Schedule Roadmap (Mermaid Gantt)
```mermaid
gantt
    title pinarlik.com Next-Horizon Delivery Schedule
    dateFormat  YYYY-MM-DD
    axisFormat  %b %d
    section Foundation & Store Policy
    SL-01 Policy Subpaths & Proxy       :crit, sl01, 2027-01-04, 3d
    section Tech-Debt & Performance
    SL-02 Automated llms.txt & DRY      :sl02, 2027-01-04, 4d
    SL-03 AdSense & Perf Baseline       :sl03, after sl02, 2d
    section Store Launch & Release Gate
    SL-04 Store Badges & Waitlist Flip  :crit, sl04, after sl01, 6d
    SL-05 Final OWASP & ISO 25010 Gate  :crit, sl05, after sl04, 3d
```
