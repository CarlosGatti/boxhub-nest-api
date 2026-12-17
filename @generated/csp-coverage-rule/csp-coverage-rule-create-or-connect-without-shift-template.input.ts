import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleCreateWithoutShiftTemplateInput } from './csp-coverage-rule-create-without-shift-template.input';

@InputType()
export class CspCoverageRuleCreateOrConnectWithoutShiftTemplateInput {

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:false})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    where!: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;

    @Field(() => CspCoverageRuleCreateWithoutShiftTemplateInput, {nullable:false})
    @Type(() => CspCoverageRuleCreateWithoutShiftTemplateInput)
    create!: CspCoverageRuleCreateWithoutShiftTemplateInput;
}
