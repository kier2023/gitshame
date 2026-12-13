import { mkdtempSync, chmodSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";

export type TemporaryDirectoryErrorCode =
    | "CREATE_FAILED"
    | "PERMISSIONS_FAILED"
    | "CLEANUP_FAILED";

export class TemporaryDirectoryError extends Error {
    constructor(
        public readonly code: TemporaryDirectoryErrorCode,
        message: string,
        options?: ErrorOptions
    ) {
        super(message, options);
        this.name = "TemporaryDirectoryError";
    }
}

export function withTemporaryDirectory<T>(operation: (directory: string) => T): T {
    let directory: string;

    try {
        directory = mkdtempSync(resolve(tmpdir(), "gitshame-"));
    } catch {
        throw new TemporaryDirectoryError(
            "CREATE_FAILED",
            "Unable to create a temporary investigation directory."
        );
    }

    let operationError: unknown;

    try {
        if (process.platform !== "win32") {
            try {
                chmodSync(directory, 0o700);
            } catch {
                throw new TemporaryDirectoryError(
                    "PERMISSIONS_FAILED",
                    "Unable to secure the temporary investigation directory."
                );
            }
        }

        return operation(directory);
    } catch (error) {
        operationError = error;

        throw error;
    } finally {
        try {
            rmSync(directory, {
                recursive: true,
                force: true,
                maxRetries: 3,
                retryDelay: 200
            });
        } catch {
            throw new TemporaryDirectoryError(
                "CLEANUP_FAILED",
                "Temporary investigation data could not be removed. " +
                "Investigation aborted. Check your temporary directory " +
                "for residual GitShame data.",
                { cause: operationError }
            );
        }
    }
}