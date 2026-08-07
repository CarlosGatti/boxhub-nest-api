import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemWhereInput } from './defined-organization-instagram-item-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramItemOrderByWithAggregationInput } from './defined-organization-instagram-item-order-by-with-aggregation.input';
import { DefinedOrganizationInstagramItemScalarFieldEnum } from './defined-organization-instagram-item-scalar-field.enum';
import { DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput } from './defined-organization-instagram-item-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemCountAggregateInput } from './defined-organization-instagram-item-count-aggregate.input';
import { DefinedOrganizationInstagramItemAvgAggregateInput } from './defined-organization-instagram-item-avg-aggregate.input';
import { DefinedOrganizationInstagramItemSumAggregateInput } from './defined-organization-instagram-item-sum-aggregate.input';
import { DefinedOrganizationInstagramItemMinAggregateInput } from './defined-organization-instagram-item-min-aggregate.input';
import { DefinedOrganizationInstagramItemMaxAggregateInput } from './defined-organization-instagram-item-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationInstagramItemGroupByArgs {

    @Field(() => DefinedOrganizationInstagramItemWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemWhereInput)
    where?: DefinedOrganizationInstagramItemWhereInput;

    @Field(() => [DefinedOrganizationInstagramItemOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationInstagramItemOrderByWithAggregationInput>;

    @Field(() => [DefinedOrganizationInstagramItemScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedOrganizationInstagramItemScalarFieldEnum>;

    @Field(() => DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedOrganizationInstagramItemScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationInstagramItemCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationInstagramItemCountAggregateInput;

    @Field(() => DefinedOrganizationInstagramItemAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationInstagramItemAvgAggregateInput;

    @Field(() => DefinedOrganizationInstagramItemSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationInstagramItemSumAggregateInput;

    @Field(() => DefinedOrganizationInstagramItemMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationInstagramItemMinAggregateInput;

    @Field(() => DefinedOrganizationInstagramItemMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationInstagramItemMaxAggregateInput;
}
