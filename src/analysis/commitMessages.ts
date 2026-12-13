import type { Commit } from "../git/history.js";

// Some developers consider these documentation.
const VAGUE_MESSAGES = new Set([
    "fix",
    "fixes",
    "fix stuff",
    "fix bug",
    "bug fix",
    "update",
    "updates",
    "changes",
    "stuff",
    "wip",
    "test",
    "testing",
    "misc",
    "asdf",
    "temp",
    "oops",
    "ffs",
    "whatever",
    "commit",
    "please work",
    "code tidy",
    "tidy code",
    "tidy up",
    "cleanup",
    "clean up",
    "code cleanup",
    "code clean up",
    "code changes",
    "code updates",
    "minor changes",
    "small changes",
    "various changes",
    "general improvements",
    "minor improvements",
    "general fixes",
    "minor fixes",
    "miscellaneous changes",
    "refactor",
    "refactoring",
    "improvements",
    "housekeeping"
]);

const VAGUE_PATTERNS: RegExp[] = [
    /^(?:fix|fixed|fixes)(?:\s+(?:it|this|that|stuff|things|again|bugs?|issues?))+$/,
    /^(?:update|updated|change|changed)(?:\s+(?:some|more|stuff|things|it|this|that))+$/,
    /^(?:more|some|random)\s+(?:stuff|things|changes|fixes)$/,
    /^(?:actually|finally)\s+fixed\s+it(?:\s+this\s+time)?$/,
    /^(?:fuck knows|fuck it|no idea|why not|whatever works)$/,
    /^(?:please|just)\s+(?:work|fucking work)$/
];

export interface CommitMessageAnalysis {
    totalCommits: number;
    vagueMessages: number;
    vaguePercentage: number;
}

export function analyseCommitMessages(commits: Commit[]): CommitMessageAnalysis {

    let vagueMessages = 0;

    for (const commit of commits) {
        const subject = commit.subject
            .trim()
            .toLowerCase()
            .replace(/^[a-z]+(?:\([^)]*\))?!?:\s*/, "")
            .replace(/[.!?]+$/, "")
            .replace(/\s+/g, " ")
            .trim();

        if (!subject || VAGUE_MESSAGES.has(subject) || VAGUE_PATTERNS.some(pattern => pattern.test(subject))) {
            vagueMessages++;
        }
    }

    return {
        totalCommits: commits.length,
        vagueMessages,
        vaguePercentage: commits.length > 0 ? (vagueMessages / commits.length) * 100 : 0
    };
}