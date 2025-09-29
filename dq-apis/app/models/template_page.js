const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const TemplatePage = sequelize.define('TemplatePage', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    template_id: { type: DataTypes.STRING(50), allowNull: false },
    name: { type: DataTypes.STRING(100), allowNull: false },
    path: { type: DataTypes.STRING(255), allowNull: false }
    // Removed page_components array - now using junction table
  }, {
    tableName: 'template_pages',
    timestamps: false,
    indexes: [
      { fields: ['template_id'] },
      { unique: true, fields: ['template_id', 'path'] },
    ],
  });

  TemplatePage.associate = (models) => {
    TemplatePage.belongsTo(models.Template, { foreignKey: 'template_id', onDelete: 'CASCADE' });
    TemplatePage.belongsToMany(models.Component, {
      through: models.TemplatePageComponent,
      foreignKey: 'template_page_id'
    });
    TemplatePage.hasMany(models.TemplatePageComponent, {
      foreignKey: { name: 'template_page_id', allowNull: false },
      onDelete: 'CASCADE'
    });
  };

  return TemplatePage;
};