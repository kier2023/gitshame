import { runProcess, ProcessExecutionError } from "../utils/process.js";
import { classifyGitHubError } from "./errors.js";

export function runGitHub(args: string[]): string {
    const env: NodeJS.ProcessEnv = {};

    for (const [key, value] of Object.entries(process.env)) {
        const normalisedKey = key.toUpperCase();

        if (
            normalisedKey === "GH_DEBUG" ||
            normalisedKey === "GH_PROMPT_DISABLED" ||
            normalisedKey === "GH_NO_UPDATE_NOTIFIER" ||
            normalisedKey === "GH_NO_EXTENSION_UPDATE_NOTIFIER"
        ) {
            continue;
        }

        env[key] = value;
    }

    try {
        const result = runProcess("gh", args, {
            timeoutMs: 120000,
            env: {
                ...env,
                GH_PROMPT_DISABLED: "1",
                GH_NO_UPDATE_NOTIFIER: "1",
                GH_NO_EXTENSION_UPDATE_NOTIFIER: "1"
            }
        });

        if (result.status !== 0) {
            throw classifyGitHubError(result.stderr);
        }

        return result.stdout.trim();
    } catch (error) {
        if (error instanceof ProcessExecutionError && error.code === "NOT_FOUND") {
            throw new ProcessExecutionError(
                "NOT_FOUND",
                "GitHub CLI is not installed or available on PATH. " +
                "At least install the fucking thing first: https://cli.github.com/"
            );
        }

        throw error;
    }
}