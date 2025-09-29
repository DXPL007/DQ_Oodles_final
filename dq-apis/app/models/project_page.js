const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ProjectPage = sequelize.define('ProjectPage', {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
    project_id: { type: DataTypes.UUID, allowNull: false },
    name: { type: DataTypes.STRING(100), allowNull: false },
    path: { type: DataTypes.STRING(255), allowNull: false }
    // Removed page_components array - now using junction table
  }, {
    tableName: 'project_pages',
    timestamps: false,
    indexes: [
      { fields: ['project_id'] },
      { unique: true, fields: ['project_id', 'path'] },
    ],
  });

  ProjectPage.associate = (models) => {
    ProjectPage.belongsTo(models.Project, { foreignKey: 'project_id', as: 'project' });
    ProjectPage.hasMany(models.ProjectPageComponent, { foreignKey: 'project_page_id', as: 'components' });
  };

  return ProjectPage;
};