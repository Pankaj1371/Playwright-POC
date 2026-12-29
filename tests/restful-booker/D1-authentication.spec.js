
const { test, expect } = require('../../src/fixtures/restfulBookerFixture');

test('D1 - Verify API authentication and token generation', async ({ authToken }) => {

    console.log('Generated Authentication Token:', authToken);

    expect(authToken).toBeTruthy();

});
