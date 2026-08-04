module.exports = (repositories) => {
  const { userRepository } = repositories;

  async function execute(queryParams = {}) {
    const { search, page = 1, limit = 10 } = queryParams;
    const parsedPage = Math.max(1, parseInt(page) || 1);
    const parsedLimit = Math.min(100, Math.max(1, parseInt(limit) || 10));

    const result = await userRepository.indexUsers({
      search,
      page: parsedPage,
      limit: parsedLimit,
    });

    const totalPages = Math.ceil(result.count / parsedLimit);

    return {
      data: result.rows,
      meta: {
        current_page: parsedPage,
        total_items: result.count,
        total_pages: totalPages,
      },
    };
  }

  return { execute };
};
