module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    username: {
      type: DataTypes.STRING,
      allownull: false,
    },
    email: {
      type: DataTypes.STRING,
      allownull: false,
    },
    passwordHash: {
      type: DataTypes.STRING,
      allownull: false,
    },
  });

  User.associate = (models) => {
    User.hasMany(models.Annotation);
  };

  return User;
};
