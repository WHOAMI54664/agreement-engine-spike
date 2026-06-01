import { z } from "zod";

export const EntityTypeSchema = z.enum([
    "user",
    "project",
    "organization",
    "system",
]);

export const AgreementStatusSchema = z.enum([
    "draft",
    "active",
    "fulfilled",
    "breached",
    "cancelled",
]);

export const ObligationStatusSchema = z.enum([
    "pending",
    "completed",
    "failed",
    "expired",
]);

export const EvidenceTypeSchema = z.enum([
    "receipt",
    "transaction_record",
    "document",
    "photo",
    "video",
    "signature",
    "audit_log",
    "manual_confirmation",
]);

export const ConsequenceActionSchema = z.enum([
    "open_audit_case",
    "notify_participants",
    "freeze_future_withdrawals",
    "reduce_trust_score",
    "require_manual_review",
    "mark_agreement_breached",
    "publish_transparency_notice",
]);

export const ParticipantSchema = z.object({
    role: z.string().min(1),
    entityType: EntityTypeSchema,
    entityId: z.string().min(1),
});

export const ObligationSchema = z.object({
    id: z.string().min(1),
    actorRole: z.string().min(1),
    must: z.string().min(1),
    description: z.string().optional(),
    deadlineDays: z.number().int().positive().optional(),
    status: ObligationStatusSchema.default("pending"),
});

export const EvidenceRequirementSchema = z.object({
    obligationId: z.string().min(1),
    requiredTypes: z.array(EvidenceTypeSchema).min(1),
});

export const BreachConditionSchema = z.object({
    obligationId: z.string().min(1),
    whenStatus: ObligationStatusSchema,
});

export const BreachRuleSchema = z.object({
    id: z.string().min(1),
    description: z.string().optional(),
    conditions: z.array(BreachConditionSchema).min(1),
});

export const ConsequenceSchema = z.object({
    breachRuleId: z.string().min(1),
    actions: z.array(ConsequenceActionSchema).min(1),
});

export const AgreementSchema = z.object({
    agreementType: z.string().min(1),
    version: z.number().int().positive(),
    status: AgreementStatusSchema.default("draft"),

    participants: z.array(ParticipantSchema).min(2),

    obligations: z.array(ObligationSchema).min(1),

    evidenceRequirements: z.array(EvidenceRequirementSchema).default([]),

    breachRules: z.array(BreachRuleSchema).default([]),

    consequences: z.array(ConsequenceSchema).default([]),

    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
});

export type EntityType = z.infer<typeof EntityTypeSchema>;
export type AgreementStatus = z.infer<typeof AgreementStatusSchema>;
export type ObligationStatus = z.infer<typeof ObligationStatusSchema>;
export type EvidenceType = z.infer<typeof EvidenceTypeSchema>;
export type ConsequenceAction = z.infer<typeof ConsequenceActionSchema>;

export type Participant = z.infer<typeof ParticipantSchema>;
export type Obligation = z.infer<typeof ObligationSchema>;
export type EvidenceRequirement = z.infer<typeof EvidenceRequirementSchema>;
export type BreachCondition = z.infer<typeof BreachConditionSchema>;
export type BreachRule = z.infer<typeof BreachRuleSchema>;
export type Consequence = z.infer<typeof ConsequenceSchema>;
export type Agreement = z.infer<typeof AgreementSchema>;