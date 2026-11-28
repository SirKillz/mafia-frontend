export type Player = {

    // Received at Creation
    name: string
    id: string

    role: 
        "Innocent" |
        "Spy" |
        "Medic" | 
        "Assassin" |
        "Attorney" |
        "Guild Member" |
        "Undercover Cop" |
        "Mafia" | 
        "Mafia Boss" |
        "Consigliere" |
        "Enforcer"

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