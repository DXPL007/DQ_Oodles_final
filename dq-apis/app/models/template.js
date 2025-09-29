const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Template = sequelize.define('Template', {
    id: {
      type: DataTypes.STRING(50),
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    tags: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
    author: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    preview_image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    // category_id: {
    //   type: DataTypes.INTEGER,
    //   allowNull: true,
    //   references: {
    //     model: 'template_categories',
    //     key: 'id',
    //   },
    // },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'templates',
    timestamps: false,
    indexes: [
      { fields: ['category_id'] },
    ],
  });

  Template.associate = (models) => {
    Template.belongsTo(models.TemplateCategory, { 
      foreignKey: { name: 'category_id', allowNull: true }, 
      onDelete: 'RESTRICT' 
    });
    Template.hasMany(models.TemplatePage, { foreignKey: 'template_id', onDelete: 'CASCADE' });
    Template.hasMany(models.Project, { 
      foreignKey: { name: 'template_id', allowNull: true }, 
      onDelete: 'SET NULL' 
    });
  };

  return Template;
};