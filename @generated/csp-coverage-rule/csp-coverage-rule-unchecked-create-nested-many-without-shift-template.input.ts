import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateWithoutShiftTemplateInput } from './csp-coverage-rule-create-without-shift-template.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleCreateOrConnectWithoutShiftTemplateInput } from './csp-coverage-rule-create-or-connect-without-shift-template.input';
import { CspCoverageRuleCreateManyShiftTemplateInputEnvelope } from './csp-coverage-rule-create-many-shift-template-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';

@InputType()
export class CspCoverageRuleUncheckedCreateNestedManyWithoutShiftTemplateInput {

    @Field(() => [CspCoverageRuleCreateWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateWithoutShiftTemplateInput)
    create?: Array<CspCoverageRuleCreateWithoutShiftTemplateInput>;

    @Field(() => [CspCoverageRuleCreateOrConnectWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateOrConnectWithoutShiftTemplateInput)
    connectOrCreate?: Array<CspCoverageRuleCreateOrConnectWithoutShiftTemplateInput>;

    @Field(() => CspCoverageRuleCreateManyShiftTemplateInputEnvelope, {nullable:true})
    @Type(() => CspCoverageRuleCreateManyShiftTemplateInputEnvelope)
    createMany?: CspCoverageRuleCreateManyShiftTemplateInputEnvelope;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;
}
