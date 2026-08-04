"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("comments", [
      {
        body: "Artikel yang sangat membantu, terima kasih!",
        user_id: 2,
        post_id: 1,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        body: "Kapan lanjutan tutorialnya?",
        user_id: 3,
        post_id: 1,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        body: "Sequelize memang powerful, tapi harus hati-hati dengan N+1 query.",
        user_id: 3,
        post_id: 2,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("comments", null, {});
  },
};
