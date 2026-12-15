import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import type {
  OnboardingBusinessInput,
  OnboardingSnapshot,
} from "../../api/onboarding-api";
import { ONBOARDING_LIMITS } from "../../model/constants";
import { Field, NoticeBox } from "../form-parts";
import { Button, Textarea } from "../kit";
import { KnowledgeChecklist, type KnowledgeItem } from "../knowledge-checklist";
import { SplitLayout } from "../split-layout";

type Values = {
  about_company: string;
  goods_and_services: string;
  questions_and_answers: string;
  benefits: string;
};

const LIMITS: Record<keyof Values, number> = {
  about_company: ONBOARDING_LIMITS.aboutCompany,
  goods_and_services: ONBOARDING_LIMITS.goodsAndServices,
  questions_and_answers: ONBOARDING_LIMITS.questionsAndAnswers,
  benefits: ONBOARDING_LIMITS.benefits,
};

export function BusinessStep({
  snapshot,
  isSubmitting,
  error,
  onBack,
  onSubmit,
}: {
  snapshot: OnboardingSnapshot;
  isSubmitting: boolean;
  error?: string | null;
  onBack: () => void;
  onSubmit: (body: OnboardingBusinessInput) => void;
}) {
  const { t } = useTranslation("onboarding");
  const saved = snapshot.business_metadata.stage_2;
  const profile = snapshot.site_profile;
  const [values, setValues] = useState<Values>({
    about_company: saved?.about_company ?? profile.about_company,
    goods_and_services: saved?.goods_and_services ?? profile.goods_and_services,
    questions_and_answers: saved?.questions_and_answers ?? "",
    benefits: saved?.benefits ?? profile.benefits,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>(
    {},
  );

  const filled = (value: string) => (value.trim() ? "done" : "empty");
  const knowledge: KnowledgeItem[] = [
    {
      key: "about",
      label: t("knowledge.items.about"),
      state: filled(values.about_company),
      weight: 30,
    },
    {
      key: "goods",
      label: t("knowledge.items.goods"),
      state: filled(values.goods_and_services),
      weight: 25,
    },
    {
      key: "faq",
      label: t("knowledge.items.faq"),
      state: filled(values.questions_and_answers),
      weight: 25,
    },
    {
      key: "benefits",
      label: t("knowledge.items.benefits"),
      state: filled(values.benefits),
      weight: 20,
    },
  ];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<Record<keyof Values, string>> = {};
    for (const key of Object.keys(LIMITS) as (keyof Values)[]) {
      const value = values[key].trim();
      if ((key === "about_company" || key === "goods_and_services") && !value) {
        next[key] = t("validation.required");
      } else if (value.length > LIMITS[key]) {
        next[key] = t("validation.tooLong");
      }
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    onSubmit({
      about_company: values.about_company.trim(),
      goods_and_services: values.goods_and_services.trim(),
      benefits: values.benefits.trim(),
      questions_and_answers: values.questions_and_answers.trim() || null,
      number_of_employees: saved?.number_of_employees || "not_specified",
    });
  }

  const field = (
    key: keyof Values,
    id: string,
    label: string,
    placeholder: string,
  ) => (
    <Field error={errors[key]} htmlFor={id} label={label}>
      <Textarea
        id={id}
        onChange={(event) =>
          setValues((current) => ({ ...current, [key]: event.target.value }))
        }
        placeholder={placeholder}
        value={values[key]}
      />
    </Field>
  );

  return (
    <SplitLayout
      aside={<KnowledgeChecklist items={knowledge} />}
      description={t("business.description")}
      footer={
        <div className="flex gap-3">
          <Button
            disabled={isSubmitting}
            onClick={onBack}
            tone="muted"
            type="button"
          >
            {t("back")}
          </Button>
          <Button className="flex-1" loading={isSubmitting} type="submit">
            {t("next")}
          </Button>
        </div>
      }
      onSubmit={submit}
      step="business"
      title={t("business.title")}
    >
      <fieldset className="min-w-0 space-y-5" disabled={isSubmitting}>
        {snapshot.warnings.length > 0 && (
          <NoticeBox>
            <p>{t("business.siteWarning")}</p>
            {snapshot.warnings.map((warning) => (
              <p className="text-xs opacity-80" key={warning}>
                {warning}
              </p>
            ))}
          </NoticeBox>
        )}
        {field(
          "about_company",
          "onboarding-about",
          t("business.aboutCompanyLabel"),
          t("business.aboutCompanyPlaceholder"),
        )}
        {field(
          "goods_and_services",
          "onboarding-goods",
          t("business.goodsLabel"),
          t("business.goodsPlaceholder"),
        )}
        {field(
          "questions_and_answers",
          "onboarding-faq",
          t("business.faqLabel"),
          t("business.faqPlaceholder"),
        )}
        {field(
          "benefits",
          "onboarding-benefits",
          t("business.benefitsLabel"),
          t("business.benefitsPlaceholder"),
        )}
        {error && <NoticeBox tone="error">{error}</NoticeBox>}
      </fieldset>
    </SplitLayout>
  );
}
