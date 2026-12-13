import type { GitShameReport } from "../report/builder.js";
import { escapeXml } from "../utils/xml.js";
import { wrapText } from "../utils/text.js";

export function renderPlaque(report: GitShameReport, githubUsername?: string, scope: "repository" | "github" = "repository"): string {
    const {
        dignity,
        totalCommits,
        messageAnalysis,
        timingAnalysis,
        repetitionAnalysis
    } = report;

    const colour = dignity.score === null ? "#8b949e" : dignity.score >= 80 ? "#3fb950" : dignity.score >= 50 ? "#d29922": "#f85149";
    const score = dignity.score === null ? "N/A" : String(dignity.score);
    const progress =dignity.score ?? 0;

    const statistics = [
        {
            label: "Commits investigated",
            value: totalCommits.toLocaleString("en-GB")
        },
        {
            label: "Commit negligence",
            value: `${messageAnalysis.vaguePercentage.toFixed(2)}%`
        },
        {
            label: "Crimes against sleep",
            value: `${timingAnalysis.lateNightPercentage.toFixed(2)}%`
        },
        {
            label: "Weekend misconduct",
            value: `${timingAnalysis.weekendPercentage.toFixed(2)}%`
        },
        {
            label: "Criminal repetition",
            value: `${repetitionAnalysis.duplicatePercentage.toFixed(2)}%`
        }
    ];

    const evidenceRows = statistics.map((statistic, index) => {
        const y = 96 + (index * 23);

        return `
            <text
                x="190" y="${y}"
                font-family="monospace"
                font-size="12"
                fill="#8b949e"
            >${statistic.label}</text>

            <text
                x="488" y="${y}"
                text-anchor="end"
                font-family="monospace"
                font-size="13"
                font-weight="bold"
                fill="#e6edf3"
            >${statistic.value}</text>
        `;
    }).join("\n");

    const verdictLines = wrapText(dignity.verdict, 52);

    const extraHeight = Math.max(
        0,
        verdictLines.length - 1
    ) * 16;

    const height = 270 + extraHeight;

    const verdictRows = verdictLines.map((line, index) => {
        const y = 230 + (index * 16);

        return `
            <text
                x="260" y="${y}"
                text-anchor="middle"
                font-family="monospace"
                font-size="14"
                font-weight="bold"
                fill="${colour}"
            >${escapeXml(line)}</text>
        `;
    }).join("\n");

    const subtitle = githubUsername ? `@${githubUsername} / ${
        scope === "github" ? "ACCESSIBLE REPOSITORIES" : "SINGLE REPOSITORY"
    }` : "CERTIFICATE OF QUESTIONABLE COMPETENCE";

    return `
<svg xmlns="http://www.w3.org/2000/svg"
     width="520"
     height="${height}"
     viewBox="0 0 520 ${height}">

    <rect
        x="2" y="2"
        width="516" height="${height - 4}"
        rx="10"
        fill="#0d1117"
        stroke="#f85149"
        stroke-width="2"
    />

    <text
        x="260" y="35"
        text-anchor="middle"
        font-family="monospace"
        font-size="21"
        font-weight="bold"
        letter-spacing="5"
        fill="#f85149"
    >GITSHAME</text>

    <text
        x="260" y="54"
        text-anchor="middle"
        font-family="monospace"
        font-size="10"
        fill="#8b949e"
    >${escapeXml(subtitle)}</text>

    <circle
        cx="113" cy="143"
        r="48"
        fill="none"
        stroke="#30363d"
        stroke-width="7"
    />

    ${progress > 0 ? `
    <circle
        cx="113" cy="143"
        r="48"
        fill="none"
        stroke="${colour}"
        stroke-width="7"
        pathLength="100"
        stroke-dasharray="${progress} 100"
        stroke-linecap="round"
        transform="rotate(-90 113 143)"
    />` : ""}

    <text
        x="113" y="147"
        text-anchor="middle"
        font-family="monospace"
        font-size="34"
        font-weight="bold"
        fill="${colour}"
    >${score}</text>

    <text
        x="113" y="166"
        text-anchor="middle"
        font-family="monospace"
        font-size="10"
        fill="#8b949e"
    >DIGNITY / 100</text>

    <path
        d="M25 68 H495"
        stroke="#30363d"
    />

    ${evidenceRows}

    <path
        d="M25 208 H495"
        stroke="#30363d"
    />

    ${verdictRows}

    <text
        x="260" y="${height - 20}"
        text-anchor="middle"
        font-family="monospace"
        font-size="10"
        font-style="italic"
        fill="#8b949e"
    >The prosecution rests. Unlike you.</text>

</svg>`.trim();
}