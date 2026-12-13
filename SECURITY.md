# Security Policy

## Supported Versions

Security updates are provided for the latest published release of GitShame.

| Version | Supported |
|---|---|
| 0.1.x | Yes |

## Reporting a Vulnerability

Please report suspected security vulnerabilities privately through the GitHub repository's Security tab using the private vulnerability reporting feature.

Do not disclose vulnerabilities through public issues, pull requests or discussions before they have been investigated.

Where possible, include:

- The affected GitShame version.
- Your operating system and Node.js version.
- A description of the vulnerability.
- Steps to reproduce the issue.
- Potential security implications.
- Any suggested mitigations.

Do not include authentication tokens, credentials, personal information or confidential repository contents in your report.

Reports will be investigated on a best-effort basis. GitShame is an independently maintained open-source project and does not operate under a guaranteed response or resolution timeframe.

## Security Architecture

GitShame incorporates several defensive measures:

- Centralised subprocess execution with execution timeouts and output limits.
- Subprocess execution without direct shell interpretation of user-supplied arguments.
- Isolated Git configuration for remote repository retrieval.
- Restricted remote Git transport protocols.
- Validation of GitHub API responses and repository identifiers.
- Structural validation of commit histories and revision hashes.
- Temporary repository directory cleanup following normal completion and handled failures.
- Developer attribution pinned to retrieved repository revision hashes.
- Withholding of final verdicts when account-wide investigations are incomplete.

## Privacy and Data Handling

GitShame performs analysis locally and does not operate a centralised data collection service or include application telemetry.

Remote investigations communicate with GitHub using Git and the authenticated GitHub CLI.

Repository histories, commit metadata and verified email identities may be processed locally during investigations.

Terminal reports may contain confidential commit messages. Users should review investigation output before sharing it.

Generated SVG certificates contain aggregate investigation statistics and, where applicable, the investigated GitHub username.

## Known Limitations

- Git metadata can be inaccurate, manipulated or incorrectly attributed.
- GitHub attribution records may be incomplete or change over time.
- Temporary data may remain following abrupt termination, system failure or unsuccessful filesystem cleanup.
- Filesystem cleanup does not constitute secure data erasure.
- Remote Git configuration isolation is not a complete security sandbox.
- GitShame relies on trusted local installations of Node.js, Git, GitHub CLI and its dependencies.
- Windows is the verified operating platform. Linux and macOS compatibility remain unverified.

GitShame is a satirical development tool and must not be relied upon as a security auditing, forensic investigation or professional assessment system.

## Responsible Disclosure

Good-faith security research and responsible vulnerability disclosure are welcomed.

Please conduct testing only against systems and repositories you own or have explicit permission to investigate.