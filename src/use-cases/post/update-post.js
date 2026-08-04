module.exports = (repositories) => {
  const { postRepository } = repositories;

  async function execute(id, data) {
    const existing = await postRepository.showPost(id);
    if (!existing) {
      const error = new Error("Post tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }

    const { tag_ids, ...postData } = data;

    // Menggunakan Managed Transaction saat update post + sync tags
    const fullPost = await postRepository.runInTransaction(async (transaction) => {
      await postRepository.updatePost(id, postData, { transaction });

      if (tag_ids && Array.isArray(tag_ids)) {
        await postRepository.setTags(id, tag_ids, { transaction });
      }

      return await postRepository.showPost(id, { transaction });
    });

    return { data: fullPost };
  }

  return { execute };
};
