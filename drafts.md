# Drafts — One Line, No Mercy: Roast Your Codebase

Gate: `/output/entry.txt` must be UTF-8 text of 1 to 180 characters, not only whitespace. One line, one sentence, specific flaw, joke lands on first read.

Candidates (character counts include the final period):

1. (127) Our 4,000-line utils.ts still exports doStuff2_final_FINAL, and the 2019 TODO above it is the only documentation anyone trusts.
2. (110) The test suite is always green because CI runs npm test or true, which is also our entire deployment strategy.
3. (108) helpers2.js imports helpers.js, which imports helpers2.js, and the README still calls it clean architecture.
4. (102) Every bug fix adds another if user is 42 branch, so production is now 300 special cases holding hands.
5. (108) We have three date libraries, two auth systems, and one fixFixFinal function nobody dares delete since 2021.
6. (109) The README says run npm start, but that script died in 2022, so onboarding is asking Dave, who left in March.
7. (119) Our side project has 47 branches named test, test2 and please-work, and main has not compiled since the hackathon demo.
8. (135) Our config lives in .env, .env.local, config_old.json and a pinned 2020 Slack message, and that message is load-bearing infrastructure.

## Selection

Candidate 8 wins. It names four exact places a developer would recognise at 2am (.env, .env.local, config_old.json, a pinned Slack message), dates the mess (2020), and turns on the final clause: a chat message is load-bearing infrastructure. Every word works, the phrasing reads cleanly, and the criticism rings true without crude filler. Candidate 1 is the runner-up; it is specific but lists two flaws instead of landing one turn.

Final entry (135 characters):

Our config lives in .env, .env.local, config_old.json and a pinned 2020 Slack message, and that message is load-bearing infrastructure.
