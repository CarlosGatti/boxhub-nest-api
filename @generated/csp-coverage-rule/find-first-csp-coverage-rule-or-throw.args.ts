import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspCoverageRuleWhereInput } from './csp-coverage-rule-where.input';
import { Type } from 'class-transformer';
import { CspCoverageRuleOrderByWithRelationInput } from './csp-coverage-rule-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspCoverageRuleWhereUniqueInput } from './csp-coverage-rule-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspCoverageRuleScalarFieldEnum } from './csp-coverage-rule-scalar-field.enum';

@ArgsType()
export class FindFirstCspCoverageRuleOrThrowArgs {

    @Field(() => CspCoverageRuleWhereInput, {nullable:true})
    @Type(() => CspCoverageRuleWhereInput)
    where?: CspCoverageRuleWhereInput;

    @Field(() => [CspCoverageRuleOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspCoverageRuleOrderByWithRelationInput>;

    @Field(() => CspCoverageRuleWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspCoverageRuleWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspCoverageRuleScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspCoverageRuleScalarFieldEnum>;
}
