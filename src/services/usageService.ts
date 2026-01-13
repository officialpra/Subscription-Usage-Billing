import { Op } from 'sequelize';
import { UsageRecord } from '../models';

export async function getMonthlyUsageTotal(userId: number, start: Date, end: Date) {
  const total = await UsageRecord.sum('usedUnits', {
    where: {
      userId,
      createdAt: { [Op.gte]: start, [Op.lt]: end },
    },
  });
  return Number(total) || 0;
}
