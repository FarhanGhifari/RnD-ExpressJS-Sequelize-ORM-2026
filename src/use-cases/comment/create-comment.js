module.exports = (repositories) => {
  const { commentRepository } = repositories;

  async function execute(data) {
    const { body, user_id, post_id } = data;

    if (!body || !user_id || !post_id) {
      const error = new Error("Body, user_id, dan post_id wajib diisi");
      error.statusCode = 400;
      throw error;
    }

    const comment = await commentRepository.createComment({
      body,
      user_id,
      post_id,
    });

    return { data: comment };
  }

  return { execute };
};
