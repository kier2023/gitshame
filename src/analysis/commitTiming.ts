import type { Commit } from "../git/history.js";

export interface CommitTimingAnalysis {
    totalCommits: number;
    lateNightCommits: number;
    weekendCommits: number;
    lateNightPercentage: number;
    weekendPercentage: number;
}

export function analyseCommitTiming(commits: Commit[]): CommitTimingAnalysis {
    let lateNightCommits = 0;
    let weekendCommits = 0;

    for (const commit of commits) {
        const hour = Number(commit.date.slice(11, 13));
        const calendarDate = commit.date.slice(0, 10);

        const day = new Date(`${calendarDate}T00:00:00Z`).getUTCDay();

        if (hour >= 0 && hour < 5) {
            lateNightCommits++;
        }

        if (day === 0 || day === 6) {
            weekendCommits++;
        }
    }

    return {
        totalCommits: commits.length,
        lateNightCommits,
        weekendCommits,
        lateNightPercentage: commits.length > 0 ? (lateNightCommits / commits.length) * 100 : 0,
        weekendPercentage: commits.length > 0 ? (weekendCommits / commits.length) * 100 : 0
    };
}