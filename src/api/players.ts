import { callAPI } from "./apiBase";

import { ReadPlayer } from "@/types/api/player";

export default async function getPlayers(): Promise<ReadPlayer[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/api/v1/players`;
    const fetchConfig = {
        method: "GET",
        headers: {
            "X-API-Key": process.env.NEXT_PUBLIC_API_KEY || "",
        }
    }
    return await callAPI(url, fetchConfig);
}