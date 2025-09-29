// models/TemplatePageComponent.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const TemplatePageComponent = sequelize.define('TemplatePageComponent', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    template_page_id: { type: DataTypes.INTEGER, allowNull: false },
    component_id: { type: DataTypes.INTEGER, allowNull: false },
    ai_instructions: { type: DataTypes.JSONB, allowNull: true },
    order_index: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    default_data: { type: DataTypes.JSONB, allowNull: false },
    default_properties: { type: DataTypes.JSONB, allowNull: false }
  }, {
    tableName: 'template_page_components',
    timestamps: false
  });

  TemplatePageComponent.associate = (models) => {
    TemplatePageComponent.belongsTo(models.TemplatePage, {
      foreignKey: { name: 'template_page_id', allowNull: false },
      onDelete: 'CASCADE'
    });

    TemplatePageComponent.belongsTo(models.Component, {
      foreignKey: { name: 'component_id', allowNull: false },
      onDelete: 'CASCADE'
    });
  };


  return TemplatePageComponent;
};
