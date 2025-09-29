const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ProjectPageComponent = sequelize.define('ProjectPageComponent', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    project_page_id: { type: DataTypes.UUID, allowNull: false },
    component_id: { type: DataTypes.INTEGER, allowNull: false },
    ai_instructions: { type: DataTypes.JSONB, allowNull: true },
    order_index: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    data: { type: DataTypes.JSONB, allowNull: false },
    properties: { type: DataTypes.JSONB, allowNull: false }
  }, {
    tableName: 'project_page_components',
    timestamps: false,
    // indexes: [
    //   { fields: ['project_page_id'] },
    //   { unique: true, fields: ['project_page_id'] },
    // ],
  });

  ProjectPageComponent.associate = (models) => {
    ProjectPageComponent.belongsTo(models.ProjectPage, { foreignKey: 'project_page_id', as: 'page' });
    ProjectPageComponent.belongsTo(models.Component, { foreignKey: 'component_id', as: 'component' });
  };

  return ProjectPageComponent;
};