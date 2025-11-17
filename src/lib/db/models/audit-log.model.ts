import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../sequelize';

interface AuditLogAttributes {
  id: number;
  user_id?: number;
  action: string;
  entity_type: string;
  entity_id: number;
  old_values?: object;
  new_values?: object;
  ip_address?: string;
  user_agent?: string;
  created_at: Date;
}

interface AuditLogCreationAttributes
  extends Optional<
    AuditLogAttributes,
    'id' | 'user_id' | 'old_values' | 'new_values' | 'ip_address' | 'user_agent' | 'created_at'
  > {}

class AuditLog extends Model<AuditLogAttributes, AuditLogCreationAttributes>
  implements AuditLogAttributes {
  public id!: number;
  public user_id?: number;
  public action!: string;
  public entity_type!: string;
  public entity_id!: number;
  public old_values?: object;
  public new_values?: object;
  public ip_address?: string;
  public user_agent?: string;
  public readonly created_at!: Date;
}

AuditLog.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    action: {
      type: DataTypes.STRING(100),
      allowNull: false,
      comment: 'create, update, delete, view',
    },
    entity_type: {
      type: DataTypes.STRING(50),
      allowNull: false,
      comment: 'patient, recording, medical_record, transcription',
    },
    entity_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    old_values: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    new_values: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    ip_address: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    user_agent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'audit_logs',
    timestamps: false,
    underscored: true,
    indexes: [
      {
        fields: ['user_id'],
      },
      {
        fields: ['entity_type', 'entity_id'],
      },
      {
        fields: ['created_at'],
      },
    ],
  }
);

export default AuditLog;
