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

## Skill-centred alternatives (2026-12-18, Claude Code)

Three more pages rework the loop around the skill, using what Taylor said
about Spring 2027: practice opens a skill on the checkpoint; a skill that is
not yet passed goes to a review session with a TA and is tried again in the
same class as the next checkpoint, for as long as class runs. Open
[Skill loop](skill-loop.html), [Skill lanes](skill-lanes.html) or
[Checkpoint day](checkpoint-day.html). They share `skill.css` and leave the
three earlier pages and the shared files unchanged.

- **Skill loop** follows one skill. The loop has an exit: Passed leaves it,
  Not yet goes round through a review session.
- **Skill lanes** maps the semester: one lane per Part, one column per
  checkpoint day. A column shows what is on the table that day. The fifth
  date (Dec 8) is a placeholder.
- **Checkpoint day** draws the class period: new skills first, then earlier
  skills until class ends. A Not yet skill moves on to the second half of
  the next checkpoint day.

After Taylor's review two comparison pages followed, each with three
variants stacked. [Loop studies](loop-studies.html) keeps the rounded-square
way back apart from the line to Passed. [Session line](session-line.html)
replaces the lanes with one line of Checkpoint Sessions, each showing which
Parts have skills on the table.

[Loop B studies](loop-b-studies.html) tightens the loop he leaned to
(Not yet rejoins the practice line): four variants, two of them returning
through the exercise and homework and two adding a Locked state.

[Home view](home-view.html) is the current candidate, with the three
infographics he approved: how a skill is passed (loop B, with the review
session on its left side), what unlocks a skill (three rows), and the line
of Checkpoint Sessions (a row of Part boxes at each session).

[Unlock studies](unlock-studies.html) holds three drafts of a second
infographic for a locked skill: the exercise and homework unlock the first
attempt, and a review session unlocks each later one.

Squares are skills and circles are practice, solid blue is passed and amber
is not yet, as in the Skillsheet Report. None is approved.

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
