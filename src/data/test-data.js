
class TestData {

    static generateUniqueEmail() {
        const uniqueId = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

        return `pocuser${uniqueId}@example.com`;
    }

    static generateUser() {
        const uniqueId = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

        return {
            firstName: 'Pankaj',
            lastName: 'Tester',
            email: `pocuser${uniqueId}@example.com`,
            password: `Poc@${uniqueId}Aa1`
        };
    }

}

module.exports = { TestData };
