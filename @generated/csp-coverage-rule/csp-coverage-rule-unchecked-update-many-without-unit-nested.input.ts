import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateWithoutUnitInput } from './csp-coverage-rule-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleCreateOrConnectWithoutUnitInput } from './csp-coverage-rule-create-or-connect-without-unit.input';
import { CspCoverageRuleUpsertWithWhereUniqueWithoutUnitInput } from './csp-coverage-rule-upsert-with-where-unique-without-unit.input';
import { CspCoverageRuleCreateManyUnitInputEnvelope } from './csp-coverage-rule-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { CspCoverageRuleUpdateWithWhereUniqueWithoutUnitInput } from './csp-coverage-rule-update-with-where-unique-without-unit.input';
import { CspCoverageRuleUpdateManyWithWhereWithoutUnitInput } from './csp-coverage-rule-update-many-with-where-without-unit.input';
import { CspCoverageRuleScalarWhereInput } from './csp-coverage-rule-scalar-where.input';

@InputType()
export class CspCoverageRuleUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspCoverageRuleCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateWithoutUnitInput)
    create?: Array<CspCoverageRuleCreateWithoutUnitInput>;

    @Field(() => [CspCoverageRuleCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspCoverageRuleCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspCoverageRuleUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspCoverageRuleUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspCoverageRuleUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspCoverageRuleCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspCoverageRuleCreateManyUnitInputEnvelope)
    createMany?: CspCoverageRuleCreateManyUnitInputEnvelope;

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

    @Field(() => [CspCoverageRuleUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspCoverageRuleUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspCoverageRuleUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspCoverageRuleUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspCoverageRuleUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspCoverageRuleUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspCoverageRuleScalarWhereInput], {nullable:true})
    @Type(() => CspCoverageRuleScalarWhereInput)
    deleteMany?: Array<CspCoverageRuleScalarWhereInput>;
}
