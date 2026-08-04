module.exports = (repositories) => {
  const { postRepository } = repositories;

  async function execute(data) {
    const { title, content, user_id, status, tag_ids } = data;

    // Validasi bisnis
    if (!title || !content || !user_id) {
      const error = new Error("Title, content, dan user_id wajib diisi");
      error.statusCode = 400;
      throw error;
    }

    // Menggunakan Managed Sequelize Transaction untuk menjamin ACID Atomicity
    const fullPost = await postRepository.runInTransaction(async (transaction) => {
      const post = await postRepository.createPost(
        {
          title,
          content,
          user_id,
          status: status || "draft",
        },
        { transaction }
      );

      // Attach tags jika ada dalam transaksi yang sama
      if (tag_ids && Array.isArray(tag_ids) && tag_ids.length > 0) {
        await postRepository.setTags(post.id, tag_ids, { transaction });
      }

      return await postRepository.showPost(post.id, { transaction });
    });

    return { data: fullPost };
  }

  return { execute };
};
