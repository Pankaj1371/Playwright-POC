
const { test, expect } = require('../../src/fixtures/restfulBookerFixture');

test('D4.1 - Verify booking update with invalid authentication token', async ({ apiContext, authToken }) => {

    // Create a booking first
    const bookingResponse = await apiContext.post('/booking', {
        data: {
            firstname: 'Pankaj',
            lastname: 'Kumar',
            totalprice: 1500,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-12-29',
                checkout: '2026-12-31'
            },
            additionalneeds: 'Breakfast'
        }
    });

    expect(bookingResponse.status()).toBe(200);

    const booking = await bookingResponse.json();
    const bookingId = booking.bookingid;

    // Try updating with an invalid token
    const updateResponse = await apiContext.put(`/booking/${bookingId}`, {
        headers: {
            Cookie: 'token=invalid_token_123'
        },
        data: {
            firstname: 'Updated',
            lastname: 'Kumar',
            totalprice: 2000,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-12-29',
                checkout: '2026-12-31'
            },
            additionalneeds: 'Lunch'
        }
    });

    expect(updateResponse.status()).toBe(403);

    console.log('Invalid token correctly rejected');

    // Cleanup using valid token
    const deleteResponse = await apiContext.delete(`/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${authToken}`
        }
    });

    expect(deleteResponse.status()).toBe(201);
});


test('D4.2 - Verify booking creation with missing required field', async ({ apiContext }) => {

    const response = await apiContext.post('/booking', {
        data: {
            firstname: 'Pankaj',
            // lastname is intentionally missing
            totalprice: 1500,
            depositpaid: true,
            bookingdates: {
                checkin: '2026-12-29',
                checkout: '2026-12-31'
            },
            additionalneeds: 'Breakfast'
        }
    });

    // Restful-Booker may return 500 for this missing field.
    expect(response.status()).toBe(500);

    console.log('Missing field response status:', response.status());
});


test('D4.3 - Verify response for non-existent booking ID', async ({ apiContext }) => {

    const nonExistentBookingId = 999999999;

    const response = await apiContext.get(`/booking/${nonExistentBookingId}`);

    expect(response.status()).toBe(404);

    console.log('Non-existent booking correctly returned 404');

});
