import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspCoverageRuleUpdateInput } from './csp-coverage-rule-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';

@ArgsType()
export class UpdateOneCspCoverageRuleArgs {

    @Field(() => CspCoverageRuleUpdateInput, {nullable:false})
    @Type(() => CspCoverageRuleUpdateInput)
    data!: CspCoverageRuleUpdateInput;

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:false})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    where!: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;
}
