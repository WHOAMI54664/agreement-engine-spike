import type {
    Agreement,
    ConsequenceAction,
} from "../schemas/agreement.schema";

import type { AgreementEvaluationResult } from "./types";

export function evaluateAgreement(
    agreement: Agreement
): AgreementEvaluationResult {
    const breachedRules: string[] = [];
    const triggeredActions: ConsequenceAction[] = [];
    const messages: AgreementEvaluationResult["messages"] = [];

    for (const rule of agreement.breachRules) {
        const isBreached = rule.conditions.every((condition) => {
            const obligation = agreement.obligations.find(
                (item) => item.id === condition.obligationId
            );

            if (!obligation) {
                messages.push({
                    level: "warning",
                    message: `Обязательство "${condition.obligationId}" не найдено для правила нарушения "${rule.id}".`,
                });

                return false;
            }

            return obligation.status === condition.whenStatus;
        });

        if (isBreached) {
            breachedRules.push(rule.id);

            const consequence = agreement.consequences.find(
                (item) => item.breachRuleId === rule.id
            );

            if (!consequence) {
                messages.push({
                    level: "warning",
                    message: `Для правила нарушения "${rule.id}" не настроены последствия.`,
                });

                continue;
            }

            triggeredActions.push(...consequence.actions);
        }
    }

    const nextStatus = breachedRules.length > 0 ? "breached" : agreement.status;

    if (breachedRules.length > 0) {
        messages.push({
            level: "info",
            message: "В соглашении обнаружены нарушенные правила.",
        });
    } else {
        messages.push({
            level: "info",
            message: "В соглашении нет нарушенных правил.",
        });
    }

    return {
        agreementType: agreement.agreementType,
        status: nextStatus,
        breachedRules,
        triggeredActions: Array.from(new Set(triggeredActions)),
        messages,
    };
}