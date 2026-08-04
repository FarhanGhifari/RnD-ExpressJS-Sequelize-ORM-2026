"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("posts", [
      {
        title: "Belajar Express.js dari Nol",
        content: "Express.js adalah framework web minimalis untuk Node.js yang memudahkan pembuatan API dan aplikasi web.",
        status: "published",
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        title: "Mengenal Sequelize ORM",
        content: "Sequelize adalah ORM berbasis Promise untuk Node.js yang mendukung PostgreSQL, MySQL, MariaDB, SQLite, dan MSSQL.",
        status: "published",
        user_id: 1,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        title: "Clean Architecture di Node.js",
        content: "Clean Architecture memisahkan kode menjadi beberapa layer: entities, use cases, interface adapters, dan frameworks.",
        status: "draft",
        user_id: 2,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);

    // Post-Tags relations
    await queryInterface.bulkInsert("post_tags", [
      { post_id: 1, tag_id: 1 }, // Express.js -> JavaScript
      { post_id: 1, tag_id: 5 }, // Express.js -> Express
      { post_id: 2, tag_id: 3 }, // Sequelize  -> Sequelize
      { post_id: 2, tag_id: 4 }, // Sequelize  -> PostgreSQL
      { post_id: 3, tag_id: 2 }, // Clean Arch -> Node.js
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("post_tags", null, {});
    await queryInterface.bulkDelete("posts", null, {});
  },
};
