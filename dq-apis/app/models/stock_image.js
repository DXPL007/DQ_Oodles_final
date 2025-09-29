const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const StockImage = sequelize.define('StockImage', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'stock_images',
    timestamps: false,
    indexes: [
      { fields: ['category'] },
    ],
  });

  // StockImage doesn't have foreign key relationships currently
  // StockImage.associate = (models) => {
  //   // Add associations here if needed in future
  // };

  return StockImage;
}; 