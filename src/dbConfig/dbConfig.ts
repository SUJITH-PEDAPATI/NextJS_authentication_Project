import dns from "dns";
import dnsPromises from "dns/promises";
import mongoose from "mongoose";

let isConnecting: Promise<void> | null = null;

export async function connect() {
    if (mongoose.connection.readyState === 1) {
        return;
    }
    if (isConnecting) {
        return isConnecting;
    }

    // Node.js 24 on Windows can default DNS to 127.0.0.1 or fail SRV lookups via the local resolver
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
    dns.promises.setServers(["8.8.8.8", "1.1.1.1"]);
    dnsPromises.setServers(["8.8.8.8", "1.1.1.1"]);

    const connection = mongoose.connection;
    connection.removeAllListeners("connected");
    connection.removeAllListeners("error");
    connection.on("connected", () => {
        console.log("MongoDB Connected Successfully!");
    });
    connection.on("error", (err) => {
        console.log("MongoDB Connection Error!" + err);
    });

    isConnecting = (async () => {
        const maxRetries = 8;
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                await mongoose.connect(process.env.MONGO_URI!, {
                    serverSelectionTimeoutMS: 8000,
                    maxPoolSize: 10,
                });
                return;
            } catch (error) {
                if (attempt === maxRetries) {
                    console.log("Something went wrong!");
                    console.log(error);
                    throw error;
                }
                console.log(`MongoDB connection attempt ${attempt} failed, retrying...`);
                await new Promise((resolve) => setTimeout(resolve, 300));
            }
        }
    })().finally(() => {
        isConnecting = null;
    });

    return isConnecting;
}