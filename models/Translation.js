module.exports = (sequelize, DataTypes) => {
  const Translation = sequelize.define("Translation", {
    language: {
      type: DataTypes.STRING,
      allownull: false,
    },
    transtlator: {
      type: DataTypes.STRING,
      allownull: false,
    },
    translationDate: {
      type: DataTypes.DATE,
      allownull: false,
    },
    description: {
      type: DataTypes.STRING,
      allownull: false,
    },
  });

  Translation.associate = (models) => {
    Translation.belongsTo(models.Verse);
  };

  return Translation;
};
