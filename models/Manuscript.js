module.exports = (sequelize, DataTypes) => {
  const Manuscript = sequelize.define("Manuscript", {
    title: {
      type: DataTypes.STRING,
      allownull: false,
    },
    language: {
      type: DataTypes.STRING,
      allownull: false,
    },
    date: {
      type: DataTypes.DATE,
      allownull: false,
    },
    origin: {
      type: DataTypes.STRING,
      allownull: false,
    },
    description: {
      type: DataTypes.STRING,
      allownull: false,
    },
    digitalcopyURL: {
      type: DataTypes.STRING,
      allownull: false,
    },
  });

  Manuscript.associate = (models) => {
    Manuscript.hasMany(models.Book);
  };

  return Manuscript;
};
