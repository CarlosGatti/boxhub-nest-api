import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedOrderByWithAggregationInput } from './defined-organization-instagram-feed-order-by-with-aggregation.input';
import { DefinedOrganizationInstagramFeedScalarFieldEnum } from './defined-organization-instagram-feed-scalar-field.enum';
import { DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput } from './defined-organization-instagram-feed-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedCountAggregateInput } from './defined-organization-instagram-feed-count-aggregate.input';
import { DefinedOrganizationInstagramFeedAvgAggregateInput } from './defined-organization-instagram-feed-avg-aggregate.input';
import { DefinedOrganizationInstagramFeedSumAggregateInput } from './defined-organization-instagram-feed-sum-aggregate.input';
import { DefinedOrganizationInstagramFeedMinAggregateInput } from './defined-organization-instagram-feed-min-aggregate.input';
import { DefinedOrganizationInstagramFeedMaxAggregateInput } from './defined-organization-instagram-feed-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationInstagramFeedGroupByArgs {

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    where?: DefinedOrganizationInstagramFeedWhereInput;

    @Field(() => [DefinedOrganizationInstagramFeedOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationInstagramFeedOrderByWithAggregationInput>;

    @Field(() => [DefinedOrganizationInstagramFeedScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedOrganizationInstagramFeedScalarFieldEnum>;

    @Field(() => DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationInstagramFeedCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationInstagramFeedCountAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationInstagramFeedAvgAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationInstagramFeedSumAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationInstagramFeedMinAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationInstagramFeedMaxAggregateInput;
}
