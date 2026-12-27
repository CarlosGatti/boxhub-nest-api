import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffOrderByWithAggregationInput } from './csp-shift-handoff-order-by-with-aggregation.input';
import { CspShiftHandoffScalarFieldEnum } from './csp-shift-handoff-scalar-field.enum';
import { CspShiftHandoffScalarWhereWithAggregatesInput } from './csp-shift-handoff-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspShiftHandoffCountAggregateInput } from './csp-shift-handoff-count-aggregate.input';
import { CspShiftHandoffAvgAggregateInput } from './csp-shift-handoff-avg-aggregate.input';
import { CspShiftHandoffSumAggregateInput } from './csp-shift-handoff-sum-aggregate.input';
import { CspShiftHandoffMinAggregateInput } from './csp-shift-handoff-min-aggregate.input';
import { CspShiftHandoffMaxAggregateInput } from './csp-shift-handoff-max-aggregate.input';

@ArgsType()
export class CspShiftHandoffGroupByArgs {

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffWhereInput)
    where?: CspShiftHandoffWhereInput;

    @Field(() => [CspShiftHandoffOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspShiftHandoffOrderByWithAggregationInput>;

    @Field(() => [CspShiftHandoffScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspShiftHandoffScalarFieldEnum>;

    @Field(() => CspShiftHandoffScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspShiftHandoffScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspShiftHandoffCountAggregateInput, {nullable:true})
    _count?: CspShiftHandoffCountAggregateInput;

    @Field(() => CspShiftHandoffAvgAggregateInput, {nullable:true})
    _avg?: CspShiftHandoffAvgAggregateInput;

    @Field(() => CspShiftHandoffSumAggregateInput, {nullable:true})
    _sum?: CspShiftHandoffSumAggregateInput;

    @Field(() => CspShiftHandoffMinAggregateInput, {nullable:true})
    _min?: CspShiftHandoffMinAggregateInput;

    @Field(() => CspShiftHandoffMaxAggregateInput, {nullable:true})
    _max?: CspShiftHandoffMaxAggregateInput;
}
