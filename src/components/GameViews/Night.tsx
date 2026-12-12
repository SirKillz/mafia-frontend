"use client";

import { GAME } from "@/game/objModules/mafiaGame";
import { PLAYERS } from "@/game/objModules/players";
import { Player } from "@/game/types/player";
import { playerRoleIsAlive, getPlayerByRole } from "@/game/services/player";
import { performNightRoutine } from "@/game/services/game";

import { useState } from "react";

import { Button } from "@mui/material";
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

import { NightRoutine } from "@/types/common";
import DynamicPage from "../common/DynamicPage";
import ViewTitle from "../common/ViewTitle";
import RoleActionButtons from "../night/RoleActionButtons";
import CommonTable from "../common/Table/CommonTable";

// Night Instruction Blocks
import InstructionBlock from "../night/NightInstructionBlock";

// Night Table Action Buttons
import ConsiCheckButton from "../night/nightTableActionButtons/ConsiCheckButton";
import MafiaKillButton from "../night/nightTableActionButtons/MafiaKillButton";
import BossSilenceButton from "../night/nightTableActionButtons/BossSilenceButton";
import EnforcerBlockButton from "../night/nightTableActionButtons/EnforcerBlockButton";
import SpyCheckButton from "../night/nightTableActionButtons/SpyCheckButton";
import MedicSaveButton from "../night/MedicSaveButton";
import AssassinShootButton from "../night/nightTableActionButtons/AssassinShootButton";

import useGameViewStore from "@/store/gameViewStore";

// Pop Up Views
import ConsiCheckResult from "../night/ConsiCheckResult";
import BossSilenceModal from "../night/BossSilenceModal";
import SpyCheckResults from "../night/SpyCheckResults";

const nightTableHeaders = [
    "Player Name",
    "Player Role",
    "Night Action"
]

// Night State Defintion
type NightState = {
    consiCheckedPlayerId: string | null
    mafiaKilledPlayerIds: string[]
    bossSilencesPlayerId: string | null
    enforcedPlayerId: string | null
    spyCheckedPlayerId: string | null
    medicSavedPlayerId: string | null
    assassinShotPlayerId: string | null
}

// Night Actions Type Definition
type NightActions = {
    onConsiCheck: (playerId: string) => void
    onMafiaKill: (playerId: string) => void
    onBossSilence: (playerId: string) => void
    onEnforcement: (playerId: string) => void
    onSpyCheck: (playerId: string) => void
    onMedicSave: (playerId: string) => void
    onAssassinShot: (playerId: string) => void
}

const buildNightActionCell = (
    routine: NightRoutine, 
    player: Player,
    nightState: NightState,
    actions: NightActions
): React.JSX.Element => {

    // Consi Check Button
    if (
        routine === "Consigliere"
        && playerRoleIsAlive("Consigliere")
        && !GAME.consiHasChecked
        && player.isAlive
        && player.isInnocent
    ) {
        return <ConsiCheckButton playerId={player.id} onConsiCheck={actions.onConsiCheck}/>
    }

    // Mafia Kill Button
    if (
        routine === "Mafia"
        && player.isAlive
        && player.isInnocent
    ) {
        return (
            <MafiaKillButton 
                playerId={player.id}
                mafiaKilledPlayerIds={nightState.mafiaKilledPlayerIds}
                onMafiaKill={actions.onMafiaKill}
            />
        )
    }

    // Boss Silence Button
    if (
        routine === "Mafia Boss"
        && playerRoleIsAlive("Mafia Boss")
        && player.isAlive
    ) {
        return (
            <BossSilenceButton
                playerId={player.id}
                bossSilencedPlayerId={nightState.bossSilencesPlayerId}
                onBossSilence={actions.onBossSilence}
            />
        )
    }

    // Enforcer Block Button
    if (
        routine === "Enforcer"
        && playerRoleIsAlive("Enforcer")
        && player.isAlive
        && player.isInnocent
    ) {
        return (
            <EnforcerBlockButton 
                playerId={player.id}
                enforcedPlayerId={nightState.enforcedPlayerId}
                onEnforcement={actions.onEnforcement}
            />
        )
    }

    // Spy Check Button
    if (
        routine === "Spy"
        && playerRoleIsAlive("Spy")
        && player.role !== "Spy"
        && (getPlayerByRole("Spy") && getPlayerByRole("Spy")?.id !== nightState.enforcedPlayerId)
    ) {
        return (
            <SpyCheckButton 
                playerId={player.id}
                spyCheckedPlayerId={nightState.spyCheckedPlayerId}
                onSpyCheck={actions.onSpyCheck}
            />
        )
    }

    // Medic Save Button
    if (
        routine === "Medic"
        && playerRoleIsAlive("Medic")
        && (getPlayerByRole("Medic") && getPlayerByRole("Medic")?.id !== nightState.enforcedPlayerId)
    ) {
        return (
            <MedicSaveButton 
                playerId={player.id}
                medicSavedPlayerId={nightState.medicSavedPlayerId}
                onMedicSave={actions.onMedicSave}
            />
        )
    }

    // Assassin Shot Button
    if (
        routine === "Assassin"
        && playerRoleIsAlive("Assassin")
        && player.role !== "Assassin"
        && !GAME.assassinHasShot
        && (getPlayerByRole("Assassin") && getPlayerByRole("Assassin")?.id !== nightState.enforcedPlayerId)
    ) {
        return (
            <AssassinShootButton 
                playerId={player.id}
                assassinShotPlayerId={nightState.assassinShotPlayerId}
                onAssassinShot={actions.onAssassinShot}
            />
        )
    }

    return <></>
}

