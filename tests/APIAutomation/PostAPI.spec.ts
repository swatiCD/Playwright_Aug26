import { request, test } from "@playwright/test";



test('verify POST API' , async({request})=>{

    const url ='https://restful-booker.herokuapp.com/booking';
    const headers ={
         Accept : 'application/json'
    };
    const method = 'POST';

    const body ={
    firstname : "Yash",
    lastname : "Netke",
    totalprice : 111,
    depositpaid : true,
    bookingdates : {
        checkin : "2018-01-01",
        checkout : "2019-01-01"
    },
    additionalneeds : "Breakfast"
}
    
    console.log("=======================REQUEST================================");
    console.log("URL   "  , url);
    console.log("headers  " , headers );
    console.log("Method   ",  method);
    console.log("Header Body    ",  JSON.stringify(body));

      const response = await request.post(url, {
       headers,
       data: body
    })

    console.log("=======================RESPONSE================================");
    console.log("Status   "  ,response.status() );
    console.log("Status Text  " , response.statusText());
     console.log('body       : ', await response.json());


     


});