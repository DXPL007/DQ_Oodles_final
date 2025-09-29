const bcrypt = require('bcrypt')

module.exports = (sequelize, Sequelize) => {
  const User = sequelize.define(
    "user",
    {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
      },
      id_number: {
        type: Sequelize.INTEGER,
        unique: true,
        get() {
          return this.getDataValue('id_number') ? this.getDataValue('id_number').toString().padStart(6, '0') : null;
        }
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false,
        validate: {
          min: [8]
        },
        set(value) {
          this.setDataValue('password', bcrypt.hashSync(value, 10))
        }
      },
      first_name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      last_name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      full_name: {
        type: Sequelize.VIRTUAL,
        get() {
          return `${this.getDataValue("first_name")} ${this.getDataValue("last_name")}`.trim();
        },
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: { args: true, msg: "Account already exists with this email" },
        validate: {
          isEmail: { args: true, msg: "Invalid email format" },
        },
      },
      phone_number: {
        type: Sequelize.STRING,
        allowNull: true,
        unique: {
          args: true,
          msg: "Account already exists with this phone number",
        },
        validate: {
          isNumeric: true,
          len: [10, 15],
        },
      },
      gender: {
        type: Sequelize.STRING,
        validate: {
          isIn: [["male", "female", "other"]],
        },
      },
      status: {
        type: Sequelize.STRING,
        validate: {
          isIn: [["active", "suspended", "pending"]],
        },
      },
      role: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: "admin",
        validate: {
          isIn: [["super_admin", "admin", "user"]],
        },
      },
    },
    {
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  )

  /**
	 * Hook to generate id_number before creating a new service
	 */
  User.beforeCreate(async (user, options) => {
    const count = await User.count();
    user.setDataValue('id_number', count + 1);
  });

  User.associate = (models) => {
    User.hasMany(models.Project, { 
      foreignKey: { name: 'user_id', allowNull: false }, 
      onDelete: 'CASCADE' 
    });
    User.hasMany(models.SecurityToken, { 
      foreignKey: { name: 'user_id', allowNull: false }, 
      onDelete: 'CASCADE' 
    });

    User.hasMany(models.Media, {
      foreignKey: { name: 'user_id', allowNull: false },
      onDelete: 'CASCADE'
    });
  };

  return User
}