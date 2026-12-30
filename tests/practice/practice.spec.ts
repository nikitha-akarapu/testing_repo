import { test, expect } from "@playwright/test";

test("Login to application", async ({ request }) => {
  const response = await request.post(
    "https://api.qaautomationlabs.com/v1/auth/login",
    {
      data: {
        email: "qa@demo.io",
        password: "Password123",
      },
    },
  );
  console.log("response status", response.status());
  expect(response.status()).toBe(200);
  expect(response.statusText()).toBe("OK");
//   expect(response.ok()).toBeFalsy();
//   console.log("response status text", response.statusText());
//   console.log("response headers", response.headers());
//   console.log("response headers arrays", response.headersArray());
  const reponseBody = await response.json();
  console.log("response json",reponseBody);
//   console.log("access token",reponseBody.data.accessToken);
//   console.log("id of the user",reponseBody.data.user.id);
expect(reponseBody.data.user).toHaveProperty("id",1);

});
