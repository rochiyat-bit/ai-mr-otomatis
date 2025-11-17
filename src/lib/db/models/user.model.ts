import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../sequelize';
import bcrypt from 'bcryptjs';

interface UserAttributes {
  id: number;
  email: string;
  password: string;
  name: string;
  role: 'doctor' | 'nurse' | 'admin';
  speciality?: string;
  license_no?: string;
  profile_image?: string;
  is_active: boolean;
  last_login?: Date;
  created_at: Date;
  updated_at: Date;
}

interface UserCreationAttributes
  extends Optional<
    UserAttributes,
    'id' | 'role' | 'speciality' | 'license_no' | 'profile_image' | 'is_active' | 'last_login' | 'created_at' | 'updated_at'
  > {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public email!: string;
  public password!: string;
  public name!: string;
  public role!: 'doctor' | 'nurse' | 'admin';
  public speciality?: string;
  public license_no?: string;
  public profile_image?: string;
  public is_active!: boolean;
  public last_login?: Date;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Instance methods
  async comparePassword(candidatePassword: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.password);
  }

  toJSON() {
    const values = { ...this.get() };
    delete values.password;
    return values;
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM('doctor', 'nurse', 'admin'),
      defaultValue: 'doctor',
    },
    speciality: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    license_no: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: true,
    },
    profile_image: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    last_login: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: 'created_at',
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: 'updated_at',
    },
  },
  {
    sequelize,
    tableName: 'users',
    timestamps: true,
    underscored: true,
    hooks: {
      beforeCreate: async (user: User) => {
        if (user.password) {
          const rounds = parseInt(process.env.BCRYPT_ROUNDS || '10');
          user.password = await bcrypt.hash(user.password, rounds);
        }
      },
      beforeUpdate: async (user: User) => {
        if (user.changed('password')) {
          const rounds = parseInt(process.env.BCRYPT_ROUNDS || '10');
          user.password = await bcrypt.hash(user.password, rounds);
        }
      },
    },
  }
);

export default User;
