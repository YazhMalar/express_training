/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    await queryInterface.bulkInsert('Companies', [
      {
        company_name: 'Rootquotient',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        company_name: 'Ubisoft',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        company_name: 'Google',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        company_name: 'Google',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
