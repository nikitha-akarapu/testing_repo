import {test,expect} from "@playwright/test";
import { generateToken } from "../../utils/auth";
import { request } from "node:http";

test("find and update the employee data", async({request})=>{
    const token = generateToken(request);
    console.log(`token in update test case: Bearer ${token}`);
    const getResponse = await request.get("https://dev-api.urbuddi.com/v1/OS0001234/employees/active",{
        headers:{
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
        "Tenantid": "T001"
        }
    })
    console.log("response status", getResponse.status());
    console.log("response statusText", getResponse.statusText());
    console.log("response text", await getResponse.text());
    expect(getResponse.ok()).toBeTruthy();
    const responseBody = await getResponse.json();
    console.log("getting response body", responseBody);
})
