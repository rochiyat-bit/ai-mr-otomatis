import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../sequelize';

interface TranscriptionAttributes {
  id: number;
  recording_id: number;
  raw_text: string;
  formatted_text?: string;
  confidence_score?: number;
  language: string;
  word_count?: number;
  processing_time?: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error_message?: string;
  whisper_model?: string;
  segments?: object;
  created_at: Date;
  updated_at: Date;
}

interface TranscriptionCreationAttributes
  extends Optional<
    TranscriptionAttributes,
    | 'id'
    | 'formatted_text'
    | 'confidence_score'
    | 'language'
    | 'word_count'
    | 'processing_time'
    | 'status'
    | 'error_message'
    | 'whisper_model'
    | 'segments'
    | 'created_at'
    | 'updated_at'
  > {}

class Transcription extends Model<TranscriptionAttributes, TranscriptionCreationAttributes>
  implements TranscriptionAttributes {
  public id!: number;
  public recording_id!: number;
  public raw_text!: string;
  public formatted_text?: string;
  public confidence_score?: number;
  public language!: string;
  public word_count?: number;
  public processing_time?: number;
  public status!: 'pending' | 'processing' | 'completed' | 'failed';
  public error_message?: string;
  public whisper_model?: string;
  public segments?: object;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Transcription.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    recording_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: 'recordings',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    raw_text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    formatted_text: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    confidence_score: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Score from 0.00 to 100.00',
    },
    language: {
      type: DataTypes.STRING(10),
      defaultValue: 'id',
      comment: 'ISO 639-1 language code',
    },
    word_count: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    processing_time: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Processing time in milliseconds',
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed'),
      defaultValue: 'pending',
    },
    error_message: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    whisper_model: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    segments: {
      type: DataTypes.JSONB,
      allowNull: true,
      comment: 'Detailed transcription segments from Whisper',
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
    tableName: 'transcriptions',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ['recording_id'],
        unique: true,
      },
      {
        fields: ['status'],
      },
    ],
  }
);

export default Transcription;
