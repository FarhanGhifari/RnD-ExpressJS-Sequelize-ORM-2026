module.exports = (repositories) => {
  const { userRepository } = repositories;

  async function execute(id) {
    const existing = await userRepository.showUser(id);
    if (!existing) {
      const error = new Error("User tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }

    await userRepository.destroyUser(id);

    return { message: "User berhasil dihapus" };
  }

  return { execute };
};
