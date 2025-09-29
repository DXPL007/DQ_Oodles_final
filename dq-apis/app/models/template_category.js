const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const TemplateCategory = sequelize.define('TemplateCategory', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  }, {
    tableName: 'template_categories',
    timestamps: false,
  });

  TemplateCategory.associate = (models) => {
    TemplateCategory.hasMany(models.Template, { 
      foreignKey: { name: 'category_id', allowNull: true }, 
      onDelete: 'RESTRICT' 
    });
  };

  return TemplateCategory;
};