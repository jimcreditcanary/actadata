/**
 * How a programme runs: the five stages, written once.
 *
 * The first four are what the flow diagram on /how-it-works draws (its SVG has
 * exactly four stages, so it renders `drawnStages`). The fifth, "Hand over", is
 * the part the diagram cannot show - it is about people rather than data - and
 * it says nothing the site does not already promise elsewhere: the tools, code
 * and reasoning are handed over (pricing), and the aim is that you stop needing
 * us (How we work).
 */
export type Stage = {
  n: string;
  label: string;
  d: string;
  /** Optional key fact, shown as a chip under the caption on /how-it-works. */
  key?: "pii" | "amber";
  keyText?: string;
};

export const stages: Stage[] = [
  {
    n: "01",
    label: "Clean",
    d: "Every system in, deduplicated and reconciled.",
    key: "pii",
    keyText: "Personal data obscured at ingest",
  },
  {
    n: "02",
    label: "Model",
    d: "Recorded once in BigQuery and never rewritten - every activity with its cost, revenue, conversion and time.",
  },
  {
    n: "03",
    label: "Alert",
    d: "A conscious, real-time view of the business, focused on the next best action.",
    key: "amber",
    keyText: "The one thing that needs you now",
  },
  {
    n: "04",
    label: "Act",
    d: "Agents work the exception off the back of it, rather than just noticing it.",
  },
  {
    n: "05",
    label: "Hand over",
    d: "Your team trained to query, change and own it - the tools, the code and the reasoning. You keep all of it.",
  },
];

/** The four stages the flow diagram draws. */
export const drawnStages = stages.slice(0, 4);
