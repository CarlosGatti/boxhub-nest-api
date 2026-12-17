import { registerEnumType } from '@nestjs/graphql';

export enum CspCoverageRuleScalarFieldEnum {
    id = "id",
    unitId = "unitId",
    postId = "postId",
    shiftTemplateId = "shiftTemplateId",
    weekday = "weekday",
    requiredCount = "requiredCount",
    effectiveFrom = "effectiveFrom",
    effectiveTo = "effectiveTo",
    needsReview = "needsReview",
    version = "version"
}


registerEnumType(CspCoverageRuleScalarFieldEnum, { name: 'CspCoverageRuleScalarFieldEnum', description: undefined })
