import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
  .use(openapi())
  
  // Praktikum 6: Error handler diletakkan di atas agar menangkap semua error [cite: 276]
  .onError(({ code, set }) => {
    if (code === 'VALIDATION') {
      set.status = 400;
      return { success: false, error: "Validation Error" };
    }
  })

  // Praktikum 5: AfterHandle global [cite: 272]
  .onAfterHandle(({ response }) => {
    return {
      success: true,
      message: "data tersedia",
      data: response
    };
  })

  // Praktikum 1 [cite: 59-71]
  .post("/request", ({ body }) => body, {
    body: t.Object({
      name: t.String({ minLength: 3 }),
      email: t.String({ format: "email" }),
      age: t.Number({ minimum: 18 })
    })
  })

  // Praktikum 2 [cite: 152-156]
  .get("/products/:id", ({ params, query }) => ({ id: params.id, sort: query.sort }), {
    params: t.Object({ id: t.Numeric() }),
    query: t.Object({ sort: t.Union([t.Literal("asc"), t.Literal("desc")]) })
  })

  // Praktikum 3 [cite: 180-186]
  .get("/stats", () => ({ total: 100, active: 80 }), {
    response: t.Object({
      total: t.Number(),
      active: t.Number()
    })
  })

  // Praktikum 4 [cite: 267]
  .get("/admin", () => ({ stats: 99 }), {
    beforeHandle({ headers, set }) {
      if (headers.authorization !== "Bearer 123") {
        set.status = 401;
        return { success: false, message: "Unauthorized" };
      }
    }
  })

  // Praktikum 5 target
  .get("/product", () => ({ id: 1, name: "Laptop" }))

  // Praktikum 6 target [cite: 278]
  .post("/login", ({ body }) => body, {
    body: t.Object({
      email: t.String({ format: "email" }),
      password: t.String({ minLength: 8 })
    })
  })
  .listen(3000);

console.log(`Server running at ${app.server?.hostname}:${app.server?.port}`);