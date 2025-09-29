const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const FormSubmission = sequelize.define('FormSubmission', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    project_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'projects',
        key: 'id',
      },
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    form_type: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'newsletter',
      validate: {
        isIn: [['newsletter', 'contact', 'inquiry', 'other', 'contact_form']],
      },
    },
    form_data: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: {},
    },
    ip_address: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
    user_agent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: 'active',
      validate: {
        isIn: [['active', 'unsubscribed', 'bounced', 'spam']],
      },
    },
  }, {
    tableName: 'form_submissions',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      { fields: ['project_id'] },
      { fields: ['email'] },
      { fields: ['form_type'] },
      { fields: ['status'] },
      { fields: ['created_at'] },
    ],
  });

  FormSubmission.associate = (models) => {
    FormSubmission.belongsTo(models.Project, { 
      foreignKey: 'project_id', 
      as: 'project' 
    });
  };

  return FormSubmission;
};
