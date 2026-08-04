module.exports = (models) => {
  const { user: UserModel, sequelize } = models;
  const { Op } = require("sequelize");

  async function runInTransaction(callback) {
    return await sequelize.transaction(callback);
  }

  async function indexUsers(params = {}, options = {}) {
    const { search, page = 1, limit = 10 } = params;
    const offset = (page - 1) * limit;

    const where = {};

    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const { rows, count } = await UserModel.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["id", "ASC"]],
      ...options,
    });

    return {
      rows: rows.map((m) => (m.toJSON ? m.toJSON() : m)),
      count,
    };
  }

  async function showUser(id, options = {}) {
    const item = await UserModel.findByPk(parseInt(id), {
      include: [
        {
          model: models.post,
          as: "posts",
        },
      ],
      ...options,
    });
    return item ? (item.toJSON ? item.toJSON() : item) : null;
  }

  async function createUser(data, options = {}) {
    const item = await UserModel.create(data, options);
    return item.toJSON ? item.toJSON() : item;
  }

  async function updateUser(id, data, options = {}) {
    await UserModel.update(data, {
      where: { id: parseInt(id) },
      ...options,
    });
    return showUser(id, options);
  }

  async function destroyUser(id, options = {}) {
    const deleted = await UserModel.destroy({
      where: { id: parseInt(id) },
      ...options,
    });
    return deleted;
  }

  async function findByEmail(email, options = {}) {
    const item = await UserModel.findOne({ where: { email }, ...options });
    return item ? (item.toJSON ? item.toJSON() : item) : null;
  }

  return {
    runInTransaction,
    indexUsers,
    showUser,
    createUser,
    updateUser,
    destroyUser,
    findByEmail,
  };
};
