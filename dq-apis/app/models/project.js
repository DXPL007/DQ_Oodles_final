  const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Project = sequelize.define('Project', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    security_code: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    font_style: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: [['minimalistic', 'elegant', 'creative', 'professional']],
      },
    },
    description: { type: DataTypes.TEXT, allowNull: true },
    // domain: {
    //   type: DataTypes.STRING,
    //   unique: true,
    // },
    // custom_domain: {
    //   type: DataTypes.STRING,
    //   unique: true,
    // },
    // status: {
    //   type: DataTypes.STRING,
    //   defaultValue: 'draft',
    //   allowNull: false,
    //   validate: {
    //     isIn: [['draft', 'publish', 'trash']],
    //   },
    // },
    // embed_scripts_head: {
    //   type: DataTypes.STRING,
    // },
    // embed_scripts_bodystart: {
    //   type: DataTypes.STRING,
    // },
    // embed_scripts_bodyend: {
    //   type: DataTypes.STRING,
    // },
    // seo_title: {
    //   type: DataTypes.STRING,
    // },
    // seo_description: {
    //   type: DataTypes.TEXT,
    // },
    // seo_keywords: {
    //   type: DataTypes.STRING,
    // },
    // thread_id: {
    //   type: DataTypes.STRING,
    // },
    // font_family: {
    //   type: DataTypes.STRING,
    // },
    // colors: {
    //   type: DataTypes.JSON,
    // },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    template_id: {
      type: DataTypes.STRING,
      allowNull: true,
      references: {
        model: 'templates',
        key: 'id',
      },
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true,  // Simple string, no foreign key to project_categories
    },
  }, {
    tableName: 'projects',
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      { fields: ['template_id'] },
      { fields: ['user_id'] },
    ],
  });

  Project.associate = (models) => {
    Project.belongsTo(models.User, { 
      foreignKey: { name: 'user_id', allowNull: false }, 
      onDelete: 'CASCADE' 
    });

    // agar category is not present in the project_category table then we will just save the category_name as string in the project table 
    // Project.belongsTo(models.ProjectCategory, { old logic now will not save category_id but will save string category_name
    //   foreignKey: { name: 'category_id', allowNull: true }, 
    //   onDelete: 'SET NULL' 
    // });
    
    Project.belongsTo(models.Template, { 
      foreignKey: { name: 'template_id', allowNull: true }, 
      onDelete: 'SET NULL' 
    });

    // Project.hasMany(models.ProjectPage, { 
    //   foreignKey: { name: 'project_id', allowNull: false }, 
    //   onDelete: 'CASCADE' 
    // });
    Project.hasMany(models.ProjectPage, { foreignKey: 'project_id', as: 'pages' });

    Project.hasMany(models.Media, {
      foreignKey: { name: 'project_id', allowNull: false },
      onDelete: 'CASCADE'
    });
  };

  return Project;
};