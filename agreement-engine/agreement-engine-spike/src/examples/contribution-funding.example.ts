import type { Agreement } from "../schemas/agreement.schema";

export const contributionFundingAgreement: Agreement = {
    agreementType: "contribution_funding",
    version: 1,
    status: "active",

    participants: [
        {
            role: "contributor",
            entityType: "user",
            entityId: "user_001",
        },
        {
            role: "receiver",
            entityType: "project",
            entityId: "project_001",
        },
    ],

    obligations: [
        {
            id: "publish_expense_report",
            actorRole: "receiver",
            must: "publish_expense_report",
            description:
                "Получатель обязан опубликовать прозрачный отчёт о расходовании полученного взноса.",
            deadlineDays: 30,
            status: "expired",
        },
        {
            id: "attach_payment_evidence",
            actorRole: "receiver",
            must: "attach_payment_evidence",
            description:
                "Получатель обязан приложить чеки, записи транзакций или другие допустимые доказательства.",
            deadlineDays: 30,
            status: "failed",
        },
    ],

    evidenceRequirements: [
        {
            obligationId: "publish_expense_report",
            requiredTypes: ["receipt", "transaction_record"],
        },
        {
            obligationId: "attach_payment_evidence",
            requiredTypes: ["receipt", "transaction_record", "document"],
        },
    ],

    breachRules: [
        {
            id: "missing_expense_report",
            description:
                "Срабатывает, если отчёт о расходах не был опубликован до дедлайна.",
            conditions: [
                {
                    obligationId: "publish_expense_report",
                    whenStatus: "expired",
                },
            ],
        },
        {
            id: "missing_payment_evidence",
            description:
                "Срабатывает, если получатель не приложил допустимые доказательства расходов.",
            conditions: [
                {
                    obligationId: "attach_payment_evidence",
                    whenStatus: "failed",
                },
            ],
        },
    ],

    consequences: [
        {
            breachRuleId: "missing_expense_report",
            actions: [
                "open_audit_case",
                "notify_participants",
                "freeze_future_withdrawals",
                "publish_transparency_notice",
            ],
        },
        {
            breachRuleId: "missing_payment_evidence",
            actions: [
                "require_manual_review",
                "open_audit_case",
                "mark_agreement_breached",
            ],
        },
    ],

    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
};