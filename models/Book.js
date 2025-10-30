module.exports = (sequelize, DataTypes) => {
  const Book = sequelize.define("Book", {
    name: {
      type: DataTypes.STRING,
      allownull: false,
    },
    testament: {
      type: DataTypes.STRING,
      allownull: false,
    },
    order: {
      type: DataTypes.INTEGER,
      allownull: false,
    },
  });

  Book.associate = (models) => {
    Book.belongsTo(models.Manuscript);
    Book.hasMany(models.Chapter);
  };

  return Book;
};
