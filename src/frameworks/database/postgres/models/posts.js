const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Post = sequelize.define(
    "Post",
    {
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
          notEmpty: { msg: "Judul post tidak boleh kosong" },
          len: { args: [3, 255], msg: "Judul post harus antara 3 hingga 255 karakter" },
        },
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Konten post tidak boleh kosong" },
        },
      },
      status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: "draft",
        validate: {
          isIn: {
            args: [["draft", "published", "archived"]],
            msg: "Status harus salah satu dari: draft, published, atau archived",
          },
        },
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: { msg: "User ID harus berupa angka integer" },
        },
      },
    },
    {
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      tableName: "posts",
    }
  );

  Post.associate = (models) => {
    Post.belongsTo(models.user, {
      foreignKey: "user_id",
      as: "user",
    });

    Post.hasMany(models.comment, {
      foreignKey: "post_id",
      as: "comments",
    });

    Post.belongsToMany(models.tag, {
      through: models.postTag,
      foreignKey: "post_id",
      otherKey: "tag_id",
      as: "tags",
    });
  };

  return Post;
};
