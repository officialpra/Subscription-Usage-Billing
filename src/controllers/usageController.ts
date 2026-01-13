import { Request, Response } from 'express';
import { User, UsageRecord } from '../models';
import { getActiveSubscriptionWithPlan } from '../services/subscriptionService';

export async function createUsage(req: Request, res: Response) {
  const { userId, action, usedUnits, createdAt } = req.body || {};
  if (typeof userId !== 'number' || !Number.isInteger(userId)) {
    return res.status(400).json({ error: { code: 'BAD_REQUEST', message: 'userId must be an integer' } });
  }
  if (typeof action !== 'string' || action.trim().length === 0) {
    return res.status(400).json({ error: { code: 'BAD_REQUEST', message: 'action is required' } });
  }
  if (typeof usedUnits !== 'number' || !Number.isInteger(usedUnits) || usedUnits < 0) {
    return res.status(400).json({ error: { code: 'BAD_REQUEST', message: 'usedUnits must be a non-negative integer' } });
  }

  const user = await User.findByPk(userId);
  if (!user) {
    return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'user not found' } });
  }

  const sub = await getActiveSubscriptionWithPlan(userId);
  if (!sub) {
    return res.status(422).json({ error: { code: 'NO_ACTIVE_SUBSCRIPTION', message: 'no active subscription' } });
  }

  const record = await UsageRecord.create({ userId, action, usedUnits, createdAt });
  return res.status(201).json({ id: record.id, userId: record.userId, action: record.action, usedUnits: record.usedUnits, createdAt: record.createdAt });
}
