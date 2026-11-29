import { Role } from "./role"

export type Player = {

    // Received at Creation
    name: string
    id: string

    role: Role

    isAlive: boolean
    canPerformAction: boolean
    daysSurvived: number
    nightsSurvived: number

    isInnocent: boolean
    isMafia: boolean
    isSpecialInnocent: boolean
    isSpecialMafia: boolean

    spyMafiaHitPercentage: boolean[]
    medicSavePercentage: boolean[]
    medicSelfSavePercentage: boolean[]
    assassinHitPercentage: boolean[]
}

export type PlayerRoleUpdatePayload = {
    playerId: string
    role: Role
}