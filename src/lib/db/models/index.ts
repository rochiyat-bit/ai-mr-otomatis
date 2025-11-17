import User from './user.model';
import Patient from './patient.model';
import Recording from './recording.model';
import Transcription from './transcription.model';
import MedicalRecord from './medical-record.model';
import AuditLog from './audit-log.model';

// Define associations
export function setupAssociations() {
  // User associations
  User.hasMany(Patient, {
    foreignKey: 'user_id',
    as: 'patients',
    onDelete: 'CASCADE',
  });

  User.hasMany(Recording, {
    foreignKey: 'user_id',
    as: 'recordings',
    onDelete: 'CASCADE',
  });

  User.hasMany(MedicalRecord, {
    foreignKey: 'user_id',
    as: 'medical_records',
    onDelete: 'CASCADE',
  });

  User.hasMany(AuditLog, {
    foreignKey: 'user_id',
    as: 'audit_logs',
  });

  // Patient associations
  Patient.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'doctor',
  });

  Patient.hasMany(Recording, {
    foreignKey: 'patient_id',
    as: 'recordings',
    onDelete: 'CASCADE',
  });

  Patient.hasMany(MedicalRecord, {
    foreignKey: 'patient_id',
    as: 'medical_records',
    onDelete: 'CASCADE',
  });

  // Recording associations
  Recording.belongsTo(Patient, {
    foreignKey: 'patient_id',
    as: 'patient',
  });

  Recording.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'doctor',
  });

  Recording.hasOne(Transcription, {
    foreignKey: 'recording_id',
    as: 'transcription',
    onDelete: 'CASCADE',
  });

  // Transcription associations
  Transcription.belongsTo(Recording, {
    foreignKey: 'recording_id',
    as: 'recording',
  });

  Transcription.hasOne(MedicalRecord, {
    foreignKey: 'transcription_id',
    as: 'medical_record',
    onDelete: 'SET NULL',
  });

  // MedicalRecord associations
  MedicalRecord.belongsTo(Patient, {
    foreignKey: 'patient_id',
    as: 'patient',
  });

  MedicalRecord.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'doctor',
  });

  MedicalRecord.belongsTo(Transcription, {
    foreignKey: 'transcription_id',
    as: 'transcription',
  });

  // AuditLog associations
  AuditLog.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'user',
  });
}

// Initialize associations
setupAssociations();

// Export models
export { User, Patient, Recording, Transcription, MedicalRecord, AuditLog };

// Export sequelize instance
export { sequelize } from '../sequelize';
