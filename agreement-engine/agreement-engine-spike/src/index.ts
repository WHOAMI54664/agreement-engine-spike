import { AgreementSchema } from "./schemas/agreement.schema";
import { evaluateAgreement } from "./engine/evaluateAgreement";
import { contributionFundingAgreement } from "./examples/contribution-funding.example";

function main() {
    const parsedAgreement = AgreementSchema.safeParse(
        contributionFundingAgreement
    );

    if (!parsedAgreement.success) {
        console.error("Соглашение не прошло валидацию:");
        console.error(parsedAgreement.error.format());
        process.exit(1);
    }

    const result = evaluateAgreement(parsedAgreement.data);

    console.log("Результат оценки соглашения:");
    console.log(JSON.stringify(result, null, 2));
}

main();