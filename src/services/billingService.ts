import { getCurrentMonthWindow } from '../utils/monthWindow';
import { centsToDecimalString, decimalStringToCents } from '../utils/money';
import { getMonthlyUsageTotal } from './usageService';
import { getActiveSubscriptionWithPlan } from './subscriptionService';

export async function getUsageSummary(userId: number) {
  const { start, end } = getCurrentMonthWindow();
  const sub = await getActiveSubscriptionWithPlan(userId);
  if (!sub || !sub.Plan) {
    return { error: { code: 'NO_ACTIVE_SUBSCRIPTION', message: 'no active subscription' } } as const;
  }
  const totalUsed = await getMonthlyUsageTotal(userId, start, end);
  const monthlyQuota = sub.Plan.monthlyQuota;
  const remaining = Math.max(0, monthlyQuota - totalUsed);
  return {
    userId,
    monthStart: start.toISOString(),
    monthEnd: end.toISOString(),
    totalUsed,
    remaining,
    plan: {
      id: sub.Plan.id,
      name: sub.Plan.name,
      monthlyQuota: sub.Plan.monthlyQuota,
      extraChargePerUnit: sub.Plan.extraChargePerUnit,
    },
  } as const;
}

export async function getBillingSummary(userId: number) {
  const { start, end } = getCurrentMonthWindow();
  const sub = await getActiveSubscriptionWithPlan(userId);
  if (!sub || !sub.Plan) {
    return { error: { code: 'NO_ACTIVE_SUBSCRIPTION', message: 'no active subscription' } } as const;
  }
  const totalUsage = await getMonthlyUsageTotal(userId, start, end);
  const planQuota = sub.Plan.monthlyQuota;
  const extraUnits = Math.max(0, totalUsage - planQuota);
  const perUnitCents = decimalStringToCents(String(sub.Plan.extraChargePerUnit));
  const extraChargesCents = extraUnits * perUnitCents;
  const extraCharges = centsToDecimalString(extraChargesCents);
  return {
    userId,
    monthStart: start.toISOString(),
    monthEnd: end.toISOString(),
    totalUsage,
    planQuota,
    extraUnits,
    extraCharges,
    plan: {
      id: sub.Plan.id,
      name: sub.Plan.name,
      monthlyQuota: sub.Plan.monthlyQuota,
      extraChargePerUnit: sub.Plan.extraChargePerUnit,
    },
  } as const;
}
