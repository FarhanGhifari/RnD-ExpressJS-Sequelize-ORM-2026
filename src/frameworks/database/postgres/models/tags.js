const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Tag = sequelize.define(
    "Tag",
    {
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: {
          msg: "Nama tag sudah terdaftar",
        },
        validate: {
          notEmpty: { msg: "Nama tag tidak boleh kosong" },
        },
      },
    },
    {
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      tableName: "tags",
    }
  );

  Tag.associate = (models) => {
    Tag.belongsToMany(models.post, {
      through: models.postTag,
      foreignKey: "tag_id",
      otherKey: "post_id",
      as: "posts",
    });
  };

  return Tag;
};
