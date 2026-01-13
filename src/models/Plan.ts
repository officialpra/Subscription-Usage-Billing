import { DataTypes, InferAttributes, InferCreationAttributes, Model, Optional } from 'sequelize';
import sequelize from '../db/sequelize';

interface PlanAttributes extends InferAttributes<Plan> {}
interface PlanCreationAttributes extends Optional<PlanAttributes, 'id'> {}

class Plan extends Model<PlanAttributes, PlanCreationAttributes> {
  declare id: number;
  declare name: string;
  declare monthlyQuota: number;
  declare extraChargePerUnit: string;
}

Plan.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { notEmpty: true },
    },
    monthlyQuota: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 0 },
    },
    extraChargePerUnit: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      defaultValue: '0.00',
    },
  },
  {
    sequelize,
    modelName: 'Plan',
    tableName: 'Plans',
    timestamps: false,
  }
);

export default Plan;
