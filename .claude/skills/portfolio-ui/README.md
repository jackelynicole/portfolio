# portfolio ui

notes on how i build this site, and how to work on it with an agent without losing the thread.

## what this is

my portfolio is also my design system. the colors, type and spacing are tokens, the playground is where i try ideas before they earn a place on a page, and the oracle is the most playful thing on the site. the goal is that every page feels like it came from the same hand.

## values

1. **design tokens over primitive values.** if a color or size shows up in a component as a raw value, that's a bug. change the token, then the page.
2. **one focal point.** every page should make one thing clear at first glance. the oracle leads with its question. the case studies lead with the problem.
3. **hairlines, not boxes.** borders are 0.8px and do the work that shadows and gradients would do elsewhere. nothing is drop-shadowed.
4. **restrained motion.** every animation has a still version. if reduced motion is on, nothing moves that matters.
5. **the voice is dry.** the copy is a little playful and never corporate. the oracle, the advertisement and the jack card all sound like the same person.
6. **check the edges.** narrow screens, long names, reduced motion, keyboard use, and the state where something has gone wrong.

## using the agent skill

the skill lives in `.claude/skills/portfolio-ui/`. claude code loads it when you work on this project, so you don't need to name it. a few prompts that work well:

1. **add a panel.** "add a panel to the playground next to the jack card. use the tela surface and keep the other panels as they are."
2. **review a page.** "look at the capstone page on a phone. what's the first thing i see, and is it the thing i want people to see?"
3. **tokenise something.** "this card has a hex value hard-coded. find the closest token, or tell me what token to add."
4. **fix the edges.** "try the oracle on a narrow screen with a long question. fix whatever breaks, and leave the design alone."

## what it won't do

it won't commit, push or delete things without asking. it won't rewrite your copy. if a change would make a page harder to read, it will tell you once and then do what you asked.
