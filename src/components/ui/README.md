# components/ui

Primitive, content-agnostic building blocks: Button, Card, Badge, Tabs,
Accordion, Dialog, Tooltip, Input. These know nothing about ARIA — no
agent names, no copy. They only know the design tokens.

Radix primitives (@radix-ui/react-*) are wrapped here, not used directly
in features/sections, so accessibility behavior (focus trap, aria-*,
keyboard nav) is solved once and styled once.

Rule: a ui/ component should be usable in a completely different project
with zero changes.
