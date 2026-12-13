import { getAuthenticatedUser, getGitHubUser, type GitHubUser } from "./auth.js";
import { runGitHub } from "./client.js";
import { parseGitHubJson } from "./json.js";

export function parseVerifiedEmailAddresses(value: unknown): string[] {
    if (!Array.isArray(value) || !value.every(page => Array.isArray(page))) {
        throw new Error("GitHub returned an unexpected email structure.");
    }

    const emails = new Set<string>();

    for (const entry of value.flat()) {
        if (typeof entry !== "object" || entry === null || Array.isArray(entry)) {
            throw new Error("GitHub returned an invalid email record.");
        }

        const record = entry as Record<string, unknown>;

        if (
            typeof record.email !== "string" ||
            record.email.trim().length === 0 ||
            /[\u0000-\u001f\u007f-\u009f]/.test(record.email) ||
            typeof record.verified !== "boolean"
        ) {
            throw new Error(
                "GitHub returned invalid email metadata. " +
                "The evidence has been compromised."
            );
        }

        if (record.verified) {
            emails.add(record.email.trim().toLowerCase());
        }
    }

    return [...emails];
}

export function getVerifiedEmailAddresses(): string[] {
    const response = runGitHub([
        "api",
        "--hostname",
        "github.com",
        "--paginate",
        "--slurp",
        "user/emails?per_page=100"
    ]);

    return parseVerifiedEmailAddresses(
        parseGitHubJson(response)
    );
}

export interface GitHubIdentity {
    user: GitHubUser;
    verifiedEmails: string[];
}

export function getAuthenticatedIdentity(): GitHubIdentity {
    return {
        user: getAuthenticatedUser(),
        verifiedEmails: getVerifiedEmailAddresses()
    };
}

export type InvestigationIdentity = | {
    method: "email";
    user: GitHubUser;
    verifiedEmails: string[];
} | {
    method: "github";
    user: GitHubUser;
};

export function resolveInvestigationIdentity(requestedAuthor: string): InvestigationIdentity {
    const authenticatedUser = getAuthenticatedUser();
    const user = requestedAuthor.trim().toLowerCase() === authenticatedUser.login.toLowerCase() ? authenticatedUser : getGitHubUser(requestedAuthor);

    if (user.id === authenticatedUser.id) {
        return {
            method: "email",
            user,
            verifiedEmails: getVerifiedEmailAddresses()
        };
    }

    return {
        method: "github",
        user
    };
}