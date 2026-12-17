import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleUpdateWithoutUnitInput } from './csp-coverage-rule-update-without-unit.input';

@InputType()
export class CspCoverageRuleUpdateWithWhereUniqueWithoutUnitInput {

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:false})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    where!: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;

    @Field(() => CspCoverageRuleUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspCoverageRuleUpdateWithoutUnitInput)
    data!: CspCoverageRuleUpdateWithoutUnitInput;
}
