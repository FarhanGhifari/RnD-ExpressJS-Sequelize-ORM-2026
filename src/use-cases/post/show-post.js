module.exports = (repositories) => {
  const { postRepository } = repositories;

  async function execute(id) {
    const post = await postRepository.showPost(id);

    if (!post) {
      const error = new Error("Post tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }

    return { data: post };
  }

  return { execute };
};
