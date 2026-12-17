import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspCoverageRuleCreateWithoutUnitInput } from './csp-coverage-rule-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleCreateOrConnectWithoutUnitInput } from './csp-coverage-rule-create-or-connect-without-unit.input';
import { CspCoverageRuleCreateManyUnitInputEnvelope } from './csp-coverage-rule-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';

@InputType()
export class CspCoverageRuleUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspCoverageRuleCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateWithoutUnitInput)
    create?: Array<CspCoverageRuleCreateWithoutUnitInput>;

    @Field(() => [CspCoverageRuleCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspCoverageRuleCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspCoverageRuleCreateOrConnectWithoutUnitInput>;

    @Field(() => CspCoverageRuleCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspCoverageRuleCreateManyUnitInputEnvelope)
    createMany?: CspCoverageRuleCreateManyUnitInputEnvelope;

    @Field(() => [CspCoverageRuleWhereUniqueInput], {nullable:true})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>>;
}
