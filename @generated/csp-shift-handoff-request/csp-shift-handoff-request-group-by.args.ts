import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffRequestWhereInput } from './csp-shift-handoff-request-where.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestOrderByWithAggregationInput } from './csp-shift-handoff-request-order-by-with-aggregation.input';
import { CspShiftHandoffRequestScalarFieldEnum } from './csp-shift-handoff-request-scalar-field.enum';
import { CspShiftHandoffRequestScalarWhereWithAggregatesInput } from './csp-shift-handoff-request-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspShiftHandoffRequestCountAggregateInput } from './csp-shift-handoff-request-count-aggregate.input';
import { CspShiftHandoffRequestMinAggregateInput } from './csp-shift-handoff-request-min-aggregate.input';
import { CspShiftHandoffRequestMaxAggregateInput } from './csp-shift-handoff-request-max-aggregate.input';

@ArgsType()
export class CspShiftHandoffRequestGroupByArgs {

    @Field(() => CspShiftHandoffRequestWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereInput)
    where?: CspShiftHandoffRequestWhereInput;

    @Field(() => [CspShiftHandoffRequestOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspShiftHandoffRequestOrderByWithAggregationInput>;

    @Field(() => [CspShiftHandoffRequestScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspShiftHandoffRequestScalarFieldEnum>;

    @Field(() => CspShiftHandoffRequestScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspShiftHandoffRequestScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspShiftHandoffRequestCountAggregateInput, {nullable:true})
    _count?: CspShiftHandoffRequestCountAggregateInput;

    @Field(() => CspShiftHandoffRequestMinAggregateInput, {nullable:true})
    _min?: CspShiftHandoffRequestMinAggregateInput;

    @Field(() => CspShiftHandoffRequestMaxAggregateInput, {nullable:true})
    _max?: CspShiftHandoffRequestMaxAggregateInput;
}
