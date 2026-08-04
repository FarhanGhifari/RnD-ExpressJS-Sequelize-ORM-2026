const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const User = sequelize.define(
    "User",
    {
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: { msg: "Nama tidak boleh kosong" },
          len: { args: [2, 100], msg: "Nama harus antara 2 hingga 100 karakter" },
        },
      },
      email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: {
          msg: "Email sudah terdaftar",
        },
        validate: {
          notEmpty: { msg: "Email tidak boleh kosong" },
          isEmail: { msg: "Format email tidak valid" },
        },
      },
    },
    {
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      tableName: "users",
    }
  );

  User.associate = (models) => {
    User.hasMany(models.post, {
      foreignKey: "user_id",
      as: "posts",
    });

    User.hasMany(models.comment, {
      foreignKey: "user_id",
      as: "comments",
    });
  };

  return User;
};
