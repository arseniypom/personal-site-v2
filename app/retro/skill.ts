/**
 * The retro skill from video 35, adapted for any kind of work (not only code) from Matt Pocock's retro skill
 * (MIT): https://github.com/mattpocock/skills/tree/main/skills/engineering/retro
 */
export const retroSkill = `---
name: retro
description: Runs a retrospective on a session and suggests changes to instructions, skills, files and checks, so the same problems don't happen again. Use when the user types /retro or asks for a retro or retrospective.
---

# Retro

Look back at a session and suggest changes to the setup you work in, so the next run goes better. Fix the setup, not the work from this session.

## 1. Read the session
Use the current session unless the user names another one. Find the moments that went wrong or took longer than they should: mistakes the user corrected, retries, long searches, questions the user answered twice, information you couldn't get.

## 2. Turn each moment into a fix
- Took long to find a file or fact: add a short pointer to where it is.
- Made a mistake a check could catch: add the check. In code, that's a test, lint rule or hook. Elsewhere, a step at the end of the skill, such as "before you finish, check every price against the price list". Prefer a check to a rule whenever one is possible.
- Made a mistake that needs judgment: add a rule where it's read when it matters. A skill for that task is better than general instructions, which load into every chat. Write what to do and why in a line or two.
- Needed information it couldn't reach: suggest a way to give access, such as a file in the project or a connector.
- Did slow, repetitive work: suggest a shorter way, such as a template or a script.
- Found instructions that change nothing, contradict each other or are out of date: suggest deleting them.

Read a file before you suggest an edit to it. If a rule or check already exists and didn't work, fix it instead of adding another.

## 3. Report and wait
Show a numbered list, most serious first. For each fix, give the moment it comes from, what to change, where, and the exact text. Drop any idea you can't tie to a specific moment in the session. If the session went smoothly, say so.

Change nothing until the user picks items, then apply only those. If you can't edit a file from here, give the final text and say where to paste it.`;

export const installPrompt = `Save this as a skill called retro, exactly as written.
In Claude Code, put it in ~/.claude/skills/retro/SKILL.md so it works in every project. In the Claude app, use Skill Creator to add it to my skills.

${retroSkill}`;
