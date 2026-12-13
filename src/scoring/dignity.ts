import type { CommitMessageAnalysis } from "../analysis/commitMessages.js";
import type { CommitTimingAnalysis } from "../analysis/commitTiming.js";
import type { CommitRepetitionAnalysis } from "../analysis/commitRepetition.js";

export interface DignityPenalties {
    vagueMessages: number;
    repetition: number;
    lateNight: number;
    weekend: number;
}

export interface DignityResult {
    score: number | null;
    verdict: string;
    penalties: DignityPenalties;
}

function calculatePenalty(
    percentage: number,
    threshold: number,
    maximum: number
): number {
    return Math.min(
        Math.max(percentage / threshold, 0),
        1
    ) * maximum;
}

function getVerdict(score: number): string {
    if (score >= 95) return "AI-Assisted, Self-Congratulating Cunt";
    if (score >= 80) return "Competent but Insufferable Prick";
    if (score >= 65) return "Occasionally Useful Fuckwit";
    if (score >= 50) return "Certified Technical Bellend";
    if (score >= 35) return "Grossly Overpaid Waste of Fucking Oxygen";
    if (score >= 20) return "Sentient Pile of Undocumented Dogshit";
    if (score >= 1) return "Catastrophically Incompetent Cunt";

    return "Go outside, touch some grass and pick up a dictionary on your way back. \nIf you're this fucking incompetent in a language that literally tells you where you fucked up, right down to the line number, \nI can only imagine the atrocities you commit against the one you've been speaking your entire life.";
}

export function calculateDignity(
    messages: CommitMessageAnalysis,
    timing: CommitTimingAnalysis,
    repetition: CommitRepetitionAnalysis
): DignityResult {

    if (messages.totalCommits < 10) {
        return {
            score: null,
            verdict: "Insufficient evidence to prosecute.",
            penalties: {
                vagueMessages: 0,
                repetition: 0,
                lateNight: 0,
                weekend: 0
            }
        };
    }

    const penalties: DignityPenalties = {
        vagueMessages: calculatePenalty(
            messages.vaguePercentage, 50, 45
        ),
        repetition: calculatePenalty(
            repetition.duplicatePercentage, 50, 35
        ),
        lateNight: calculatePenalty(
            timing.lateNightPercentage, 40, 10
        ),
        weekend: calculatePenalty(
            timing.weekendPercentage, 60, 10
        )
    };

    const totalPenalty = Object.values(penalties).reduce((total, penalty) => total + penalty, 0);

    const score = Math.max(
        0,
        Math.round(100 - totalPenalty)
    );

    return {
        score,
        verdict: getVerdict(score),
        penalties
    };
}