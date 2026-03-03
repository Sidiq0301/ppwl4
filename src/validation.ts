import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
  .use(openapi())
  
  // PRAKTIKUM 1 - Validasi Request Body
  .post("/request", ({ body }) => {
    return {
      message: "Success",
      data: body
    };
  }, {
    body: t.Object({
      name: t.String({ minLength: 3 }),
      email: t.String({ format: "email" }),
      age: t.Number({ minimum: 18 })
    })
  })

  // PRAKTIKUM 2 - Validasi Params & Query
  // Endpoint: GET /products/:id?sort=asc
  .get("/products/:id", ({ params, query }) => {
    return {
      message: "Data produk berhasil diambil",
      id_produk: params.id,
      pengurutan: query.sort
    };
  }, {
    // Validasi Params: ID harus angka [cite: 155]
    params: t.Object({
      id: t.Numeric() 
    }),
    // Validasi Query: Sort hanya boleh "asc" atau "desc" 
    query: t.Object({
      sort: t.Union([t.Literal("asc"), t.Literal("desc")])
    })
  })

  .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);