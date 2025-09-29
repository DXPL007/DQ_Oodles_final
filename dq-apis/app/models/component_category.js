const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ComponentCategory = sequelize.define('ComponentCategory', {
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
    tableName: 'component_categories',
    timestamps: false,
  });

  ComponentCategory.associate = (models) => {
    ComponentCategory.hasMany(models.Component, { 
      foreignKey: { name: 'category_id', allowNull: true }, 
      onDelete: 'RESTRICT' 
    });
  };

  return ComponentCategory;
};