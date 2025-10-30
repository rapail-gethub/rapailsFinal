module.exports = (sequelize, DataTypes) => {
  const Verse = sequelize.define("Verse", {
    verseNumber: {
      type: DataTypes.INTEGER,
      allownull: false,
    },
    text: {
      type: DataTypes.STRING,
      allownull: false,
    },
  });

  Verse.associate = (models) => {
    Verse.belongsTo(models.Chapter);
    Verse.hasMany(models.Translation);
    Verse.hasMany(models.Annotation);
  };

  return Verse;
};
