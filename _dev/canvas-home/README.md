# ECON 0150 Canvas Home design session

Open [Linked cycles](linked-cycles.html), [Next checkpoint](next-checkpoint.html) or
[Weekly agenda](weekly-agenda.html) directly in a browser. Each page has its own
editable timeline. Keep the files together. No build, server or sign-in is needed.
The links at the top switch designs while keeping the sample week and color mode.
The design switcher and sample week controls are for review only.

## Starting prompt for Claude Code

> Help me run a design session on these three ECON 0150 Canvas Home mockups.
> Keep the semester strip, block cards, practical information and office hours
> table. Focus on the timeline in the middle. Before coding, explain what a
> student might misunderstand on October 7 and again on October 14. Show me a
> few ways to make the next action clear at Canvas width. Keep this work in
> the mockups and leave the live course files alone.

## The design question

Can a student tell what to practice now, which earlier skills they can revise,
and when they can try those skills again? Practice unlocks a checkpoint.
Revision leads back to a later checkpoint. An additional attempt uses the
same checkpoint as the new skills. The flexibility is built in, so students
do not need to email for an extension.

The compact cycle was a promising starting point. All three layouts remain
open for discussion. No timeline has been approved.

- **Linked cycles** shows two intervals between checkpoints. Practice and
  revision converge on the same date.
- **Next checkpoint** puts the date inside a compact loop and lists the work
  beside it.
- **Weekly agenda** puts practice, homework, revision and checkpoints on a
  vertical calendar.

## A quick comparison

1. Start on October 7. Find the October 9 homework, the Part 1 revision
   opportunity and the October 13 checkpoint.
2. Advance one sample week. On October 14, Part 2 moves into revision
   while Part 3 practice begins. Both lead to November 5.
3. Select a block and return with the Home icon. Try a roughly 706 px wide
   Canvas embed and a phone width.

## What to keep

- The whole semester across the top, with the course rail Home icon before
  Part 1. Each skill has one square. A shared outline groups a block's
  skills. Only Parts get labels. Keep the current block marked.
- The lesson card on block selection, using ECON 0100 as the visual reference.
- The two short items about practice, flexibility and materials above the
  office hours table. Keep the information directly visible on Home.
- Office hours arranged by day, time, person and room. Keep the sidebar
  redesign and future course rewrite separate.

## Editing

Each HTML file contains its own `timeline()` for content and `draw(el)` for
the diagram. Duplicate a file to explore a new direction. Shared styles live
in `course.css`. Shared navigation, Home information, office hours, block
cards and drawing helpers live in `course.js`. The three fonts come from
the shared course assets and are covered by `OFL.txt`.

`sample-data.js` is a frozen example built from ECON 0150 course content.
Homework and MiniExam dates come from Fall 2026. Here the MiniExam dates
stand in for checkpoints. Revision windows, weekly pacing, skill groupings
and thumbnail illustrations are examples. Office hours are historical.
The new semester schedule and policies remain open. The mockups run
offline. Links to actual course resources and videos require internet access.
