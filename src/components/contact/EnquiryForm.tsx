"use client";

import { useRef, useState, type FormEvent } from "react";
import type { InquiryFieldErrors, InquiryInput, Month, TrekSummary } from "@/types";
import { submitInquiry } from "@/services/inquiryService";
import { MAX_MESSAGE_LENGTH, MAX_TRAVELLERS, validateInquiry } from "@/utils/validateInquiry";
import { monthNames } from "@/utils/format";
import { Button } from "@/components/ui/Button";
import { FormField, Select, TextArea, TextInput } from "@/components/ui/form";
import { ArrowRightIcon } from "@/components/ui/icons";
import { EnquiryConfirmation } from "./EnquiryConfirmation";

export type TrekOption = Pick<TrekSummary, "slug" | "name">;

export type EnquiryPrefill = Partial<
  Pick<InquiryInput, "preferredTrek" | "preferredMonth" | "travellers">
>;

type EnquiryFormProps = {
  treks: TrekOption[];
  months: Month[];
  initial?: EnquiryPrefill;
};

const fieldOrder: (keyof InquiryInput)[] = [
  "fullName",
  "email",
  "country",
  "whatsapp",
  "preferredTrek",
  "preferredMonth",
  "preferredStartDate",
  "travellers",
  "message",
];

function emptyInput(initial: EnquiryPrefill = {}): InquiryInput {
  return {
    fullName: "",
    email: "",
    country: "",
    whatsapp: "",
    preferredTrek: initial.preferredTrek ?? "",
    preferredMonth: initial.preferredMonth ?? "flexible",
    preferredStartDate: "",
    travellers: initial.travellers ?? 2,
    message: "",
  };
}

/**
 * Booking enquiry form (frontend only). Validates in the browser, then shows
 * the enquiry ready to send to Karma by WhatsApp or email. Nothing is stored.
 */
