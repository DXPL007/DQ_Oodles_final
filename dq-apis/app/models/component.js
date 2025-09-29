const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Component = sequelize.define('Component', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    template_id: { 
      type: DataTypes.STRING(50), 
      allowNull: false,
      references: {
        model: 'templates',
        key: 'id',
      },
    },
    props_schema: { type: DataTypes.JSONB, allowNull: false },
    cdn_paths: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {
        external: { js: '', css: '' },
        standalone: { js: '', css: '' }
      }
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'components',
    timestamps: false,
    indexes: [
      { fields: ['category_id'] },
      { fields: ['template_id'] },
      // Make component names unique per template
      { 
        unique: true, 
        fields: ['name', 'template_id'],
        name: 'unique_component_per_template'
      },
    ],
  });

  Component.associate = (models) => {
    Component.belongsTo(models.Template, {
      foreignKey: { name: 'template_id', allowNull: false },
      onDelete: 'CASCADE'
    });
    Component.belongsTo(models.ComponentCategory, {
      foreignKey: { name: 'category_id', allowNull: true },
      onDelete: 'RESTRICT'
    });
    Component.belongsToMany(models.TemplatePage, {
      through: models.TemplatePageComponent,
      foreignKey: 'component_id'
    });
    Component.belongsToMany(models.ProjectPage, {
      through: models.ProjectPageComponent,
      foreignKey: 'component_id'
    });
  };

  return Component;
};
