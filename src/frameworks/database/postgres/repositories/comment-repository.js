module.exports = (models) => {
  const { comment: CommentModel, sequelize } = models;

  async function runInTransaction(callback) {
    return await sequelize.transaction(callback);
  }

  async function indexComments(params = {}, options = {}) {
    const { post_id, page = 1, limit = 10 } = params;
    const offset = (page - 1) * limit;

    const where = {};

    if (post_id) {
      where.post_id = parseInt(post_id);
    }

    const { rows, count } = await CommentModel.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["id", "DESC"]],
      include: [
        {
          model: models.user,
          as: "user",
          attributes: ["id", "name"],
        },
      ],
      ...options,
    });

    return {
      rows: rows.map((m) => (m.toJSON ? m.toJSON() : m)),
      count,
    };
  }

  async function createComment(data, options = {}) {
    const item = await CommentModel.create(data, options);
    return item.toJSON ? item.toJSON() : item;
  }

  async function destroyComment(id, options = {}) {
    const deleted = await CommentModel.destroy({
      where: { id: parseInt(id) },
      ...options,
    });
    return deleted;
  }

  return {
    runInTransaction,
    indexComments,
    createComment,
    destroyComment,
  };
};
