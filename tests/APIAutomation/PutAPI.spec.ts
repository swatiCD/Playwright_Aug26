import { request, test, expect } from "@playwright/test";

let token: string;


test.beforeEach('verify generate token ', async ({ request }) => {

    const url = 'https://restful-booker.herokuapp.com/auth';
    const method = 'POST';
    const headers = {
        Accept: 'application/json'
    };

    const body_Token = {
        username: "admin",
        password: "password123"
    }

    console.log("======================REQUEST==========================");
    console.log("URL    ", url);
    console.log("HEADER     ", headers)
    console.log("METHOD    ", method);
    console.log("BODY    ", JSON.stringify(body_Token));

    const response = await request.post(url, { headers, data: body_Token });

    console.log("======================RESPONSE==========================");
    console.log("Status   ", response.statusText());
    console.log("Body     ", await response.json());



    expect(response.ok()).toBeTruthy();
    const apiResponse1 = await response.json();
    expect(apiResponse1.token).toBeDefined();
    token = apiResponse1.token;

});

test('verify put API', async ({ request }) => {

    const url = 'https://restful-booker.herokuapp.com/booking/237';
    const headers = {

        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cookie': `token=${token}`
    };

    const method = 'PUT';

    const body = {
        firstname: "Yash",
        lastname: "Netke",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: "2018-01-01",
            checkout: "2019-01-01"
        },
        additionalneeds: "Breakfast"
    }

    
    console.log("======================REQUEST===========================");
    console.log('URL  :', url);
    console.log('METHOD  :', method)
    console.log('HEADER  :', headers)
    console.log('Request BODY  :', JSON.stringify(body));

    const response = await request.put(url, {
        headers,
        data: body
    })


    console.log('===============RESPONSE================');
    console.log('status       : ', response.status());
    console.log('URL       : ', response.statusText());
    console.log('body       : ', await response.json());


    expect(response.ok()).toBeTruthy();
    const apiResponse = await response.json();
    expect(apiResponse.firstname).toBe('Yash1');

});