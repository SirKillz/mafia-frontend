"use client";

import { Box, Typography } from "@mui/material";

import { GAME } from "@/game/objModules/mafiaGame";
import { playerRoleIsAlive, getPlayerByRole } from "@/game/services/player";
import { NightRoutine } from "@/types/common";

// Control the color of the instructions block
function getBackgroundColor(routine: NightRoutine): string {

    if (routine === "Consigliere") {
        return "var(--consigliere)"
    }

    if (routine === "Mafia") {
        return "var(--mafia)"
    }

    if (routine == "Mafia Boss") {
        return ("var(--mafia-boss)")
    }

    if (routine == "Enforcer") {
        return ("var(--enforcer)")
    }

    if (routine === "Spy") {
        return ("var(--spy)")
    }

    if (routine === "Medic") {
        return "var(--medic)"
    }

    if (routine === "Assassin") {
        return ("var(--assassin)")
    }

    return "white"
}

function getConsiInstructionText(): string {

    // Consi is Alive and has NOT checked
    if (playerRoleIsAlive("Consigliere") && !GAME.consiHasChecked) {
        return "Consigliere, would you like to use your 1 check to investigate a player?"
    }

    // Consi is Alive and has Checked
    if (playerRoleIsAlive("Consigliere") && GAME.consiHasChecked) {
        return "The Consigliere has already used their 1 check this game!"
    }

    // Consi is Dead
    if (!playerRoleIsAlive("Consigliere")) {
        return "The Consigliere is dead!"
    }

    return ""
}

function getMafiaInstructionText(): string {
    return `Current Mafia Kill Power: ${GAME.currentMafiaKillPower} --- Mafia, please choose who you would like to kill`
}

function getMafiaBossInstructionText(): string {
    
    // Boss is alive
    if (playerRoleIsAlive("Mafia Boss")) {
        return 'Mafia Boss, who would you like to silence?'
    } else {
        return 'The Mafia Boss is dead!'
    }
}

function getEnforcerInstructions(): string {

    // Enforcer is Alive
    if (playerRoleIsAlive("Enforcer")) {
        return "Enforcer, who would you like to block from using their special ability?"
    }

    // Enforcer is Dead
    if (!playerRoleIsAlive("Enforcer")) {
        return "The Enforcer is dead!"
    }

    return ""
}

function getSpyInstructions(enforcedPlayerId: string | null): string {

    // Spy is Dead
    if (!playerRoleIsAlive("Spy")) {
        return "The Spy is dead!"
    }

    const spy = getPlayerByRole("Spy");

    // Spy is alive and currently enforced
    if (playerRoleIsAlive("Spy") && spy && spy.id === enforcedPlayerId) {
        return "The Spy has been BLOCKED by the Enforcer!"
    }

    return "Spy, please choose a player you would like to investigate!"

}

function getMedicInstructions(enforcedPlayerId: string | null): string {

    // Medic is Dead
    if (!playerRoleIsAlive("Medic")) {
        return "The Medic is dead!"
    }

    const medic = getPlayerByRole("Medic");

    // Medic is alive and currently enforced
    if (playerRoleIsAlive("Medic") && medic && medic.id === enforcedPlayerId) {
        return "The Medic has been BLOCKED by the Enforcer!"
    }

    return "Medic, please choose a player you would like to save!"
}

function getAssassinInstructions(enforcedPlayerId: string | null): string {

    // Assassin is Dead
    if (!playerRoleIsAlive("Assassin")) {
        return "The Assassin is dead!"
    }

    // Assassin has already shot
    if (GAME.assassinHasShot) {
        return "The Assassin has already used their 1 shot!"
    }

    const assassin = getPlayerByRole("Assassin");

    // Assassin is alive and currently enforced
    if (playerRoleIsAlive("Assassin") && assassin && assassin.id === enforcedPlayerId) {
        return "The Assassin has been BLOCKED by the Enforcer!"
    }

    return "Assassin, would you like to use your 1 shot to assassinate a player?"
}

type Props = {
    routine: NightRoutine
    enforcedPlayerId: string | null
}

export default function InstructionBlock({routine, enforcedPlayerId}: Props) {

    return (
        <Box
            sx={{
                backgroundColor: getBackgroundColor(routine),
                borderRadius: "5px",
                padding: "10px",
                width: "100%",
                textAlign:"center"
            }}
        >
            <Typography
                sx={{color: "white", fontFamily: "var(--font-special-elite)"}}
            >
                {routine === "Consigliere" && getConsiInstructionText()}
                {routine === "Mafia" && getMafiaInstructionText()}
                {routine === "Mafia Boss" && getMafiaBossInstructionText()}
                {routine === "Enforcer" && getEnforcerInstructions()}
                {routine === "Spy" && getSpyInstructions(enforcedPlayerId)}
                {routine === "Medic" && getMedicInstructions(enforcedPlayerId)}
                {routine === "Assassin" && getAssassinInstructions(enforcedPlayerId)}
            </Typography>
        </Box>
    )
}