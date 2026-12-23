"use client";

import { motion } from "motion/react";
import { useCopy } from "@/i18n/LocaleProvider";
import { MODEL_REPO_URL } from "@/lib/ladder";
import { NetworkStudy } from "../network/NetworkStudy";
import { Section } from "../ui/Section";
import { TextLink } from "../ui/TextLink";

/** Training hours for this network and for DanZero, in the same order as the copy's runs. */
const TRAINING_HOURS = [8, 720];

function TrainingTime() {
  const { neural } = useCopy();
  return (
    <figure className="mt-10">
      <figcaption className="text-small text-text-muted">{neural.trainingTitle}</figcaption>
      <dl className="mt-4 flex flex-col gap-4">
        {neural.runs.map((run, index) => (
          <div key={run.name}>
            <dt className="flex justify-between gap-4 text-small">
              <span className="text-text">{run.name}</span>
              <span className="text-text-faint">{run.detail}</span>
            </dt>
            <dd className="mt-2 h-2 rounded-full bg-surface-raised">
              <motion.div
                className="h-full rounded-full bg-heat-4"
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max(1.2, (TRAINING_HOURS[index] / 720) * 100)}%` }}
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

export function NeuralNet() {
  const { neural } = useCopy();
  return (
    <Section
      id="neural"
      title={neural.title}
      intro={neural.intro}
    >
      <NetworkStudy />
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
          {neural.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-small text-text-muted">{fact.label}</dt>
              <dd className="font-display text-heading font-semibold tabular-nums text-text">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div>
          <p className="text-body text-text-muted">{neural.body}</p>
          <TrainingTime />
          <TextLink href={MODEL_REPO_URL} className="mt-6 inline-block">
            {neural.link}
          </TextLink>
        </div>
      </div>
    </Section>
  );
}
