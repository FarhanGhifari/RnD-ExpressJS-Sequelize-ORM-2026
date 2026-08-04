const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Comment = sequelize.define(
    "Comment",
    {
      body: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Komentar tidak boleh kosong" },
        },
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: { msg: "User ID harus berupa angka integer" },
        },
      },
      post_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: { msg: "Post ID harus berupa angka integer" },
        },
      },
    },
    {
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      tableName: "comments",
    }
  );

  Comment.associate = (models) => {
    Comment.belongsTo(models.user, {
      foreignKey: "user_id",
      as: "user",
    });

    Comment.belongsTo(models.post, {
      foreignKey: "post_id",
      as: "post",
    });
  };

  return Comment;
};
