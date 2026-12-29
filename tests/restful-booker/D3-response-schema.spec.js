
const { test, expect } = require('../../src/fixtures/restfulBookerFixture');

test('D3 - Verify booking response schema and field types', async ({ apiContext }) => {

    // Create booking
    const bookingData = {
        firstname: 'Pankaj',
        lastname: 'Kumar',
        totalprice: 1500,
        depositpaid: true,
        bookingdates: {
            checkin: '2026-12-29',
            checkout: '2026-12-31'
        },
        additionalneeds: 'Breakfast'
    };

    const response = await apiContext.post('/booking', {
        data: bookingData
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    // Validate booking ID
    expect(typeof responseBody.bookingid).toBe('number');

    // Validate booking object fields
    const booking = responseBody.booking;

    expect(typeof booking.firstname).toBe('string');
    expect(typeof booking.lastname).toBe('string');
    expect(typeof booking.totalprice).toBe('number');
    expect(typeof booking.depositpaid).toBe('boolean');
    expect(typeof booking.additionalneeds).toBe('string');

    // Validate booking dates object
    expect(typeof booking.bookingdates).toBe('object');
    expect(typeof booking.bookingdates.checkin).toBe('string');
    expect(typeof booking.bookingdates.checkout).toBe('string');

    // Validate actual values
    expect(booking.firstname).toBe('Pankaj');
    expect(booking.lastname).toBe('Kumar');

    console.log('Booking Response Schema Validation Successful');

});
