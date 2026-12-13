export function isSafeRepositoryName(value: unknown): value is string {
    if (typeof value !== "string") {
        return false;
    }

    const parts = value.split("/");

    if (parts.length !== 2) {
        return false;
    }

    const [owner, repository] = parts;

    return (
        owner.length > 0 &&
        repository.length > 0 &&
        !/[^a-zA-Z0-9-]/.test(owner) &&
        !/[^a-zA-Z0-9_.-]/.test(repository) &&
        repository !== "." &&
        repository !== ".."
    );
}