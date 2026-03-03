import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
    .use(openapi()) // Plugin dokumentasi & tester [cite: 58]

    // PRAKTIKUM 1 - Validasi Request Body [cite: 59]
    .post("/request", ({ body }) => {
        return {
            message: "Success",
            data: body
        };
    }, {
        body: t.Object({
            name: t.String({ minLength: 3 }), // Minimal 3 karakter [cite: 68]
            email: t.String({ format: "email" }), // Format email valid [cite: 69]
            age: t.Number({ minimum: 18 }) // Minimal angka 18 [cite: 70]
        })
    })

    // PRAKTIKUM 2 - Validasi Params & Query [cite: 150]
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
            sort: t.Union([t.Literal("asc"), t.Literal("desc")]) // Pilihan: asc atau desc [cite: 156]
        })
    })

    // PRAKTIKUM 3 - Validasi Response [cite: 178]
    .get("/stats", () => {
        return {
            total: 100,
            active: 80
        };
    }, {
        response: t.Object({
            total: t.Number(), // Response harus mengandung angka total [cite: 184]
            active: t.Number() // Response harus mengandung angka active [cite: 185]
        })
    })

    // PRAKTIKUM 4 - beforeHandle (Auth Guard) [cite: 267]
    .get("/admin", () => {
        return {
            stats: 99 // Handler dijalankan jika lolos beforeHandle [cite: 269]
        };
    }, {
        beforeHandle({ headers, set }) {
            // Syarat: Header Authorization harus "Bearer 123" [cite: 268]
            if (headers.authorization !== "Bearer 123") {
                set.status = 401; // Status Unauthorized [cite: 268]
                return {
                    success: false,
                    message: "Unauthorized"
                };
            }
        }
    })

    .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);