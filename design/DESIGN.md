# HIVE CAI Lab

The design system for the HIVE CAI Lab website. It is built from the lab's own material: the logo, the July 2026 research agenda, and the illustration on the VSCA toolkit.

## The idea

The logo is a hexagon that is also a speech bubble, with two dots joined by a line for eyes. Three things come from it and nothing else is decorative:

- **The bubble** holds a conversation. Use it once per page at most.
- **The hexagon** frames people. Never use it for icons, statistics or cards.
- **Dot and line** joins a real sequence or a set of choices: the value dial and the activity timeline.

## Colour

`honey` and `ink` are the identity. Use `honey` as a full-width field, not as small accents, and never as text on `paper` (it fails contrast). `comb` is the quiet section colour. `signal` appears in one large block per page and in focus rings. Keep `paper` between coloured sections.

## Type

Outfit sets headings, buttons, names and dates. It stays close to the Century Gothic of the current site and logo material. Atkinson Hyperlegible Next, drawn by the Braille Institute for low-vision readers, sets everything people read at length. That suits a lab that studies designing for diverse users. Headings use weight 500; do not bold them, and do not colour a single word.

## Layout

- Left-aligned, 1360px maximum, with 64px side margins.
- Two columns at 1.35 to 1 for most sections. Rows and rules in place of cards.
- No shadows and no gradients.
- Below 980px everything stacks to one column. Touch targets are at least 44px.

## Words

Sentence case, British spelling, plain verbs. Say what a button does: “Read our research agenda”, “Open the contact form”. Scripted example replies must be labelled as scripted.

## Logos

Use the files in Logos unchanged. The HIVE mark needs a `paper` background, because its yellow disappears on `honey`. The University of Cambridge and CHIA logos belong to those bodies; follow their own rules.

## Components

Button, ValueDial, Publication, Person and Timeline are plain HTML and CSS classes in `components/bundle.css`. Wrap them in an element with the class `site`. No JavaScript is needed.
