"use client";

import { GAME } from "@/game/objModules/mafiaGame";

import { Button } from "@mui/material";

type Props = {
    playerId: string
    medicSavedPlayerId: string | null
    onMedicSave: (playerId: string) => void
}

function isDisabled(playerId: string, medicSavedPlayerId: string | null): boolean {
    
    // This player was the previous medic save: disabled
    if (playerId === GAME.previousMedicSave) {
        return true
    }

    // There is currently a medic save active and it is NOT this player
    if (medicSavedPlayerId && playerId !== medicSavedPlayerId) {
        return true
    }

    return false
}

function getButtonText(playerId: string, medicSavedPlayerId: string | null): string {

    // This player was the previous medic save
    if (playerId === GAME.previousMedicSave) {
        return "Previously Saved"
    }

    // There is currently a medic save active and it is this player: undo
    if (medicSavedPlayerId && playerId === medicSavedPlayerId) {
        return "Undo"
    }

    return "Save"
}

 export default function MedicSaveButton({playerId, medicSavedPlayerId, onMedicSave}: Props) {
    return (
        <Button
            variant="contained"
            sx={{backgroundColor: "var(--medic)"}}
            disabled={isDisabled(playerId, medicSavedPlayerId)}
            onClick={() => onMedicSave(playerId)}
        >
            {getButtonText(playerId, medicSavedPlayerId)}
        </Button>
    )
 }