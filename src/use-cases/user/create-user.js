module.exports = (repositories) => {
  const { userRepository } = repositories;

  async function execute(data) {
    const { name, email } = data;

    // Validasi bisnis: field wajib
    if (!name || !email) {
      const error = new Error("Name dan email wajib diisi");
      error.statusCode = 400;
      throw error;
    }

    // Validasi bisnis: cek email duplikat
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      const error = new Error("Email sudah terdaftar");
      error.statusCode = 409;
      throw error;
    }

    const user = await userRepository.createUser({ name, email });

    return { data: user };
  }

  return { execute };
};
