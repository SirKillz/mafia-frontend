"use client";

import { GAME } from "@/game/objModules/mafiaGame";
import { PLAYERS } from "@/game/objModules/players";
import { Player } from "@/game/types/player";
import { playerRoleIsAlive } from "@/game/services/player";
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

import useGameViewStore from "@/store/gameViewStore";

// Pop Up Views
import ConsiCheckResult from "../night/ConsiCheckResult";

const nightTableHeaders = [
    "Player Name",
    "Player Role",
    "Night Action"
]

// Night Actions Type Definition
type NightActions = {
    onConsiCheck: (playerId: string) => void,
    onMafiaKill: (playerId: string) => void
}

// Night State Defintion
type NightState = {
    mafiaKilledPlayerIds: string[]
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

    // Night State Object for grouping
    // Allows for cleaner passing into the table builder functions
    const nightState: NightState = {
        mafiaKilledPlayerIds: mafiaKilledPlayerIds
    }

    // Night Actions Object Definition
    // As Handlers are created, define them in the type and then add them to this object
    // Allows for grouping and cleaner passing into the table builder functions
    const nightActions: NightActions = {
        onConsiCheck: handleConsiCheck,
        onMafiaKill: handleMafiaKill
    }

    return (

        <>
            <DynamicPage
                backgroundColor="var(--night)"
            >
                <ViewTitle title={`Night: ${GAME.nightCount}`} color="white"/>
                <RoleActionButtons onSetNightRoutine={handleNightRoutine}/>
                <ViewTitle title={`Current Mafia Kill Power ${GAME.currentMafiaKillPower}`}/>
                {nightRoutine && <InstructionBlock routine={nightRoutine}/>}
                <CommonTable
                    headers={nightTableHeaders}
                >
                    {buildNightTableRows(nightRoutine, nightState, nightActions)}
                </CommonTable>

                <Button 
                    onClick={() => {
                        // Perform the Night Routing
                        performNightRoutine(
                            [], // Mafia Kills
                            null, // Assassin Kill
                            null, // Medic Save
                            null, // Enforced Player
                            null, // Silenced Player
                            consiCheckedPlayerId ? true : false, // Consi Check
                            false, // Whether the Assassin has shot
                            null // Spy Checked Player
                        )
                        updateView("Day");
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

        </>
    )
}
