module.exports = (useCases) => {
  const {
    indexComment,
    createComment,
    destroyComment,
  } = useCases;

  async function index(req, res, next) {
    try {
      const result = await indexComment.execute(req.query);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function create(req, res, next) {
    try {
      const result = await createComment.execute(req.body);
      return res.status(201).json(result);
    } catch (e) {
      next(e);
    }
  }

  async function destroy(req, res, next) {
    try {
      const result = await destroyComment.execute(req.params.id);
      return res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  }

  return { index, create, destroy };
};
