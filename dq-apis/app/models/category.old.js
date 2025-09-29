// project category model definition

module.exports = (sequelize, Sequelize) => {
  const Category = sequelize.define(
    "category",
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
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  Category.associate = (models) => {
    Category.hasMany(models.Project, { 
      foreignKey: { name: 'category_id', allowNull: true }, 
      onDelete: 'SET NULL' 
    });
  };

  return Category;
};
