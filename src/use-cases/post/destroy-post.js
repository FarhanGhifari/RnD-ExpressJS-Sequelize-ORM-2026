module.exports = (repositories) => {
  const { postRepository } = repositories;

  async function execute(id) {
    const existing = await postRepository.showPost(id);
    if (!existing) {
      const error = new Error("Post tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }

    await postRepository.destroyPost(id);

    return { message: "Post berhasil dihapus" };
  }

  return { execute };
};
