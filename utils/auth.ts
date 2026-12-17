import { APIRequestContext, expect } from "@playwright/test";

export async function generateToken(request: APIRequestContext): Promise<string>{
    const response = await request.post( "https://dev-api.urbuddi.com/v1/authentication",{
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
    });
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log("token in generate token method", responseBody.token);
    return responseBody.token
}