module.exports = (sequelize, DataTypes) => {
  const Annotation = sequelize.define("Annotation", {
    content: {
      type: DataTypes.STRING,
      allownull: false,
    },
  });

  Annotation.associate = (models) => {
    Annotation.belongsTo(models.User);
    Annotation.belongsTo(models.Verse);
  };

  return Annotation;
};
