// project category model definition

module.exports = (sequelize, Sequelize) => {
  const ProjectCategory = sequelize.define(
    "project_category",
    {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: true,
          len: [1, 100], // Name length between 1 and 100 characters
        },
      },
      description: {
        type: Sequelize.STRING,
      },
      top_picks: {
        type: Sequelize.BOOLEAN,
        validate: {
          isIn: [[true, false]],
        },
        allowNull: false,
        defaultValue: false,
      },
    },
    {
      tableName: 'project_categories',
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  ProjectCategory.associate = (models) => {
    // ProjectCategory.hasMany(models.Project, { this was the old logic now will not save category_id but will save string category_name if category is not present then we will not make a one in this table
    //   foreignKey: { name: 'category_id', allowNull: true }, 
    //   onDelete: 'SET NULL' 
    // });
  };

  return ProjectCategory;
};