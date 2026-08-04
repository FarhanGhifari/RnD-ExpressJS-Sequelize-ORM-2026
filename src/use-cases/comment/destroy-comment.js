module.exports = (repositories) => {
  const { commentRepository } = repositories;

  async function execute(id) {
    const deleted = await commentRepository.destroyComment(id);

    if (!deleted) {
      const error = new Error("Comment tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }

    return { message: "Comment berhasil dihapus" };
  }

  return { execute };
};
