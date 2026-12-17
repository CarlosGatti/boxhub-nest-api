import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleCreateWithoutUnitInput } from './csp-coverage-rule-create-without-unit.input';

@InputType()
export class CspCoverageRuleCreateOrConnectWithoutUnitInput {

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:false})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    where!: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;

    @Field(() => CspCoverageRuleCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspCoverageRuleCreateWithoutUnitInput)
    create!: CspCoverageRuleCreateWithoutUnitInput;
}
