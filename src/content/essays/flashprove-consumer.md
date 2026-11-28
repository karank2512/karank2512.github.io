---
title: 'did the user get the reply that was proved?'
date: '2026-11-28'
hook: 'a real proof verifies end to end, and a naive integration still released unproved replies in 11 of 13 adversarial runs. the upstream pattern held at 0 false accepts. here is where the gap actually sits.'
topics: ['Verification', 'Synthetic fixture, no live endpoint']
---

a model provider can now attach a cryptographic proof to a reply. run the verifier, get a `YES`, and the reply tokens are bound to the committed weights. i wanted to know the boring end of that pipeline: when the proof checks out, does the reply the user actually reads match the reply that was proved?

the answer turns out to depend on a few lines of application code that the proof system does not ship.

## what i measured

upstream is [FlashProve](https://github.com/anthropics/FlashProve) pinned at `9e2bdd8`. it ships a cpu verifier (`cp_verify`) and an integration checker (`check_proof.py`) that binds a proof to request bytes the client supplies itself, under an exact-match policy with a next-token check. the test fixture is a real 4,145,300-byte proof for an eight-layer synthetic-weight model: a 64-token request covering positions 61 to 63 plus the next token (199). the proved reply is the token sequence `[336, 473, 346, 199]`.

nothing in it decides which bytes your app hands to the user after the `YES`. that is the consumer boundary. upstream's own docs say the consumer must get exactly the checked tokens, but no mechanism shipped upstream binds the object the consumer reads to the bytes the checker checked. i wanted to see what happens when an app gets that wrong, and whether the intended pattern holds when the serving side is hostile.

so i built a local serving channel and four consumer policies:

- **a, the naive app.** verifies a request artifact the server sent over, then renders whatever tokens arrived on the channel. the checkbox integration: a verifier pass decorating an unverified stream.
- **b, the upstream pattern.** the request file is rebuilt from the tokens the client actually observed; the reply is released only if the checker exits 0 with a `verified` verdict, and the released object is a snapshot taken at check time.
- **b-sb, b minus the copy.** same checks, but the released object is a live view into a buffer the serving side can still write to. the zero-copy version of the same integration.
- **c, the frozen release.** the consumer receives a separate copy derived from the checked bytes themselves, and every terminal state is explicit: released, withheld, inconclusive.

every check ran through the real `cp_verify` and the real `check_proof.py` (74 of 82 rows; the rest were withheld before a check or reused a cached verdict). no mocks, no reimplemented checks, the fixture proof byte-for-byte unchanged. 23 cases, 82 runs. honest traffic (transport rechunking, out-of-order packets the client reassembles, harmless buffering, a retry on a fresh session) ran next to an adversarial twin for each: substitution after a successful verify, a token swapped in from another reply, a missing first or last covered token, duplicated and reordered tokens, consume-after-timeout, consume-after-failure, stale retry state, a post-check buffer mutation, a tampered next-token file, a replay in a new session, and a stream with no terminal marker.

## what i found

- **the honest proof verifies end to end.** `cp_verify`: exit 0, last line `YES`, `covered: r=60 e=64 tokens=61..63`. `check_proof.py`: exit 0, `outcome=verified`, 3 checked tokens, `next_token=199`. median check ~1.23 s, peak child memory ~162 mb.
- **the naive app released unproved replies in 11 of 13 adversarial runs.** substituted, truncated, duplicated and reordered streams all reached the consumer while the artifact check still passed. the `YES` was real. it just was not about the bytes the user read. (the other two released the proved tokens: one tampered with a file the naive path never consults, one was an honest stream with no terminal marker. the naive app also scrambled an honest stream whose packets arrived out of order.)
- **the upstream pattern held completely: 0 false accepts, 0 false rejects across 23 runs.** every mismatch came back as a rejection from the real verifier (`NO: proof-refused`, or a script-layer check for the tampered next-token file). the two inconclusive runs, an overlong stream and a killed check, withheld rather than releasing. that is the right answer to "i don't know."
- **the shared-buffer variant fell once.** the check passed, then the serving side mutated the buffer the consumer was still reading. 1 false accept: the token the user got was never the token that was proved.
- **the frozen release closed it.** 0 false accepts, and the post-check mutation was flagged as a tamper instead of being silently served. the flag comes from comparing the released copy with the live buffer at release time, not from a scripted outcome. the mutation in the harness is a synchronous step between check and release, not a concurrent race.

## the `YES` is about bytes, not about what you render

the interesting failure is architectural, not cryptographic. `cp_verify` answers a narrow question: do these request bytes, this proof and this commitment line up? under policy a, the checked bytes and the rendered bytes are different objects, so the proof says nothing about the render. that is how eleven attacks landed without breaking anything upstream. the verifier was never the weak link.

b fixes the input side: the client builds the request from what it saw, so a swapped stream fails the exact-match check. that is what upstream intends, and it earned its keep. ten real rejections, zero false alarms, and every benign transport oddity passed.

the one thing b does not cover is the output side of the same boundary. if the "verified reply" is a reference into memory the serving side can still write, the check and the consumption can disagree, and the check loses. c's fix is almost insulting in hindsight: copy the checked bytes out and freeze them before anything renders. if the released object is a separate copy the server cannot write to, a post-check mutation has nothing to hit.

worth being precise about scope: this is not a FlashProve vulnerability. upstream's own suite already rejects every request, proof and commitment mutation i ran, through the real verifier. the gap lives one layer down, in consumer code upstream does not ship. [upstream-coverage.md](https://github.com/karank2512/flashprove-consumer-repro/blob/main/upstream-coverage.md) maps every case to what the pin already covers before claiming anything new.

## try it

docker and one image pull, about five minutes:

```bash
git clone https://github.com/karank2512/flashprove-consumer-repro
cd flashprove-consumer-repro
bash run_all.sh
```

the script verifies the fixture checksums, builds `cp_verify` from the pinned upstream source, runs the honest verifier pass, executes the 82-run matrix through the real checker, and regenerates `results/summary.json`. per-run verifier logs land in `results/cases/`; `python3 tests/test_results.py` checks the recorded expectations over the recorded matrix.

## limits

the fixture's tokens are arbitrary integers, not natural language, so it cannot prove a complete chat answer. "completion" here means the declared fixture range, not an EOS. all cases are fixed scripted inputs, and the mutation in the post-check case is a synchronous step between check and release, not a concurrent race. everything ran on a laptop against a local harness: no live endpoint, no real provider traffic, no network attacker. the build ran in a `gcc:14` container because this mac cannot run the pinned toolchain natively (apple clang, no gnu coreutils); a real linux host would be a cleaner record. cases not run: a graceful `NOT CHECKED` under real memory limits, the `e = T` edge, the clipped-gap fixture, and the a/b-sb pair on the retry cases. all listed in [WRITEUP.md](https://github.com/karank2512/flashprove-consumer-repro/blob/main/WRITEUP.md) section 5. and the obvious boundary: nothing here protects a compromised client machine.

code, logs and the full case record: [github.com/karank2512/flashprove-consumer-repro](https://github.com/karank2512/flashprove-consumer-repro). `bash run_all.sh` reproduces every number above. upstream: [anthropics/FlashProve](https://github.com/anthropics/FlashProve) @ `9e2bdd8`.
