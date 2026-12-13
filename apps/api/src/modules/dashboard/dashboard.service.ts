import type { Result, DashboardStats } from "@training-center/shared";

import * as dashboardRepository from "./dashboard.repository.js";

export async function get(): Promise<Result<DashboardStats>> {
  return dashboardRepository.get();
}
