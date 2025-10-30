module.exports = (sequelize, DataTypes) => {
  const Chapter = sequelize.define("Chapter", {
    chapterNumber: {
      type: DataTypes.INTEGER,
      allownull: false,
    },
  });

  Chapter.associate = (models) => {
    Chapter.belongsTo(models.Book);
    Chapter.hasMany(models.Verse);
  };

  return Chapter;
};
