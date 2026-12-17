import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspCoverageRuleOrThrowArgs {

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:false})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    where!: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;
}
