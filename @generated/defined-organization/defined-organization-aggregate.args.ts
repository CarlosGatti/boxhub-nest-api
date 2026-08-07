import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationOrderByWithRelationInput } from './defined-organization-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationCountAggregateInput } from './defined-organization-count-aggregate.input';
import { DefinedOrganizationAvgAggregateInput } from './defined-organization-avg-aggregate.input';
import { DefinedOrganizationSumAggregateInput } from './defined-organization-sum-aggregate.input';
import { DefinedOrganizationMinAggregateInput } from './defined-organization-min-aggregate.input';
import { DefinedOrganizationMaxAggregateInput } from './defined-organization-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationAggregateArgs {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => [DefinedOrganizationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationCountAggregateInput;

    @Field(() => DefinedOrganizationAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationAvgAggregateInput;

    @Field(() => DefinedOrganizationSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationSumAggregateInput;

    @Field(() => DefinedOrganizationMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationMinAggregateInput;

    @Field(() => DefinedOrganizationMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationMaxAggregateInput;
}
