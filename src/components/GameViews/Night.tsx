"use client";

import { GAME } from "@/game/objModules/mafiaGame";
import { PLAYERS } from "@/game/objModules/players";
import { Player } from "@/game/types/player";
import { playerRoleIsAlive } from "@/game/services/player";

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

import useGameViewStore from "@/store/gameViewStore";

const nightTableHeaders = [
    "Player Name",
    "Player Role",
    "Night Action"
]

const buildNightActionCell = (routine: NightRoutine, player: Player): React.JSX.Element => {

    // Consi Check Button
    if (
        routine === "Consigliere"
        && playerRoleIsAlive("Consigliere")
        && player.isAlive
        && player.isInnocent
    ) {
        return <ConsiCheckButton />
    }
    return <></>
}

function buildNightTableRows(routine: NightRoutine): React.JSX.Element[] {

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
                {buildNightActionCell(routine, player)}
            </TableCell>
        </TableRow>
    ))       
}

export default function NightView() {

    const updateView = useGameViewStore(state => state.updateView);

    const [nightRoutine, setNightRoutine] = useState<NightRoutine>(null);

    const handleNightRoutine = (routine: NightRoutine) => {
        setNightRoutine(routine);
    }

    return (
        <DynamicPage
            backgroundColor="var(--night)"
        >
            <ViewTitle title={`Night: ${GAME.nightCount}`} color="white"/>
            <RoleActionButtons onSetNightRoutine={handleNightRoutine}/>
            <InstructionBlock routine={nightRoutine}/>
            <CommonTable
                headers={nightTableHeaders}
            >
                {buildNightTableRows(nightRoutine)}
            </CommonTable>

            <Button 
                onClick={() => updateView("Day")}
                variant="contained"
                sx={{
                    color: "black",
                    backgroundColor: "var(--day)"
                }}
            >
                Go To Day
            </Button>
        </DynamicPage>
    )
}