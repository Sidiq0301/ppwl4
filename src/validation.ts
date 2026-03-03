import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
    .use(openapi()) // Mengaktifkan Swagger/Scalar untuk API Tester [cite: 58]
    
    // PRAKTIKUM 1: Validasi Request Body [cite: 49]
    .post("/request", ({ body }) => {
        return {
            message: "Success",
            data: body
        };
    }, {
        body: t.Object({
            name: t.String({ minLength: 3 }), // Nama min 3 karakter [cite: 68]
            email: t.String({ format: "email" }), // Harus format email [cite: 69]
            age: t.Number({ minimum: 18 }) // Umur minimal 18 [cite: 70]
        })
    })

    // PRAKTIKUM 2: Validasi Params & Query [cite: 150]
    .get("/products/:id", ({ params, query }) => {
        return {
            message: "Data produk berhasil diambil",
            id: params.id,
            sort: query.sort
        };
    }, {
        params: t.Object({
            id: t.Numeric() // ID harus berupa angka [cite: 155]
        }),
        query: t.Object({
            sort: t.Union([t.Literal("asc"), t.Literal("desc")]) // Hanya boleh "asc" atau "desc" [cite: 156]
        })
    })

    // PRAKTIKUM 3: Validasi Response [cite: 178]
    .get("/stats", () => {
        return {
            total: 100,
            active: 80
        };
    }, {
        // Menambahkan skema untuk memvalidasi output (response) [cite: 186]
        response: t.Object({
            total: t.Number(), // Harus berupa angka [cite: 184]
            active: t.Number() // Harus berupa angka [cite: 185]
        })
    })

    .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);