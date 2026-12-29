
const { test, expect } = require('../../src/fixtures/restfulBookerFixture');

test('D2 - Verify booking CRUD operations', async ({ apiContext, authToken }) => {

    // 1. CREATE BOOKING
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

    const createResponse = await apiContext.post('/booking', {
        data: bookingData
    });

    expect(createResponse.status()).toBe(200);

    const createdBooking = await createResponse.json();
    const bookingId = createdBooking.bookingid;

    expect(bookingId).toBeTruthy();

    console.log('Created Booking ID:', bookingId);


    // 2. READ BOOKING
    const getResponse = await apiContext.get(`/booking/${bookingId}`);

    expect(getResponse.status()).toBe(200);

    const fetchedBooking = await getResponse.json();

    expect(fetchedBooking.firstname).toBe('Pankaj');
    expect(fetchedBooking.lastname).toBe('Kumar');


    // 3. UPDATE BOOKING USING PUT
    const updatedBookingData = {
        firstname: 'Pankaj Updated',
        lastname: 'Kumar',
        totalprice: 2000,
        depositpaid: true,
        bookingdates: {
            checkin: '2026-12-29',
            checkout: '2027-01-01'
        },
        additionalneeds: 'Lunch'
    };

    const putResponse = await apiContext.put(`/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${authToken}`
        },
        data: updatedBookingData
    });

    expect(putResponse.status()).toBe(200);

    const putResult = await putResponse.json();

    expect(putResult.firstname).toBe('Pankaj Updated');
    expect(putResult.totalprice).toBe(2000);


    // 4. PARTIAL UPDATE USING PATCH
    const patchResponse = await apiContext.patch(`/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${authToken}`
        },
        data: {
            additionalneeds: 'Dinner'
        }
    });

    expect(patchResponse.status()).toBe(200);

    const patchResult = await patchResponse.json();

    expect(patchResult.additionalneeds).toBe('Dinner');
    expect(patchResult.firstname).toBe('Pankaj Updated');


    // 5. DELETE BOOKING
    const deleteResponse = await apiContext.delete(`/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${authToken}`
        }
    });

    expect(deleteResponse.status()).toBe(201);


    // 6. VERIFY BOOKING DELETED
    const verifyDeleteResponse = await apiContext.get(`/booking/${bookingId}`);

    expect(verifyDeleteResponse.status()).toBe(404);

});
