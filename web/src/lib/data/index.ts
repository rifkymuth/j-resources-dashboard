/**
 * Fetcher layer — the GraphQL swap point.
 *
 * Today each function returns a hardcoded constant. When the backend lands,
 * the body changes to `gqlClient.request(QUERY, { filters })` and the
 * signature stays identical, so page components do not change.
 *
 * Pages always call these via `await`. Do not import this module from a
 * Client Component — fetchers are server-side concerns.
 */

import { AGE_BUCKETS, AGE_BUCKET_COLORS, OPEN_CASES_LONGEST } from "@/data/aging";
import { TOP_COMPLAINT_TYPES } from "@/data/complaint-types";
import { FUNNEL_STAGES } from "@/data/funnel";
import { KECAMATAN_BUBBLES, KECAMATAN_TOTALS, TOP_DESA } from "@/data/geography";
import { KPI_AGING, KPI_EXECUTIVE, KPI_FUNNEL } from "@/data/kpi-summary";
import {
  MONTHLY_ACTIVITIES,
  MONTHLY_INTAKE,
  MONTHLY_RESOLUTION_RATE,
} from "@/data/monthly-trend";
import { RISK_BUCKETS } from "@/data/risk";
import { SLA_BREAKDOWN, SLA_BREAKDOWN_COLORS } from "@/data/sla";
import { STATUS_BREAKDOWN, STATUS_BREAKDOWN_COLORS } from "@/data/status-breakdown";

import type { OpenCaseRow } from "@/types/case";
import type {
  AgeBuckets,
  ComplaintTypeBreakdown,
  DesaBreakdown,
  Funnel,
  KecamatanBreakdown,
  KecamatanBubble,
  MonthlySeries,
  RiskBuckets,
  SlaBreakdown,
  StatusBreakdown,
} from "@/types/chart-data";
import type { FilterState } from "@/types/filters";
import type { KpiAging, KpiExecutive, KpiFunnel } from "@/types/kpi";

/* The `filters` parameter is accepted today but unused — the chips are
   display-only. Keeping it in every signature avoids a churn-y refactor later. */
/* eslint-disable @typescript-eslint/no-unused-vars */

export async function getKpiExecutive(_filters?: FilterState): Promise<KpiExecutive> {
  return KPI_EXECUTIVE;
}

export async function getKpiFunnel(_filters?: FilterState): Promise<KpiFunnel> {
  return KPI_FUNNEL;
}

export async function getKpiAging(_filters?: FilterState): Promise<KpiAging> {
  return KPI_AGING;
}

export async function getStatusBreakdown(
  _filters?: FilterState,
): Promise<{ data: StatusBreakdown; colors: readonly string[] }> {
  return { data: STATUS_BREAKDOWN, colors: STATUS_BREAKDOWN_COLORS };
}

export async function getComplaintTypes(_filters?: FilterState): Promise<ComplaintTypeBreakdown> {
  return TOP_COMPLAINT_TYPES;
}

export async function getMonthlyIntake(_filters?: FilterState): Promise<MonthlySeries> {
  return MONTHLY_INTAKE;
}

export async function getFunnelStages(_filters?: FilterState): Promise<Funnel> {
  return FUNNEL_STAGES;
}

export async function getSlaBreakdown(
  _filters?: FilterState,
): Promise<{ data: SlaBreakdown; colors: readonly string[] }> {
  return { data: SLA_BREAKDOWN, colors: SLA_BREAKDOWN_COLORS };
}

export async function getRiskBuckets(_filters?: FilterState): Promise<RiskBuckets> {
  return RISK_BUCKETS;
}

export async function getAgeBuckets(
  _filters?: FilterState,
): Promise<{ data: AgeBuckets; colors: readonly string[] }> {
  return { data: AGE_BUCKETS, colors: AGE_BUCKET_COLORS };
}

export async function getOpenCasesLongest(
  _filters?: FilterState,
  _limit = 5,
): Promise<OpenCaseRow[]> {
  return OPEN_CASES_LONGEST;
}

export async function getGeoBubbles(_filters?: FilterState): Promise<KecamatanBubble[]> {
  return KECAMATAN_BUBBLES;
}

export async function getKecamatanTotals(_filters?: FilterState): Promise<KecamatanBreakdown> {
  return KECAMATAN_TOTALS;
}

export async function getTopDesa(_filters?: FilterState, _limit = 10): Promise<DesaBreakdown> {
  return TOP_DESA;
}

export async function getMonthlyResolutionRate(_filters?: FilterState): Promise<MonthlySeries> {
  return MONTHLY_RESOLUTION_RATE;
}

export async function getMonthlyActivities(_filters?: FilterState): Promise<MonthlySeries> {
  return MONTHLY_ACTIVITIES;
}
