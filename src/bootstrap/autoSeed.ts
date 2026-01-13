import { Plan, Subscription, User } from '../models';
import sequelize from '../db/sequelize';

export async function autoSeed() {
  const t = await sequelize.transaction();
  try {
    const [plan] = await Plan.findOrCreate({
      where: { name: 'Basic' },
      defaults: { name: 'Basic', monthlyQuota: 1000, extraChargePerUnit: '0.05' },
      transaction: t,
    });

    const [user] = await User.findOrCreate({
      where: { name: 'Alice' },
      defaults: { name: 'Alice' },
      transaction: t,
    });

    const existingSub = await Subscription.findOne({ where: { userId: user.id, isActive: true }, transaction: t });
    if (!existingSub) {
      await Subscription.create({ userId: user.id, planId: plan.id, startDate: new Date(), isActive: true }, { transaction: t });
    }

    await t.commit();
  } catch (e) {
    await t.rollback();
  }
}
