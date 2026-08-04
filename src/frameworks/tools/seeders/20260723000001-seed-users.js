"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("users", [
      {
        name: "Farhan",
        email: "farhan@mail.com",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "Budi",
        email: "budi@mail.com",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "Siti",
        email: "siti@mail.com",
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", null, {});
  },
};
