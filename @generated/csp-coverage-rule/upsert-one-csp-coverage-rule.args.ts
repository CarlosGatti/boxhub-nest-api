import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleCreateInput } from './csp-coverage-rule-create.input';
import { CspCoverageRuleUpdateInput } from './csp-coverage-rule-update.input';

@ArgsType()
export class UpsertOneCspCoverageRuleArgs {

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:false})
    @Type(() => CspCoverageRuleWhereUniqueInput)
    where!: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;

    @Field(() => CspCoverageRuleCreateInput, {nullable:false})
    @Type(() => CspCoverageRuleCreateInput)
    create!: CspCoverageRuleCreateInput;

    @Field(() => CspCoverageRuleUpdateInput, {nullable:false})
    @Type(() => CspCoverageRuleUpdateInput)
    update!: CspCoverageRuleUpdateInput;
}
