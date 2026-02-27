import { defineConfig } from "vite";

export default defineConfig({
    base: "./",
    server: {
        port: 5173,
        cors: true,
        headers: {
            "Access-Control-Allow-Origin": "*",
        },
    },
    build: {
        outDir: "dist",
        emptyOutDir: true,
        assetsDir: "",
        sourcemap: true,
        lib: {
            entry: "src/main.ts",
            name: "OnlyOfficePlugin",
            formats: ["iife"],
            fileName: () => "index.js",
        },
        rollupOptions: {
            output: {
                assetFileNames: "[name][extname]",
                codeSplitting: true,
            },
        },
    },
});
