import { DataTypes, InferAttributes, InferCreationAttributes, Model, Optional } from 'sequelize';
import sequelize from '../db/sequelize';
import User from './User';

interface UsageRecordAttributes extends InferAttributes<UsageRecord> {}
interface UsageRecordCreationAttributes extends Optional<UsageRecordAttributes, 'id' | 'createdAt'> {}

class UsageRecord extends Model<UsageRecordAttributes, UsageRecordCreationAttributes> {
  declare id: number;
  declare userId: number;
  declare action: string;
  declare usedUnits: number;
  declare createdAt: Date;
}

UsageRecord.init(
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
    action: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true },
    },
    usedUnits: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 0 },
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'UsageRecord',
    tableName: 'UsageRecords',
    updatedAt: false,
    indexes: [
      { fields: ['userId', 'createdAt'] },
    ],
  }
);

User.hasMany(UsageRecord, { foreignKey: 'userId' });
UsageRecord.belongsTo(User, { foreignKey: 'userId' });

export default UsageRecord;
