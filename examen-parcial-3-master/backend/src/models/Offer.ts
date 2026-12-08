import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../conf/sequelize.connection';

interface OfferAttributes {
  id: number;
  name: string;
  code: string;
  discountPercentage: number;
  isUsed: boolean;
}

interface OfferCreationAttributes extends Optional<OfferAttributes, 'id' | 'isUsed'> {}

export class Offer extends Model<OfferAttributes, OfferCreationAttributes> implements OfferAttributes {
  public id!: number;
  public name!: string;
  public code!: string;
  public discountPercentage!: number;
  public isUsed!: boolean;
}

Offer.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING(6),
      allowNull: false,
      unique: true,
    },
    discountPercentage: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    isUsed: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'offers',
    timestamps: false,
  }
);
