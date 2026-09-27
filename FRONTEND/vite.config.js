import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),

        VitePWA({
            registerType: "autoUpdate",
            devOptions: {
                enabled: true,
            },
            workbox: {
                maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
            },

            includeAssets: [
                "favicon.svg",
                "favicon.ico",
                "apple-touch-icon.png",
                "masked-icon.svg",
            ],

            manifest: {
                id: "/",
                name: "AlgoForge",
                short_name: "AlgoForge",
                description:
                    "Learn Data Structures & Algorithms with interactive lessons and quizzes.",

                theme_color: "#06B6D4",
                background_color: "#050816",

                display: "standalone",
                orientation: "portrait",

                start_url: "/",

                icons: [
                    {
                        src: "pwa-192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                    },
                    {
                        src: "pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                    },
                    {
                        src: "pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                      
                    },
                ],
            },
        }),
    ],
});