export function EnquiryForm({ treks, months, initial }: EnquiryFormProps) {
  const [values, setValues] = useState<InquiryInput>(() => emptyInput(initial));
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<InquiryInput | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof InquiryInput>(key: K, value: InquiryInput[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    // After the first submit, re-check as the traveller fixes each field.
    if (attempted) setErrors(validateInquiry(next));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setSubmitting(true);
    const result = await submitInquiry(values);
    setSubmitting(false);

    if (result.ok) {
      setErrors({});
      setSubmitted(values);
      return;
    }
    setErrors(result.fieldErrors ?? {});
    // Move focus to the error summary so keyboard and screen reader users hear it.
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  if (submitted) {
    return (
      <EnquiryConfirmation
        enquiry={submitted}
        treks={treks}
        onEdit={() => {
          setSubmitted(null);
          requestAnimationFrame(() =>
            formRef.current?.querySelector<HTMLInputElement>("input")?.focus(),
          );
        }}
      />
    );
  }

  const errorEntries = fieldOrder.filter((key) => errors[key]);
  const messageLength = values.message?.length ?? 0;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate aria-describedby="enquiry-note">
      {errorEntries.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-2xl border border-red-700/30 bg-red-50 p-5 outline-none focus-visible:ring-3 focus-visible:ring-red-700/20"
        >
          <p className="font-semibold text-red-900">
            Please check {errorEntries.length === 1 ? "1 field" : `${errorEntries.length} fields`}
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {errorEntries.map((key) => (
              <li key={key}>
                <a href={`#enquiry-${key}`} className="text-red-800 underline underline-offset-2">
                  {errors[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <fieldset>
        <legend className="font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">
          About you
        </legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <FormField
            id="enquiry-fullName"
            label="Full name"
            error={errors.fullName}
            className="sm:col-span-2"
          >
            {(aria) => (
              <TextInput
                {...aria}
                name="fullName"
                autoComplete="name"
                value={values.fullName}
                invalid={!!errors.fullName}
                onChange={(e) => update("fullName", e.target.value)}
              />
            )}
          </FormField>
          <FormField id="enquiry-email" label="Email" error={errors.email}>
            {(aria) => (
              <TextInput
                {...aria}
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                spellCheck={false}
                value={values.email}
                invalid={!!errors.email}
                onChange={(e) => update("email", e.target.value)}
              />
            )}
          </FormField>
          <FormField id="enquiry-country" label="Country" error={errors.country}>
            {(aria) => (
              <TextInput
                {...aria}
                name="country"
                autoComplete="country-name"
                value={values.country}
                invalid={!!errors.country}
                onChange={(e) => update("country", e.target.value)}
              />
            )}
          </FormField>
          <FormField
            id="enquiry-whatsapp"
            label="WhatsApp number"
            optional
            hint="With country code, so Karma can message you on the trail."
            error={errors.whatsapp}
            className="sm:col-span-2"
          >
            {(aria) => (
              <TextInput
                {...aria}
                type="tel"
                name="whatsapp"
                autoComplete="tel"
                placeholder="+44 7700 900123"
                value={values.whatsapp}
                invalid={!!errors.whatsapp}
                onChange={(e) => update("whatsapp", e.target.value)}
              />
            )}
          </FormField>
        </div>
      </fieldset>

      <fieldset className="mt-10 border-t border-sand-200 pt-10">
        <legend className="font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">
          Your trek
        </legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <FormField
            id="enquiry-preferredTrek"
            label="Preferred trek"
            error={errors.preferredTrek}
            className="sm:col-span-2"
          >
            {(aria) => (
              <Select
                {...aria}
                name="preferredTrek"
                value={values.preferredTrek}
                invalid={!!errors.preferredTrek}
                onChange={(e) => update("preferredTrek", e.target.value)}
              >
                <option value="" disabled>
                  Choose a trek
                </option>
                {treks.map((trek) => (
                  <option key={trek.slug} value={trek.slug}>
                    {trek.name}
                  </option>
                ))}
                <option value="not-sure">Not sure yet, I&apos;d like advice</option>
              </Select>
            )}
          </FormField>
          <FormField
            id="enquiry-preferredMonth"
            label="Preferred month"
            hint={`Karma guides in ${listMonths(months)}.`}
            error={errors.preferredMonth}
          >
            {(aria) => (
              <Select
                {...aria}
                name="preferredMonth"
                value={values.preferredMonth}
                onChange={(e) =>
                  update("preferredMonth", e.target.value as InquiryInput["preferredMonth"])
                }
              >
                <option value="flexible">I&apos;m flexible</option>
                {months.map((month) => (
                  <option key={month} value={month}>
                    {monthNames[month]}
                  </option>
                ))}
              </Select>
            )}
          </FormField>
          <FormField
            id="enquiry-preferredStartDate"
            label="Starting date"
            optional
            hint="If you already have one."
            error={errors.preferredStartDate}
          >
            {(aria) => (
              <TextInput
                {...aria}
                type="date"
                name="preferredStartDate"
                value={values.preferredStartDate}
                invalid={!!errors.preferredStartDate}
                onChange={(e) => update("preferredStartDate", e.target.value)}
              />
            )}
          </FormField>
          <FormField id="enquiry-travellers" label="Number of travellers" error={errors.travellers}>
            {(aria) => (
              <TextInput
                {...aria}
                type="number"
                name="travellers"
                inputMode="numeric"
                min={1}
                max={MAX_TRAVELLERS}
                step={1}
                value={Number.isNaN(values.travellers) ? "" : values.travellers}
                invalid={!!errors.travellers}
                onChange={(e) => update("travellers", e.target.valueAsNumber)}
              />
            )}
          </FormField>
          <FormField
            id="enquiry-message"
            label="Additional requirements"
            optional
            hint="Fitness, dietary needs, pace, places you'd love to see, or anything else."
            error={errors.message}
            className="sm:col-span-2"
          >
            {(aria) => (
              <>
                <TextArea
                  {...aria}
                  name="message"
                  rows={5}
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={values.message}
                  invalid={!!errors.message}
                  onChange={(e) => update("message", e.target.value)}
                />
                {messageLength > MAX_MESSAGE_LENGTH * 0.8 && (
                  <p className="mt-1.5 text-right text-xs text-ink-600" aria-live="polite">
                    {messageLength} / {MAX_MESSAGE_LENGTH}
                  </p>
                )}
              </>
            )}
          </FormField>
        </div>
      </fieldset>

      <div className="mt-10 flex flex-col gap-4 border-t border-sand-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p id="enquiry-note" className="max-w-sm text-sm text-ink-600">
          You&apos;ll review your enquiry, then send it to Karma by WhatsApp or email.
        </p>
        <Button type="submit" size="lg" disabled={submitting} className="shrink-0">
          Review enquiry
          <ArrowRightIcon className="size-4" />
        </Button>
      </div>
    </form>
  );
}

/** ["Feb","Mar","Jun","Jul","Aug","Sep","Oct","Nov"] → "February, March and June–November" */
function listMonths(months: Month[]): string {
  const order = Object.keys(monthNames) as Month[];
  const runs: Month[][] = [];
  for (const month of [...months].sort((a, b) => order.indexOf(a) - order.indexOf(b))) {
    const run = runs.at(-1);
    if (run && order.indexOf(month) === order.indexOf(run.at(-1)!) + 1) run.push(month);
    else runs.push([month]);
  }
  const parts = runs.map((run) =>
    run.length > 2
      ? `${monthNames[run[0]]}–${monthNames[run.at(-1)!]}`
      : run.map((m) => monthNames[m]).join(", "),
  );
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0];
}
