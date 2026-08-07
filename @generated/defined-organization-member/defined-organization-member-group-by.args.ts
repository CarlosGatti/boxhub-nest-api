import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationMemberWhereInput } from './defined-organization-member-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationMemberOrderByWithAggregationInput } from './defined-organization-member-order-by-with-aggregation.input';
import { DefinedOrganizationMemberScalarFieldEnum } from './defined-organization-member-scalar-field.enum';
import { DefinedOrganizationMemberScalarWhereWithAggregatesInput } from './defined-organization-member-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationMemberCountAggregateInput } from './defined-organization-member-count-aggregate.input';
import { DefinedOrganizationMemberAvgAggregateInput } from './defined-organization-member-avg-aggregate.input';
import { DefinedOrganizationMemberSumAggregateInput } from './defined-organization-member-sum-aggregate.input';
import { DefinedOrganizationMemberMinAggregateInput } from './defined-organization-member-min-aggregate.input';
import { DefinedOrganizationMemberMaxAggregateInput } from './defined-organization-member-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationMemberGroupByArgs {

    @Field(() => DefinedOrganizationMemberWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationMemberWhereInput)
    where?: DefinedOrganizationMemberWhereInput;

    @Field(() => [DefinedOrganizationMemberOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationMemberOrderByWithAggregationInput>;

    @Field(() => [DefinedOrganizationMemberScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedOrganizationMemberScalarFieldEnum>;

    @Field(() => DefinedOrganizationMemberScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedOrganizationMemberScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationMemberCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationMemberCountAggregateInput;

    @Field(() => DefinedOrganizationMemberAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationMemberAvgAggregateInput;

    @Field(() => DefinedOrganizationMemberSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationMemberSumAggregateInput;

    @Field(() => DefinedOrganizationMemberMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationMemberMinAggregateInput;

    @Field(() => DefinedOrganizationMemberMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationMemberMaxAggregateInput;
}
