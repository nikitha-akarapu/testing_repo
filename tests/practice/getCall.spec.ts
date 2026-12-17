import { test, expect } from "@playwright/test";
let token:string;

// test.describe.configure({mode:'serial'})
test("Login into the application", async ({ request }) => {
  const response = await request.post(
    "https://dev-api.urbuddi.com/v1/authentication",
    {
      headers: {
        "Content-Type": "application/json",
        "Authorization": "application/json",
        "Tenantid": "T001",
      },
      data:{
      "email": "nikhil.pachipala@optimworks.com",
      "password": "123456",
      "device_token": "",
      "domain_name": "optimworks"
      }
    },
  );
  console.log("response status", response.status());
  const responseBody = await response.json();
  console.log("response json", responseBody);
  token = responseBody.token;
  console.log("token value :", token);
  // console.log("heders", response.headers());
  // console.log("status text", response.statusText());
  expect(response.status()).toBe(200);
  // expect(response.statusText()).toBe("OK");
  expect(response.ok()).toBeTruthy();
});

// test("get the bday id values", async({request})=>{
//     const response = await request.get("https://dev-api.urbuddi.com/v1/OS0001234/birthdays",{
//         headers:{
//         "Authorization": `Bearer ${token}`,
//         "Content-Type": "application/json",
//         "Tenantid": "T001"
//         }
//     })
//     console.log("token value in the get the bday id values test case",token);
//     console.log("response status", response.status());  
//     const reponseBody =  await response.json();
//     console.log("response json", reponseBody)
//     const dob = reponseBody[0].date_of_birth;
//     const item1 = reponseBody[0];
//     console.log("to print 1st dataa item from response",item1);
//     // console.log("dateOfBirth", dob)
//     // console.log("heders", response.headers());
//     // console.log("headers array", response.headersArray)
//     expect(item1).toHaveProperty("designation","STE");
// })

