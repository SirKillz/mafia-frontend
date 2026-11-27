import { useQuery } from "@tanstack/react-query";

import getPlayers from "@/api/players";

type useGetPlayersOptions = {
    enabled?: boolean
}

export function useGetPlayers({ enabled = true }: useGetPlayersOptions) {
    return useQuery({
        queryKey: ["players"],
        queryFn: getPlayers,
        enabled: enabled,
    })
}