import { Request, Response } from 'express';
import { User } from '../models';
import { getUsageSummary, getBillingSummary } from '../services/billingService';

export async function currentUsage(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: { code: 'BAD_REQUEST', message: 'id must be an integer' } });
  }
  const user = await User.findByPk(id);
  if (!user) {
    return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'user not found' } });
  }
  const summary = await getUsageSummary(id);
  if ('error' in summary) {
    return res.status(422).json(summary);
  }
  return res.json(summary);
}

export async function billingSummary(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: { code: 'BAD_REQUEST', message: 'id must be an integer' } });
  }
  const user = await User.findByPk(id);
  if (!user) {
    return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'user not found' } });
  }
  const summary = await getBillingSummary(id);
  if ('error' in summary) {
    return res.status(422).json(summary);
  }
  return res.json(summary);
}
