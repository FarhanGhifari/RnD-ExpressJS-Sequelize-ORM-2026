module.exports = (useCases) => {
  const {
    indexUser,
    showUser,
    createUser,
    updateUser,
    destroyUser,
  } = useCases;

  async function index(req, res, next) {
    try {
      const result = await indexUser.execute(req.query);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function show(req, res, next) {
    try {
      const result = await showUser.execute(req.params.id);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function create(req, res, next) {
    try {
      const result = await createUser.execute(req.body);
      return res.status(201).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function update(req, res, next) {
    try {
      const result = await updateUser.execute(req.params.id, req.body);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function destroy(req, res, next) {
    try {
      const result = await destroyUser.execute(req.params.id);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  return { index, show, create, update, destroy };
};
