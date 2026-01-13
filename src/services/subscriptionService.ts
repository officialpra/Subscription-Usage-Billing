import { Plan, Subscription } from '../models';

export async function getActiveSubscriptionWithPlan(userId: number) {
  const sub = await Subscription.findOne({
    where: { userId, isActive: true },
    order: [['startDate', 'DESC']],
    include: [{ model: Plan }],
  });
  return sub;
}
