import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspFacilityMemberWhereInput } from './csp-facility-member-where.input';
import { Type } from 'class-transformer';
import { CspFacilityMemberOrderByWithAggregationInput } from './csp-facility-member-order-by-with-aggregation.input';
import { CspFacilityMemberScalarFieldEnum } from './csp-facility-member-scalar-field.enum';
import { CspFacilityMemberScalarWhereWithAggregatesInput } from './csp-facility-member-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspFacilityMemberCountAggregateInput } from './csp-facility-member-count-aggregate.input';
import { CspFacilityMemberAvgAggregateInput } from './csp-facility-member-avg-aggregate.input';
import { CspFacilityMemberSumAggregateInput } from './csp-facility-member-sum-aggregate.input';
import { CspFacilityMemberMinAggregateInput } from './csp-facility-member-min-aggregate.input';
import { CspFacilityMemberMaxAggregateInput } from './csp-facility-member-max-aggregate.input';

@ArgsType()
export class CspFacilityMemberGroupByArgs {

    @Field(() => CspFacilityMemberWhereInput, {nullable:true})
    @Type(() => CspFacilityMemberWhereInput)
    where?: CspFacilityMemberWhereInput;

    @Field(() => [CspFacilityMemberOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspFacilityMemberOrderByWithAggregationInput>;

    @Field(() => [CspFacilityMemberScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspFacilityMemberScalarFieldEnum>;

    @Field(() => CspFacilityMemberScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspFacilityMemberScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspFacilityMemberCountAggregateInput, {nullable:true})
    _count?: CspFacilityMemberCountAggregateInput;

    @Field(() => CspFacilityMemberAvgAggregateInput, {nullable:true})
    _avg?: CspFacilityMemberAvgAggregateInput;

    @Field(() => CspFacilityMemberSumAggregateInput, {nullable:true})
    _sum?: CspFacilityMemberSumAggregateInput;

    @Field(() => CspFacilityMemberMinAggregateInput, {nullable:true})
    _min?: CspFacilityMemberMinAggregateInput;

    @Field(() => CspFacilityMemberMaxAggregateInput, {nullable:true})
    _max?: CspFacilityMemberMaxAggregateInput;
}
