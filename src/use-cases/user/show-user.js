module.exports = (repositories) => {
  const { userRepository } = repositories;

  async function execute(id) {
    const user = await userRepository.showUser(id);

    if (!user) {
      const error = new Error("User tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }

    return { data: user };
  }

  return { execute };
};
