import { DataTypes, InferAttributes, InferCreationAttributes, Model, Optional } from 'sequelize';
import sequelize from '../db/sequelize';
import User from './User';
import Plan from './Plan';

interface SubscriptionAttributes extends InferAttributes<Subscription> {}
interface SubscriptionCreationAttributes extends Optional<SubscriptionAttributes, 'id'> {}

class Subscription extends Model<SubscriptionAttributes, SubscriptionCreationAttributes> {
  declare id: number;
  declare userId: number;
  declare planId: number;
  declare startDate: Date;
  declare isActive: boolean;
  declare Plan?: Plan;
}

Subscription.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Users', key: 'id' },
      onDelete: 'CASCADE',
    },
    planId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Plans', key: 'id' },
      onDelete: 'RESTRICT',
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    modelName: 'Subscription',
    tableName: 'Subscriptions',
    timestamps: false,
    indexes: [
      { fields: ['userId', 'isActive'] },
      { fields: ['planId'] },
    ],
  }
);

User.hasMany(Subscription, { foreignKey: 'userId' });
Subscription.belongsTo(User, { foreignKey: 'userId' });
Plan.hasMany(Subscription, { foreignKey: 'planId' });
Subscription.belongsTo(Plan, { foreignKey: 'planId' });

export default Subscription;
