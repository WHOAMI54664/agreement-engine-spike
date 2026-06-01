import type {
    Agreement,
    ConsequenceAction,
} from "../schemas/agreement.schema";

export type AgreementEvaluationMessage = {
    level: "info" | "warning" | "error";
    message: string;
};

export type AgreementEvaluationResult = {
    agreementType: string;
    status: Agreement["status"];
    breachedRules: string[];
    triggeredActions: ConsequenceAction[];
    messages: AgreementEvaluationMessage[];
};