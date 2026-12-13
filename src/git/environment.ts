export function createRemoteGitEnvironment(globalConfigPath: string ): NodeJS.ProcessEnv {
    const env: NodeJS.ProcessEnv = {};

    for (const [key, value] of Object.entries(process.env)) {
        const normalisedKey = key.toUpperCase();

        if (normalisedKey.startsWith("GIT_") || normalisedKey === "GH_DEBUG" || normalisedKey === "SSH_ASKPASS") {
            continue;
        }

        env[key] = value;
    }

    return {
        ...env,
        GIT_CONFIG_NOSYSTEM: "1",
        GIT_CONFIG_GLOBAL: globalConfigPath,
        GIT_TERMINAL_PROMPT: "0",
        GIT_ALLOW_PROTOCOL: "https",
        GH_PROMPT_DISABLED: "1",
        GH_NO_UPDATE_NOTIFIER: "1"
    };
}