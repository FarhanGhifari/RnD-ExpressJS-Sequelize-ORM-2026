module.exports = (repositories) => {
  const { userRepository } = repositories;

  async function execute(id, data) {
    // Cek user ada
    const existing = await userRepository.showUser(id);
    if (!existing) {
      const error = new Error("User tidak ditemukan");
      error.statusCode = 404;
      throw error;
    }

    // Cek email duplikat jika email diubah
    if (data.email && data.email !== existing.email) {
      const emailTaken = await userRepository.findByEmail(data.email);
      if (emailTaken) {
        const error = new Error("Email sudah digunakan user lain");
        error.statusCode = 409;
        throw error;
      }
    }

    const user = await userRepository.updateUser(id, data);

    return { data: user };
  }

  return { execute };
};
