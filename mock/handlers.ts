import { http, HttpResponse } from "msw";

export const handlers = [
  http.post("http://localhost:4011/api/login", async ({ request }) => {
    const body = (await request.json()) as {
      email: string;
      password: string;
    };

    console.log("Login Email:", body.email);
    console.log("Login Password:", body.password);

    return HttpResponse.json({
      success: true,
      message: "Login successful",
      token: "mock-token-123",
    });
  }),
];
