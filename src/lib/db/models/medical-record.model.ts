import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../sequelize';

interface MedicalRecordAttributes {
  id: number;
  patient_id: number;
  user_id: number;
  transcription_id?: number;
  visit_date: Date;
  visit_type?: string;
  chief_complaint?: string;
  present_illness?: string;
  physical_examination?: string;
  diagnosis?: string;
  differential_diagnosis?: string;
  treatment_plan?: string;
  medications?: object;
  lab_results?: object;
  vital_signs?: object;
  notes?: string;
  follow_up_date?: Date;
  status: 'draft' | 'finalized' | 'archived';
  is_edited: boolean;
  version: number;
  created_at: Date;
  updated_at: Date;
}

interface MedicalRecordCreationAttributes
  extends Optional<
    MedicalRecordAttributes,
    | 'id'
    | 'transcription_id'
    | 'visit_type'
    | 'chief_complaint'
    | 'present_illness'
    | 'physical_examination'
    | 'diagnosis'
    | 'differential_diagnosis'
    | 'treatment_plan'
    | 'medications'
    | 'lab_results'
    | 'vital_signs'
    | 'notes'
    | 'follow_up_date'
    | 'status'
    | 'is_edited'
    | 'version'
    | 'created_at'
    | 'updated_at'
  > {}

class MedicalRecord extends Model<MedicalRecordAttributes, MedicalRecordCreationAttributes>
  implements MedicalRecordAttributes {
  public id!: number;
  public patient_id!: number;
  public user_id!: number;
  public transcription_id?: number;
  public visit_date!: Date;
  public visit_type?: string;
  public chief_complaint?: string;
  public present_illness?: string;
  public physical_examination?: string;
  public diagnosis?: string;
  public differential_diagnosis?: string;
  public treatment_plan?: string;
  public medications?: object;
  public lab_results?: object;
  public vital_signs?: object;
  public notes?: string;
  public follow_up_date?: Date;
  public status!: 'draft' | 'finalized' | 'archived';
  public is_edited!: boolean;
  public version!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

MedicalRecord.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    patient_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'patients',
        key: 'id',
      },
      onDelete: 'CASCADE',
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
    transcription_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'transcriptions',
        key: 'id',
      },
      onDelete: 'SET NULL',
    },
    visit_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    visit_type: {
      type: DataTypes.STRING(50),
      allowNull: true,
      comment: 'consultation, follow-up, emergency',
    },
    chief_complaint: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    present_illness: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    physical_examination: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    diagnosis: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    differential_diagnosis: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    treatment_plan: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    medications: {
      type: DataTypes.JSONB,
      allowNull: true,
      comment: 'Array of {name, dosage, frequency, duration}',
    },
    lab_results: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    vital_signs: {
      type: DataTypes.JSONB,
      allowNull: true,
      comment: '{blood_pressure, temperature, heart_rate, etc}',
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    follow_up_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('draft', 'finalized', 'archived'),
      defaultValue: 'draft',
    },
    is_edited: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    version: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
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
    tableName: 'medical_records',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ['patient_id'],
      },
      {
        fields: ['user_id'],
      },
      {
        fields: ['visit_date'],
      },
      {
        fields: ['status'],
      },
    ],
  }
);

export default MedicalRecord;
