const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const PostTag = sequelize.define(
    "PostTag",
    {
      post_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      tag_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      timestamps: false,
      tableName: "post_tags",
    }
  );

  return PostTag;
};
