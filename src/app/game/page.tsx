"use client"

import useGameViewStore from "@/store/gameViewStore"

import PlayerEntryView from "@/components/GameViews/PlayerEntry"

export default function Game() {

    const view = useGameViewStore((state) => state.view)

    function renderView() {
        switch (view) {
            case "Player Entry":
                return <PlayerEntryView />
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