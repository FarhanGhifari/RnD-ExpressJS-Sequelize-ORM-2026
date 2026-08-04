module.exports = (useCases) => {
  const {
    indexPost,
    showPost,
    createPost,
    updatePost,
    destroyPost,
  } = useCases;

  async function index(req, res, next) {
    try {
      const result = await indexPost.execute(req.query);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function show(req, res, next) {
    try {
      const result = await showPost.execute(req.params.id);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function create(req, res, next) {
    try {
      const result = await createPost.execute(req.body);
      return res.status(201).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function update(req, res, next) {
    try {
      const result = await updatePost.execute(req.params.id, req.body);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function destroy(req, res, next) {
    try {
      const result = await destroyPost.execute(req.params.id);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  return { index, show, create, update, destroy };
};
