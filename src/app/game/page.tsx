"use client"

import useGameViewStore from "@/store/gameViewStore"

import PlayerEntryView from "@/components/GameViews/PlayerEntry"
import RoleEntryView from "@/components/GameViews/RoleEntry"

export default function Game() {

    const view = useGameViewStore((state) => state.view)

    function renderView() {
        switch (view) {
            case "Player Entry":
                return <PlayerEntryView />
            case "Role Entry":
                return <RoleEntryView />
            default:
                return <></>
        }
    }

    return (
        <>
            {renderView()}
        </>
    )
}