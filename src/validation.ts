import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
    .use(openapi())

    // PRAKTIKUM 5 - afterHandle (Global Wrap Response)
    // Hook ini akan membungkus semua response dari endpoint di bawahnya
    .onAfterHandle(({ response }) => {
        return {
            success: true,
            message: "data tersedia",
            data: response
        };
    })

    // PRAKTIKUM 1 - Validasi Request Body
    .post("/request", ({ body }) => {
        return body; // Akan dibungkus oleh afterHandle
    }, {
        body: t.Object({
            name: t.String({ minLength: 3 }),
            email: t.String({ format: "email" }),
            age: t.Number({ minimum: 18 })
        })
    })

    // PRAKTIKUM 2 - Validasi Params & Query
    .get("/products/:id", ({ params, query }) => {
        return { id: params.id, sort: query.sort };
    }, {
        params: t.Object({ id: t.Numeric() }),
        query: t.Object({ sort: t.Union([t.Literal("asc"), t.Literal("desc")]) })
    })

    // PRAKTIKUM 3 - Validasi Response
    .get("/stats", () => {
        return { total: 100, active: 80 };
    }, {
        response: t.Object({
            total: t.Number(),
            active: t.Number()
        })
    })

    // PRAKTIKUM 4 - beforeHandle (Auth Guard)
    .get("/admin", () => {
        return { stats: 99 };
    }, {
        beforeHandle({ headers, set }) {
            if (headers.authorization !== "Bearer 123") {
                set.status = 401;
                return { success: false, message: "Unauthorized" };
            }
        }
    })

    // PRAKTIKUM 5 - Endpoint Target (GET /product)
    .get("/product", () => {
        return { id: 1, name: "Laptop" }; // Data awal sesuai modul
    })

    .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);