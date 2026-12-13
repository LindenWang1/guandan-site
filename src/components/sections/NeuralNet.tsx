"use client";

import { motion, useReducedMotion } from "motion/react";
import { MODEL_REPO_URL } from "@/lib/ladder";
import { Section } from "../ui/Section";

const LAYERS = [
  { size: 517, shown: 9, label: "What it sees" },
  { size: 256, shown: 7, label: "256" },
  { size: 128, shown: 6, label: "128" },
  { size: 64, shown: 5, label: "64" },
  { size: 1, shown: 1, label: "Move score" },
];

const WIDTH = 640;
const HEIGHT = 300;
const PAD_Y = 30;

const layerX = (layer: number) => 40 + (layer * (WIDTH - 80)) / (LAYERS.length - 1);
const nodeY = (node: number, count: number) =>
  count === 1 ? HEIGHT / 2 : PAD_Y + (node * (HEIGHT - PAD_Y * 2)) / (count - 1);

type Edge = { id: string; x1: number; y1: number; x2: number; y2: number; layer: number };

function buildEdges(): Edge[] {
  return LAYERS.slice(0, -1).flatMap((layer, layerIndex) => {
    const next = LAYERS[layerIndex + 1];
    return Array.from({ length: layer.shown }, (_, from) =>
      Array.from({ length: next.shown }, (_, to) => ({
        id: `${layerIndex}-${from}-${to}`,
        x1: layerX(layerIndex),
        y1: nodeY(from, layer.shown),
        x2: layerX(layerIndex + 1),
        y2: nodeY(to, next.shown),
        layer: layerIndex,
      })),
    ).flat();
  });
}

const EDGES = buildEdges();
const PULSES = EDGES.filter((_, index) => index % 7 === 0);

function NetworkDiagram() {
  const reduceMotion = useReducedMotion();
  return (
    <figure className="panel overflow-hidden p-4 sm:p-8">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT + 40}`} className="w-full" role="img" aria-labelledby="network-title">
        <title id="network-title">
          A network with layers of 517, 256, 128 and 64 units that ends in a single score for each legal move
        </title>
        <g stroke="var(--color-wire)" strokeWidth="1" opacity="0.55">
          {EDGES.map((edge) => (
            <line key={edge.id} x1={edge.x1} y1={edge.y1} x2={edge.x2} y2={edge.y2} />
          ))}
        </g>
        {!reduceMotion && (
          <g stroke="var(--color-heat-5)" strokeWidth="1.5" strokeLinecap="round" fill="none">
            {PULSES.map((edge, index) => (
              <motion.line
                key={edge.id}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                pathLength={1}
                strokeDasharray="0.12 1"
                initial={{ strokeDashoffset: 0.12, opacity: 0 }}
                animate={{ strokeDashoffset: -1, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.1, ease: "linear", repeat: Infinity, repeatDelay: 1.6, delay: edge.layer * 0.55 + (index % 5) * 0.08 }}
              />
            ))}
          </g>
        )}
        {LAYERS.map((layer, layerIndex) => (
          <g key={layer.label}>
            {Array.from({ length: layer.shown }, (_, node) => {
              const isOutput = layerIndex === LAYERS.length - 1;
              return (
                <circle
                  key={node}
                  cx={layerX(layerIndex)}
                  cy={nodeY(node, layer.shown)}
                  r={isOutput ? 9 : 5}
                  fill={isOutput ? "var(--color-accent)" : "var(--color-surface-raised)"}
                  stroke={isOutput ? "none" : "var(--color-heat-4)"}
                  strokeWidth="1.5"
                />
              );
            })}
            <text
              x={layerX(layerIndex)}
              y={HEIGHT + 28}
              textAnchor="middle"
              fontSize="10"
              fill="var(--color-text-faint)"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {layerIndex === 0 ? "517 inputs" : layer.label}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}

const TRAINING_TIMES = [
  { name: "This network", hours: 8, detail: "about 8 hours on a few CPU cores" },
  { name: "DanZero (Lu et al., 2022)", hours: 720, detail: "30 days on 160 CPUs and a GPU" },
];

function TrainingTime() {
  return (
    <figure className="mt-10">
      <figcaption className="text-small text-text-muted">Training time</figcaption>
      <dl className="mt-4 flex flex-col gap-4">
        {TRAINING_TIMES.map((run) => (
          <div key={run.name}>
            <dt className="flex justify-between gap-4 text-small">
              <span className="text-text">{run.name}</span>
              <span className="text-text-faint">{run.detail}</span>
            </dt>
            <dd className="mt-2 h-2 rounded-full bg-surface-raised">
              <motion.div
                className="h-full rounded-full bg-heat-4"
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max(1.2, (run.hours / 720) * 100)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.2, 0, 0, 1] }}
              />
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

const FACTS = [
  { value: "1.2 million", label: "hands of self-play" },
  { value: "174,000", label: "weights, small enough to run in your browser" },
  { value: "56.9%", label: "of hands won against Hard" },
  { value: "3,560", label: "decisions cross-checked against the training code" },
];

export function NeuralNet() {
  return (
    <Section
      id="neural"
      title="A network that taught itself Guandan"
      intro="Neural started out knowing only the rules. It scores every legal move, passing included, and learned which scores to trust by playing itself over and over. It sees exactly what you see: its own hand, the card counts and what's already been played."
    >
      <NetworkDiagram />
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-small text-text-muted">{fact.label}</dt>
              <dd className="font-display text-heading font-semibold tabular-nums text-text">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div>
          <p className="text-body text-text-muted">
            It uses Deep Monte Carlo, the same method as the DanZero research project, on a tiny fraction of the
            compute. It still loses to Expert by about a level per hand, and the next step is training it longer.
          </p>
          <TrainingTime />
          <a
            href={MODEL_REPO_URL}
            className="mt-6 inline-block text-small text-text underline decoration-line underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-text"
          >
            Read the training write-up on GitHub
          </a>
        </div>
      </div>
    </Section>
  );
}
