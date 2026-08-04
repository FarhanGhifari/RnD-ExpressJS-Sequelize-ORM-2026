module.exports = (models) => {
  const { post: PostModel, sequelize } = models;
  const { Op } = require("sequelize");

  async function runInTransaction(callback) {
    return await sequelize.transaction(callback);
  }

  async function indexPosts(params = {}, options = {}) {
    const { search, status, page = 1, limit = 10 } = params;
    const offset = (page - 1) * limit;

    const where = {};

    if (search) {
      where.title = { [Op.iLike]: `%${search}%` };
    }

    if (status) {
      where.status = status;
    }

    const { rows, count } = await PostModel.findAndCountAll({
      where,
      distinct: true,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["id", "DESC"]],
      include: [
        {
          model: models.user,
          as: "user",
          attributes: ["id", "name", "email"],
        },
        {
          model: models.tag,
          as: "tags",
          attributes: ["id", "name"],
          through: { attributes: [] },
        },
      ],
      ...options,
    });

    return {
      rows: rows.map((m) => (m.toJSON ? m.toJSON() : m)),
      count,
    };
  }

  async function showPost(id, options = {}) {
    const item = await PostModel.findByPk(parseInt(id), {
      include: [
        {
          model: models.user,
          as: "user",
          attributes: ["id", "name", "email"],
        },
        {
          model: models.comment,
          as: "comments",
          include: [
            {
              model: models.user,
              as: "user",
              attributes: ["id", "name"],
            },
          ],
        },
        {
          model: models.tag,
          as: "tags",
          attributes: ["id", "name"],
          through: { attributes: [] },
        },
      ],
      ...options,
    });
    return item ? (item.toJSON ? item.toJSON() : item) : null;
  }

  async function createPost(data, options = {}) {
    const item = await PostModel.create(data, options);
    return item.toJSON ? item.toJSON() : item;
  }

  async function updatePost(id, data, options = {}) {
    await PostModel.update(data, {
      where: { id: parseInt(id) },
      ...options,
    });
    return showPost(id, options);
  }

  async function destroyPost(id, options = {}) {
    const deleted = await PostModel.destroy({
      where: { id: parseInt(id) },
      ...options,
    });
    return deleted;
  }

  async function setTags(postId, tagIds, options = {}) {
    const post = await PostModel.findByPk(parseInt(postId), options);
    if (post) {
      await post.setTags(tagIds, options);
    }
  }

  return {
    runInTransaction,
    indexPosts,
    showPost,
    createPost,
    updatePost,
    destroyPost,
    setTags,
  };
};
