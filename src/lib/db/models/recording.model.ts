import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../sequelize';

interface RecordingAttributes {
  id: number;
  patient_id: number;
  user_id: number;
  file_url: string;
  file_path: string;
  file_name: string;
  duration?: number;
  file_size?: number;
  mime_type?: string;
  status: 'uploaded' | 'processing' | 'completed' | 'failed';
  error_message?: string;
  metadata?: object;
  created_at: Date;
  updated_at: Date;
}

interface RecordingCreationAttributes
  extends Optional<
    RecordingAttributes,
    | 'id'
    | 'duration'
    | 'file_size'
    | 'mime_type'
    | 'status'
    | 'error_message'
    | 'metadata'
    | 'created_at'
    | 'updated_at'
  > {}

class Recording extends Model<RecordingAttributes, RecordingCreationAttributes>
  implements RecordingAttributes {
  public id!: number;
  public patient_id!: number;
  public user_id!: number;
  public file_url!: string;
  public file_path!: string;
  public file_name!: string;
  public duration?: number;
  public file_size?: number;
  public mime_type?: string;
  public status!: 'uploaded' | 'processing' | 'completed' | 'failed';
  public error_message?: string;
  public metadata?: object;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Recording.init(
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
    file_url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    file_path: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    file_name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Duration in seconds',
    },
    file_size: {
      type: DataTypes.BIGINT,
      allowNull: true,
      comment: 'File size in bytes',
    },
    mime_type: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('uploaded', 'processing', 'completed', 'failed'),
      defaultValue: 'uploaded',
    },
    error_message: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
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
    tableName: 'recordings',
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
        fields: ['status'],
      },
      {
        fields: ['created_at'],
      },
    ],
  }
);

export default Recording;
