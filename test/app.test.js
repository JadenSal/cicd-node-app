const request = require("supertest");
const app = require("../src/app");

describe("app", () => {
  test("GET / returns a message, version and environment", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Hello from the CI/CD pipeline");
    expect(res.body).toHaveProperty("version");
    expect(res.body).toHaveProperty("environment");
  });

  test("GET /health returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("does not expose the x-powered-by header", async () => {
    const res = await request(app).get("/");
    expect(res.headers["x-powered-by"]).toBeUndefined();
  });
});
