import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateWithoutShiftTemplateInput } from './csp-coverage-rule-create-without-shift-template.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleCreateOrConnectWithoutShiftTemplateInput } from './csp-coverage-rule-create-or-connect-without-shift-template.input';
import { CspCoverageRuleUpsertWithWhereUniqueWithoutShiftTemplateInput } from './csp-coverage-rule-upsert-with-where-unique-without-shift-template.input';
import { CspCoverageRuleCreateManyShiftTemplateInputEnvelope } from './csp-coverage-rule-create-many-shift-template-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { CspCoverageRuleUpdateWithWhereUniqueWithoutShiftTemplateInput } from './csp-coverage-rule-update-with-where-unique-without-shift-template.input';
import { CspCoverageRuleUpdateManyWithWhereWithoutShiftTemplateInput } from './csp-coverage-rule-update-many-with-where-without-shift-template.input';
import { CspCoverageRuleScalarWhereInput } from './csp-coverage-rule-scalar-where.input';

@InputType()
export class CspCoverageRuleUncheckedUpdateManyWithoutShiftTemplateNestedInput {

    @Field(() => [CspCoverageRuleCreateWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateWithoutShiftTemplateInput)
    create?: Array<CspCoverageRuleCreateWithoutShiftTemplateInput>;

    @Field(() => [CspCoverageRuleCreateOrConnectWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateOrConnectWithoutShiftTemplateInput)
    connectOrCreate?: Array<CspCoverageRuleCreateOrConnectWithoutShiftTemplateInput>;

    @Field(() => [CspCoverageRuleUpsertWithWhereUniqueWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspCoverageRuleUpsertWithWhereUniqueWithoutShiftTemplateInput)
    upsert?: Array<CspCoverageRuleUpsertWithWhereUniqueWithoutShiftTemplateInput>;

    @Field(() => CspCoverageRuleCreateManyShiftTemplateInputEnvelope, {nullable:true})
    @Type(() => CspCoverageRuleCreateManyShiftTemplateInputEnvelope)
    createMany?: CspCoverageRuleCreateManyShiftTemplateInputEnvelope;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;

    @Field(() => [CspCoverageRuleUpdateWithWhereUniqueWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspCoverageRuleUpdateWithWhereUniqueWithoutShiftTemplateInput)
    update?: Array<CspCoverageRuleUpdateWithWhereUniqueWithoutShiftTemplateInput>;

    @Field(() => [CspCoverageRuleUpdateManyWithWhereWithoutShiftTemplateInput], {nullable:true})
    @Type(() => CspCoverageRuleUpdateManyWithWhereWithoutShiftTemplateInput)
    updateMany?: Array<CspCoverageRuleUpdateManyWithWhereWithoutShiftTemplateInput>;

    @Field(() => [CspCoverageRuleScalarWhereInput], {nullable:true})
    @Type(() => CspCoverageRuleScalarWhereInput)
    deleteMany?: Array<CspCoverageRuleScalarWhereInput>;
}
