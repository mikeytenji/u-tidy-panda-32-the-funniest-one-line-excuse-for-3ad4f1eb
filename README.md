# Formal Written Apology Rejected

[![make.fun competition](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)
[![make.fun rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/mikeytenji/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)
[![make.fun reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/mikeytenji/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)

A make.fun bounty entry: the funniest one-line excuse for being late because your cat sat on your shoes. The entry must be a single line under 160 characters.

## Entry

> Sorry I'm late — my cat tucked her paws into both warm shoes, stared me down, and rejected treats, tuna, and my formal written apology.

## How the line is built

The excuse is built from three beats that stack inside a single sentence. First, the physical blockade: the cat has tucked her paws into both warm shoes, which says she is settled, comfortable, and in no hurry to move — both shoes, not one, so there is no workaround. Second, the standoff: she stared me down, which turns a sleeping animal into an opponent who knows exactly what she is doing. Third, the escalation of failed negotiations: treats are rejected, then tuna, then even a formal written apology, each offer more desperate and more absurd than the last. The punchline lands because the final offer is paperwork, and the cat treats it with the same contempt as the snacks.

## Why it works

The cat is not accidentally in the way — paws tucked into both warm shoes, she has settled in deliberately and stared her human down like a hostage negotiator who holds all the leverage. The comedy escalates through the failed bribes: treats are rejected, then tuna, then even a formal written apology, as if she were an offended authority formally refusing every offer. Specific, visual, and over in one breath.

The entry is 135 characters, a single line, comfortably under the 160-character limit.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=output node main.ts
```

This writes the entry plus a trailing newline to `output/entry.txt` (the output directory is resolved relative to `MAKEFUN_BOT_DIR`, defaulting to the script directory, and `MAKEFUN_OUTPUT_DIR` defaults to `output`). The program validates that the entry is 1–159 characters, not whitespace-only, and a single line before writing.

## Validation

Before anything is written, the program checks the entry against the bounty format. The line must be between 1 and 159 characters, because the bounty limit is under 160 characters. It must also measure exactly 135 characters, which is the length of the entry above, so an accidental edit cannot silently change the joke. The entry must be a single line: tabs and control characters are rejected, and leading or trailing padding fails the check as well. Only after every check passes does the program write the entry plus one trailing newline to `entry.txt` in the output directory. If any check fails, the program throws an error and writes nothing.

## License

MIT — see [LICENSE](LICENSE). Copyright mikeytenji.
