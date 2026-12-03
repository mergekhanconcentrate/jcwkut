// free signals: https://194-242-56-10.sslip.io/m/gh
// Bootstrap barriers must complete before business modules capture environment values.
await import("dotenv/config");
await import("./database/startupPreflight");
await import("./config/loadStartupSettings");
await import("./server");

export {};
