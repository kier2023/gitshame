# ╰（‵□′）╯ G I T S H A M E

**Your Git history is admissible evidence.**

A CLI that inspects your Git history and tells you exactly how shit you are at software development.

You've spent years accumulating technical debt, writing meaningless commit messages and convincing yourself that working until 4 AM constitutes dedication.

It's time somebody held you accountable.

GitShame investigates your Git history, identifies questionable development habits, delivers a personalised verbal assault and awards you a dignity score out of 100.

You have the right to remain silent. Unfortunately, Git has receipts.

## Installation

```bash
npm install -g @kier7744/gitshame
```

### Requirements

- Node.js 24
- Git
- GitHub CLI (`gh`) — required for GitHub investigations only

GitShame has been developed and tested on Windows. Linux and macOS compatibility have not yet been formally verified.

## Usage

### Investigate yourself

Navigate to any local Git repository and run:

```bash
gitshame
```

Congratulations. You've successfully volunteered to be prosecuted.

### Investigate a remote repository

```bash
gitshame --repo owner/repository
```

Why limit your disappointment to your own codebase?

### Investigate a specific developer

```bash
gitshame --repo owner/repository --author username
```

Other people's incompetence is not your fucking responsibility.

### Investigate your GitHub career

```bash
gitshame --github
```

Every repository accessible through your authenticated GitHub account becomes a potential crime scene.

### Investigate somebody else's GitHub career

```bash
gitshame --github --author username
```

Investigates the specified developer's attributable commits across repositories accessible to your authenticated account.

It cannot magically access repositories you don't have permission to access. This is GitShame, not fucking MI5.

## The charges

GitShame examines four categories of questionable development behaviour.

| Charge | Offence |
|---|---|
| Commit message negligence | Writing commit messages so vague they might as well be written in invisible ink. |
| Crimes against sleep | Committing between midnight and 04:59 instead of going to fucking bed. |
| Weekend misconduct | Spending your weekends developing software instead of developing a personality. |
| Criminal repetition | Repeatedly submitting identical commit messages because you clearly don't give a shit. |

Commit timing is assessed using the author's recorded local timestamp. Automatically generated merge-style messages are excluded from repetition analysis.

## The verdict

Your offences contribute towards a dignity score between 0 and 100.

A higher score indicates fewer detected offences. A lower score suggests that you should go outside, touch some grass and pick up a dictionary on your way back, because if you’re this fucking incompetent in a language that literally tells you where you fucked up, right down to the line number, I can only imagine the atrocities you commit against the one you’ve been speaking your entire life.

Repositories and developer histories containing fewer than ten commits receive no numerical score.

Even this kangaroo court requires sufficient evidence.

GitShame is a satirical development tool. Its dignity score is not a scientifically validated measure of software engineering competence, productivity or professional ability.

If you're using it to make recruitment decisions, you're probably the one who needs investigating.

## Certificates of professional disgrace

Want permanent evidence of your questionable competence?

```bash
gitshame --plaque
```

Generate an SVG certificate containing your dignity score and investigation statistics.

```bash
gitshame --github --plaque
```

Choose a destination:

```bash
gitshame --plaque --output disgrace.svg
```

Overwrite an existing certificate:

```bash
gitshame --plaque --output disgrace.svg --force
```

Apparently once wasn't humiliating enough.

Certificates can be embedded in GitHub profile READMEs, repository documentation or wherever else you feel compelled to advertise your shortcomings.

Go on. Put that on your fucking CV.

## GitHub authentication

GitHub investigations require an authenticated GitHub CLI session.

```bash
gh auth login
```

For investigations using your own verified email identities, you may also need to grant the appropriate email access scope:

```bash
gh auth refresh --hostname github.com --scopes user:email
```

GitShame uses your existing GitHub authentication and repository access permissions.

## Command reference

| Option | Description |
|---|---|
| `-h, --help` | Display this shit again. |
| `-v, --version` | Identify which version is responsible for hurting your feelings. |
| `-r, --repo <owner/repository>` | Investigate a remote GitHub repository. |
| `-g, --github` | Investigate accessible GitHub repositories. |
| `-a, --author <username>` | Investigate a specific developer. |
| `--plaque` | Generate an SVG certificate. |
| `-o, --output <path>` | Choose where to preserve the evidence. |
| `-f, --force` | Overwrite an existing certificate. |

The `--author` option requires either `--repo` or `--github`. The `--output` and `--force` options require `--plaque`.

## Privacy and security

Despite its deeply questionable personality, GitShame takes the handling of repository information seriously.

- Local analysis runs on your machine.
- Remote repositories are retrieved into temporary directories using isolated Git configuration.
- Temporary repository data is removed following normal investigation completion or handled failures.
- GitHub attribution uses verified email identities or GitHub commit attribution records.
- Third-party attribution requests are pinned to revision hashes captured from the retrieved repository.
- Incomplete account-wide investigations do not produce a final dignity verdict.
- SVG certificates contain aggregate statistics rather than raw commit messages or email addresses.

Terminal reports may display commit messages from private repositories. Review your output before sharing it publicly.

GitShame cannot guarantee complete historical attribution, secure deletion following abrupt process termination or the accuracy of author-supplied Git metadata.

For vulnerability reporting, see `SECURITY.md`.

## Disclaimer

GitShame is intended for entertainment and light-hearted self-reflection.

It contains profanity, sarcasm, deliberately offensive humour and absolutely unnecessary amounts of verbal abuse.

If that bothers you, uninstall it.

```bash
npm uninstall -g @kier7744/gitshame
```

There. Even the instructions for leaving are better documented than half your projects.

## Licence

MIT — Copyright © 2026 Kieron Skelton.

Use it. Modify it. Distribute it.

Just write a decent fucking commit message.
