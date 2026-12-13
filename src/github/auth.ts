import { runGitHub } from "./client.js";
import { parseGitHubJson } from "./json.js";

export interface GitHubUser {
    id: number;
    login: string;
    name: string | null;
}

export function parseGitHubUser(value: unknown): GitHubUser {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        throw new Error("GitHub returned an invalid user.");
    }

    const user = value as Record<string, unknown>;

    if (
        typeof user.id !== "number" ||
        !Number.isSafeInteger(user.id) ||
        user.id <= 0 ||
        typeof user.login !== "string" ||
        user.login.length === 0 ||
        user.login.length > 39 ||
        /[^a-zA-Z0-9-]/.test(user.login) ||
        (
            user.name !== null &&
            typeof user.name !== "string"
        )
    ) {
        throw new Error(
            "GitHub returned invalid user metadata. " +
            "We can't prosecute someone who doesn't fucking exist."
        );
    }

    return {
        id: user.id,
        login: user.login,
        name: user.name
    };
}

export function getAuthenticatedUser(): GitHubUser {
    const response = runGitHub([
        "api",
        "--hostname",
        "github.com",
        "user"
    ]);

    return parseGitHubUser(parseGitHubJson(response));
}

export function getGitHubUser(username: string): GitHubUser {
    const login = username.trim();

    if (login.length === 0 || login.length > 39 || /[^a-zA-Z0-9-]/.test(login)) {
        throw new Error(
            "Invalid GitHub username. " +
            "At least give us a fucking suspect."
        );
    }

    const response = runGitHub([
        "api",
        "--hostname",
        "github.com",
        `users/${encodeURIComponent(login)}`
    ]);

    return parseGitHubUser(parseGitHubJson(response));
}