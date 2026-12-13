import type { Commit } from "../git/history.js";
import { analyseCommitMessages, type CommitMessageAnalysis } from "../analysis/commitMessages.js";
import { analyseCommitTiming, type CommitTimingAnalysis } from "../analysis/commitTiming.js";
import { analyseCommitRepetition, type CommitRepetitionAnalysis } from "../analysis/commitRepetition.js";
import { calculateDignity, type DignityResult } from "../scoring/dignity.js";

export interface GitShameReport {
    totalCommits: number;
    messageAnalysis: CommitMessageAnalysis;
    timingAnalysis: CommitTimingAnalysis;
    repetitionAnalysis: CommitRepetitionAnalysis;
    dignity: DignityResult;
}

export function buildReport(commits: Commit[]): GitShameReport {
    const messageAnalysis = analyseCommitMessages(commits);
    const timingAnalysis = analyseCommitTiming(commits);
    const repetitionAnalysis = analyseCommitRepetition(commits);

    const dignity = calculateDignity(
        messageAnalysis,
        timingAnalysis,
        repetitionAnalysis
    );

    return {
        totalCommits: commits.length,
        messageAnalysis,
        timingAnalysis,
        repetitionAnalysis,
        dignity
    };
}