import { runProcess, ProcessExecutionError } from "../utils/process.js";

// Gonna need to establish whether we're inside a git repository
// before we even analyse someone's fucking git history.
export function isGitRepository(): boolean {
    try {
        const result = runProcess(
            "git",
            ["rev-parse", "--is-inside-work-tree"],
            {
                cwd: process.cwd(),
                timeoutMs: 10000,
                env: {
                    ...process.env,
                    LC_ALL: "C"
                }
            }
        );

        if (result.status !== 0) {
            if (result.stderr.trimStart().startsWith("fatal: not a git repository")) {
                return false;
            }

            throw new Error(
                "Git repository detection failed. " +
                "The crime scene could not be established."
            );
        }

        return result.stdout.trim() === "true";
    } catch (error) {
        if (error instanceof ProcessExecutionError && error.code === "NOT_FOUND") {
            throw new ProcessExecutionError(
                "NOT_FOUND",
                "Git is not installed or available on PATH. " +
                "How the fuck did you get this far?"
            );
        }

        throw error;
    }
}