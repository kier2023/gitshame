import type { Commit } from "../git/history.js";

export interface RepeatedMessage {
    subject: string;
    count: number;
}

export interface CommitRepetitionAnalysis {
    analysedCommits: number;
    uniqueMessages: number;
    repeatedMessages: number;
    duplicateCommits: number;
    duplicatePercentage: number;
    mostRepeatedMessages: RepeatedMessage[];
}

export function analyseCommitRepetition(commits: Commit[]): CommitRepetitionAnalysis {
    const messages = new Map<string, number>();

    let analysedCommits = 0;

    for (const commit of commits) {
        const subject = commit.subject.trim();

        if (/^Merge (branch|pull request|remote-tracking branch|tag|commit)\b/i.test(subject)) {
            continue;
        }

        analysedCommits++;

        messages.set(
            subject,
            (messages.get(subject) ?? 0) + 1
        );
    }

    const repeatedMessages = Array.from(
        messages,
        ([subject, count]) => ({ subject, count })
    ).filter(message => message.count > 1).sort((a, b) => b.count - a.count);

    const duplicateCommits = analysedCommits - messages.size;

    return {
        analysedCommits,
        uniqueMessages: messages.size,
        repeatedMessages: repeatedMessages.length,
        duplicateCommits,
        duplicatePercentage: analysedCommits > 0 ? (duplicateCommits / analysedCommits) * 100 : 0,
        mostRepeatedMessages: repeatedMessages.slice(0, 5)
    };
}