import chalk from "chalk";
import boxen from "boxen";
import { Command } from "commander";
import { readFileSync } from "node:fs";

const packageJson = JSON.parse(
    readFileSync(
        new URL("../../package.json", import.meta.url),
        "utf8"
    )
) as {
    version: string;
    description: string;
};

export interface GitShameOptions {
    plaque?: boolean;
    output?: string;
    force?: boolean;
    repo?: string;
    github?: boolean;
    author?: string;
}

export function parseOptions(): GitShameOptions {
    const program = new Command();

    program
        .name("gitshame")
        .description(packageJson.description)
        .version(
            packageJson.version,
            "-v, --version",
            "Find out which version is responsible for hurting your feelings."
        )
        .helpOption(
            "-h, --help",
            "Display this shit again. Even though you're already fucking looking at it."
        )
        .option(
            "--plaque",
            "Generate an SVG certificate of professional disgrace."
        )
        .option(
            "-o, --output <path>",
            "Choose where to preserve the evidence."
        )
        .option(
            "-f, --force",
            "Overwrite your previous certificate. Apparently once wasn't humiliating enough."
        )
        .option(
            "-r, --repo <owner/repository>",
            "Investigate a remote GitHub repository. Nobody is fucking safe."
        )
        .option(
            "-g, --github",
            "Investigate your entire GitHub career. How much damage could one developer possibly do?"
        )
        .option(
            "-a, --author <username>",
            "Investigate a specific developer. Make the humiliation personal."
        )
        .allowExcessArguments(false);

    program.configureHelp({
        styleTitle: (text) => chalk.bold.cyan(text),
        styleUsage: (text) => chalk.white(text),
        styleOptionText: (text) => chalk.bold.green(text),
        styleOptionDescription: (text) => chalk.white(text),
        styleDescriptionText: (text) => chalk.dim(text)
    });

    const helpBanner = [
        chalk.bold.red("╰（‵□′）╯ G I T S H A M E"),
        chalk.dim("Your Git history is admissible evidence."),
        "",
        chalk.dim(`VERSION ${packageJson.version}`)
    ].join("\n");

    program.addHelpText(
        "beforeAll",
        "\n" +
        boxen(helpBanner, {
            padding: 1,
            margin: 1,
            borderStyle: "double",
            borderColor: "red",
            textAlignment: "center"
        }) +
        "\n" +
        chalk.bold.yellow(
            "Need help? Fucking hell. We haven't even started."
        ) +
        "\n"
    );

    program.addHelpText(
        "after",
        "\n" +
        chalk.dim("─".repeat(58)) +
        "\n" +
        chalk.dim.italic(
            "Process completed successfully. Unlike your pathetic career."
        ) +
        "\n"
    );

    program.parse(process.argv);

    const options = program.opts<GitShameOptions>();

    if (!options.plaque && (options.output !== undefined || options.force)) {
        program.error(
            chalk.red(
                "You need --plaque before using --output or --force. " +
                "Read the fucking instructions."
            )
        );
    }

    if (options.github && options.repo !== undefined) {
        program.error(
            chalk.red(
                "You cannot combine --github and --repo. " +
                "Choose a fucking crime scene."
            )
        );
    }

    if (options.author !== undefined && !options.github && !options.repo) {
        program.error(
            chalk.red(
                "--author requires --github or --repo. " +
                "We need a fucking jurisdiction."
            )
        );
    }

    return options;
}