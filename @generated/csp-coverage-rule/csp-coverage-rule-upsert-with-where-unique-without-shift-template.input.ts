import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleUpdateWithoutShiftTemplateInput } from './csp-coverage-rule-update-without-shift-template.input';
import { CspCoverageRuleCreateWithoutShiftTemplateInput } from './csp-coverage-rule-create-without-shift-template.input';

@InputType()
export class CspCoverageRuleUpsertWithWhereUniqueWithoutShiftTemplateInput {

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:false})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    where!: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;

    @Field(() => CspCoverageRuleUpdateWithoutShiftTemplateInput, {nullable:false})
    @Type(() => CspCoverageRuleUpdateWithoutShiftTemplateInput)
    update!: CspCoverageRuleUpdateWithoutShiftTemplateInput;

    @Field(() => CspCoverageRuleCreateWithoutShiftTemplateInput, {nullable:false})
    @Type(() => CspCoverageRuleCreateWithoutShiftTemplateInput)
    create!: CspCoverageRuleCreateWithoutShiftTemplateInput;
}
