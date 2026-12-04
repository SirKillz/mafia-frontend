"use client";

import { useState } from "react";

import { Button, Typography } from "@mui/material";

import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import MicOffIcon from '@mui/icons-material/MicOff';
import PersonIcon from '@mui/icons-material/Person';

import DynamicPage from "../common/DynamicPage";
import ViewTitle from "../common/ViewTitle";
import Subtitle from "../common/Subtitle";
import CommonTable from "../common/Table/CommonTable";
import VoteButton from "../day/VoteButton";

import { PLAYERS } from "@/game/objModules/players";
import { GAME } from "@/game/objModules/mafiaGame";

import useGameViewStore from "@/store/gameViewStore";
import { getVoteMajority, getAliveMafiaCount, performDaytimeRoutine } from "@/game/services/game";

function createDayTableRows(
    votedPlayer: string | null,
    handleVoteToggle: (playerId: string) => void,
): React.JSX.Element[] {
    return PLAYERS.map((player) => (
        <TableRow key={player.id}>
            <TableCell 
                align="center" 
                sx={{
                    color: player.isAlive ? "black" : "red",
                    textDecoration: player.isAlive ? "" : "line-through"
                }}
            >
                {player.name}
            </TableCell>
            <TableCell 
                align="center"
            >
                <Stack sx={{display: "inline-flex", flexDirection: "row", alignItems: "center", gap: "4px", verticalAlign: "middle"}}>
                    <Typography 
                        sx={{
                            color: player.isAlive ? "black" : "red",
                            textDecoration: player.isAlive ? "" : "line-through"
                        }}
                    >{player.role}</Typography>
                    {player.isMafia && <PersonIcon sx={{color: "var(--mafia)"}} />}
                </Stack>
            </TableCell>
            <TableCell 
                align="center" 
                style={{color: "black"}}
            >
                {player.isAlive && <VoteButton playerId={player.id} votedPlayerId={votedPlayer} onVoteToggle={handleVoteToggle}/>}
            </TableCell>
            <TableCell align="center" style={{color: "black"}}>
                {
                    GAME.lastNightRoutine.silencedPlayer === player.id 
                    ? <MicOffIcon />
                    : <></>
                }
            </TableCell>
        </TableRow>
    ))
}

const dayTableHeaders = [
    "Player Name",
    "Player Role",
    "Vote-Off",
    "Silenced?"
]

export default function DaytimeView() {

    const [votedPlayer, setVotedPlayer] = useState<string | null>(null);
    const updateView = useGameViewStore(state => state.updateView);

    const handleVoteToggle = (player: string) => {

        // votedPlayer not currently set
        if (!votedPlayer) {
            setVotedPlayer(player);
        }

        // votedPlayer IS currently set AND incoming player matches
        // we want to clear the voted player in this case
        if (votedPlayer && votedPlayer === player) {
            setVotedPlayer(null);
        }

        // Do nothing if votedPlayer is currently set and we attempt to add another voted player
    }

    return (
        <DynamicPage
            backgroundColor="var(--day)"
        >
            <ViewTitle title={`Day: ${GAME.dayCount}`} color="black"/>
            <Subtitle title={`Votes Needed to Kill: ${getVoteMajority()}`} color="black"/>
            <Subtitle title={`Alive Mafia Members: ${getAliveMafiaCount()}`} color="black"/>
            <CommonTable
                headers={dayTableHeaders}
            >
                {createDayTableRows(votedPlayer, handleVoteToggle)}
            </CommonTable>
            <Button 
                // The false bool passed in here represents the attorney using their save
                // Update this in the future once we devleop the attorney use
                onClick={() => {
                    performDaytimeRoutine(votedPlayer, false);
                    updateView("Night");
                }}
                variant="contained"
                sx={{
                    backgroundColor: "var(--night)"
                }}
            >
                Go To Sleep
            </Button>
        </DynamicPage>
    )
}
