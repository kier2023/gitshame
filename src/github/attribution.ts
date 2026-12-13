import type { Commit } from "../git/history.js";
import type { GitHubUser } from "./auth.js";

export function filterCommitsByIdentity(
    commits: Commit[],
    user: GitHubUser,
    verifiedEmails: string[]
): Commit[] {
    const knownEmails = new Set(
        verifiedEmails.map(email =>
            email.trim().toLowerCase()
        )
    );

    return commits.filter(commit => {
        const email = commit.authorEmail
            .trim()
            .toLowerCase();

        if (knownEmails.has(email)) {
            return true;
        }

        const noreplyMatch = email.match(
            /^(\d+)\+([a-z0-9-]+)@users\.noreply\.github\.com$/
        );

        if (noreplyMatch) {
            return noreplyMatch[1] === String(user.id);
        }

        return false;
    });
}