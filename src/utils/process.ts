import { spawnSync } from "node:child_process";

export interface ProcessOptions {
    cwd?: string;
    env?: NodeJS.ProcessEnv;
    timeoutMs: number;
    maxBuffer?: number;
}

export interface ProcessResult {
    stdout: string;
    stderr: string;
    status: number;
}

export type ProcessErrorCode =
    | "NOT_FOUND"
    | "TIMEOUT"
    | "BUFFER_LIMIT"
    | "TERMINATED"
    | "EXECUTION_FAILED";

export class ProcessExecutionError extends Error {
    constructor(
        public readonly code: ProcessErrorCode,
        message: string
    ) {
        super(message);
        this.name = "ProcessExecutionError";
    }
}

export function runProcess(
    executable: string,
    args: string[],
    options: ProcessOptions
): ProcessResult {
    if (!Number.isSafeInteger(options.timeoutMs) || options.timeoutMs <= 0) {
        throw new Error("Invalid subprocess timeout.");
    }

    const result = spawnSync(executable, args, {
        cwd: options.cwd,
        env: options.env ?? process.env,
        encoding: "utf8",
        windowsHide: true,
        shell: false,
        timeout: options.timeoutMs,
        killSignal: "SIGKILL",
        maxBuffer: options.maxBuffer ?? 64 * 1024 * 1024,
        stdio: ["ignore", "pipe", "pipe"]
    });

    if (result.error) {
        const error = result.error as NodeJS.ErrnoException;

        switch (error.code) {
            case "ENOENT":
                throw new ProcessExecutionError(
                    "NOT_FOUND",
                    "The required executable could not be located."
                );

            case "ETIMEDOUT":
                throw new ProcessExecutionError(
                    "TIMEOUT",
                    "Subprocess execution timed out."
                );

            case "ENOBUFS":
                throw new ProcessExecutionError(
                    "BUFFER_LIMIT",
                    "Subprocess output exceeded the permitted limit."
                );

            default:
                throw new ProcessExecutionError(
                    "EXECUTION_FAILED",
                    "Subprocess execution failed."
                );
        }
    }

    if (result.status === null || result.signal !== null) {
        throw new ProcessExecutionError(
            "TERMINATED",
            "Subprocess execution was terminated."
        );
    }

    return {
        stdout: result.stdout ?? "",
        stderr: result.stderr ?? "",
        status: result.status
    };
}