function buildNightTableRows(
    routine: NightRoutine,
    nightState: NightState,
    actions: NightActions
): React.JSX.Element[] {

    return PLAYERS.map(player => (
        <TableRow key={player.id}>
            <TableCell
                align="center" 
            >
                {player.name}
            </TableCell>
            <TableCell
                align="center" 
            >
                {player.role}
            </TableCell>
            <TableCell
                align="center" 
            >
                {buildNightActionCell(routine, player, nightState, actions)}
            </TableCell>
        </TableRow>
    ))       
}

export default function NightView() {

    const updateView = useGameViewStore(state => state.updateView);

    // Core Night Routine Handling
    const [nightRoutine, setNightRoutine] = useState<NightRoutine>(null);
    const handleNightRoutine = (routine: NightRoutine) => {
        setNightRoutine(routine);
    }

    // Consi Check Handling
    const [consiCheckedPlayerId, setConsiCheckedPlayerId] = useState<null | string>(null);
    const [consiCheckModalEnabled, setConsiCheckModalEnabled] = useState(false);
    const handleConsiCheck = (playerId: string) => {
        setConsiCheckedPlayerId(playerId);
        setConsiCheckModalEnabled(true);
    }

    // Mafia Kill Handling
    const [mafiaKilledPlayerIds, setMafiaKilledPlayerIds] = useState<string[]>([]);
    const handleMafiaKill = (playerId: string) => {
        if (mafiaKilledPlayerIds.includes(playerId)) {
            setMafiaKilledPlayerIds(mafiaKilledPlayerIds.filter(id => id !== playerId))
        } else {
            setMafiaKilledPlayerIds(
                [
                    ...mafiaKilledPlayerIds,
                    playerId
                ]
            )
        }
        
    }

    // Mafia Boss Handling
    const [bossSilencedPlayerId, setBossSilencesPlayerId] = useState<null | string>(null);
    const [bossSilenceModalEnabled, setBossSilenceModalEnabled] = useState(false);
    const handleBossSilence = (playerId: string) => {

        // Toggle/undo
        if (playerId === bossSilencedPlayerId) {
            setBossSilencesPlayerId(null);
        } else {
            setBossSilencesPlayerId(playerId)
            setBossSilenceModalEnabled(true)
        }
        
    }

    // Enforcer Handling
    const [enforcedPlayerId, setEnforcedPlayerId] = useState<null | string>(null);
    const handleEnforcement = (playerId: string) => {
        // Remove the enforced player for toggle of the same player
        if (enforcedPlayerId && enforcedPlayerId === playerId) {
            setEnforcedPlayerId(null);
        } else {
            setEnforcedPlayerId(playerId);
        }
    }

    // Spy Handling
    const [spyCheckedPlayerId, setSpyCheckedPlayerId] = useState<null | string>(null);
    const [spyCheckModalEnabled, setSpyCheckModalEnabled] = useState(false);
    const handleSpyCheck = (playerId: string) => {
        // Toggle/Undo current spy check
        if (spyCheckedPlayerId && playerId === spyCheckedPlayerId) {
            setSpyCheckedPlayerId(null);
        } else {
            setSpyCheckedPlayerId(playerId);
            setSpyCheckModalEnabled(true)
        }
    }

    // Medic Handling
    const [medicSavedPlayerId, setMedicSavedPlayerId] = useState<null | string>(null);
    const handleMedicSave = (playerId: string) => {
        // Toggle/undo medic save
        if (medicSavedPlayerId && playerId === medicSavedPlayerId) {
            setMedicSavedPlayerId(null)
        } else {
            setMedicSavedPlayerId(playerId)
        }
    }

    // Assassin Shot Handling
    const [assassinShotPlayerId, setAssassinShotPlayerId] = useState<null|string>(null);
    const handleAssassinShot = (playerId: string) => {
        // Toggle/Undo
        if (assassinShotPlayerId && playerId === assassinShotPlayerId) {
            setAssassinShotPlayerId(null);
        } else {
            setAssassinShotPlayerId(playerId)
        }
    }


    // Night State Object for grouping
    // Allows for cleaner passing into the table builder functions
    const nightState: NightState = {
        consiCheckedPlayerId: consiCheckedPlayerId,
        mafiaKilledPlayerIds: mafiaKilledPlayerIds,
        bossSilencesPlayerId: bossSilencedPlayerId,
        enforcedPlayerId: enforcedPlayerId,
        spyCheckedPlayerId: spyCheckedPlayerId,
        medicSavedPlayerId: medicSavedPlayerId,
        assassinShotPlayerId: assassinShotPlayerId
    }

    // Night Actions Object Definition
    // As Handlers are created, define them in the type and then add them to this object
    // Allows for grouping and cleaner passing into the table builder functions
    const nightActions: NightActions = {
        onConsiCheck: handleConsiCheck,
        onMafiaKill: handleMafiaKill,
        onBossSilence: handleBossSilence,
        onEnforcement: handleEnforcement,
        onSpyCheck: handleSpyCheck,
        onMedicSave: handleMedicSave,
        onAssassinShot: handleAssassinShot
    }

    return (

        <>
            <DynamicPage
                backgroundColor="var(--night)"
            >
                <ViewTitle title={`Night: ${GAME.nightCount}`} color="white"/>
                <RoleActionButtons onSetNightRoutine={handleNightRoutine}/>
                {nightRoutine && <InstructionBlock routine={nightRoutine} enforcedPlayerId={nightState.enforcedPlayerId}/>}
                <CommonTable
                    headers={nightTableHeaders}
                >
                    {buildNightTableRows(nightRoutine, nightState, nightActions)}
                </CommonTable>

                <Button 
                    onClick={() => {
                        // Perform the Night Routing
                        performNightRoutine(
                            mafiaKilledPlayerIds, // Mafia Kills
                            assassinShotPlayerId, // Assassin Kill
                            medicSavedPlayerId, // Medic Save
                            enforcedPlayerId, // Enforced Player
                            bossSilencedPlayerId, // Silenced Player
                            consiCheckedPlayerId ? true : false, // Consi Check
                            assassinShotPlayerId ? true : false, // Whether the Assassin has shot
                            spyCheckedPlayerId // Spy Checked Player
                        )
                        updateView("Night Results");
                    }}
                    variant="contained"
                    sx={{
                        color: "black",
                        backgroundColor: "var(--day)"
                    }}
                >
                    Go To Day
                </Button>
            </DynamicPage>

            {/* Consi Check Modal */}
            {(consiCheckedPlayerId && consiCheckModalEnabled) && (
                <ConsiCheckResult
                    playerId={consiCheckedPlayerId}
                    onClose={() => setConsiCheckModalEnabled(false)}
                />
            )}

            {/* Boss Silence Modal */}
            {(bossSilencedPlayerId && bossSilenceModalEnabled && (
                <BossSilenceModal 
                    playerId={bossSilencedPlayerId}
                    onClose={() => setBossSilenceModalEnabled(false)}
                />
            ))}

            {/* Spy Check Results */}
            {(spyCheckedPlayerId && spyCheckModalEnabled) && (
                <SpyCheckResults 
                    playerId={spyCheckedPlayerId}
                    onClose={() => setSpyCheckModalEnabled(false)}
                />
            )}

        </>
    )
}
