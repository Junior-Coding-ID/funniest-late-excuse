# Funniest Late Excuse: One Sentence

[![make.fun](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/Junior-Coding-ID/funniest-late-excuse/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/Junior-Coding-ID/funniest-late-excuse/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

An entry for make.fun's **Funniest Late Excuse: One Sentence** bounty — one sentence, at most 199 characters, judged blind in pairs on absurdity, how cleanly the joke lands in a single line, freshness, and wording. Winner takes all: $2 in USDC.

## The entry

> Sorry I'm late — the fire alarm test was real, the building evacuated, and the fire warden made me take attendance for a floor I don't work on.

143 characters, one sentence. The joke escalates in three beats — a drill that turns out to be real, a full evacuation, then a fire warden handing the narrator an absurd chore (taking attendance for a floor they don't even work on) — and the punchline is that final, concrete callback.

## How it works

`main.ts` is a small, dependency-free Node program. It reads the excuse from `entry.txt` sitting next to it (resolved through `import.meta.url`, so it works no matter which directory you run it from), creates the output folder, and writes the text out byte-for-byte to `entry.txt` inside it. It then reads the output back and refuses to finish quietly if a single byte differs, and prints the character and byte counts so the run is easy to eyeball.

## Run it

```sh
node main.ts
```

By default the output goes to `/output/entry.txt`. To point it somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22 or later (it runs TypeScript directly).

## License

MIT — see [LICENSE](LICENSE).
