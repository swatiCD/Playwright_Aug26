import { expect, request, test } from "@playwright/test";


test('verify get api', async({request})=> {

    const url = 'https://restful-booker.herokuapp.com/booking/237';
    const method ='GET';
    const headers = {

      Accept : 'application/json'
    };

    console.log("=======================REQUEST=======================");
    console.log("URL=     " ,url);
    console.log("method=     " ,method);
    console.log("Headers=     " ,headers);

   const response= await request.get(url,{headers});

    console.log("========================RESPOSE===================");
     console.log("Status=     " ,response.statusText());
    console.log("Status code =     " , response.status());
    console.log("Body=     " , await response.json());

    expect(response.ok()).toBeTruthy();
    const body =await response.json();
    expect(body.firstname).toBe('Yash');


    
});