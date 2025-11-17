import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../sequelize';

interface PatientAttributes {
  id: number;
  user_id: number;
  medical_id: string;
  name: string;
  date_of_birth: Date;
  gender: 'Male' | 'Female' | 'Other';
  phone?: string;
  email?: string;
  address?: string;
  blood_type?: string;
  allergies?: string;
  emergency_contact?: string;
  emergency_phone?: string;
  insurance_info?: object;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

interface PatientCreationAttributes
  extends Optional<
    PatientAttributes,
    | 'id'
    | 'phone'
    | 'email'
    | 'address'
    | 'blood_type'
    | 'allergies'
    | 'emergency_contact'
    | 'emergency_phone'
    | 'insurance_info'
    | 'is_active'
    | 'created_at'
    | 'updated_at'
  > {}

class Patient extends Model<PatientAttributes, PatientCreationAttributes> implements PatientAttributes {
  public id!: number;
  public user_id!: number;
  public medical_id!: string;
  public name!: string;
  public date_of_birth!: Date;
  public gender!: 'Male' | 'Female' | 'Other';
  public phone?: string;
  public email?: string;
  public address?: string;
  public blood_type?: string;
  public allergies?: string;
  public emergency_contact?: string;
  public emergency_phone?: string;
  public insurance_info?: object;
  public is_active!: boolean;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Patient.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    medical_id: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    date_of_birth: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    gender: {
      type: DataTypes.ENUM('Male', 'Female', 'Other'),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    blood_type: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    allergies: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    emergency_contact: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    emergency_phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    insurance_info: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'patients',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ['user_id'],
      },
      {
        fields: ['medical_id'],
        unique: true,
      },
      {
        fields: ['name'],
      },
    ],
  }
);

export default Patient;
