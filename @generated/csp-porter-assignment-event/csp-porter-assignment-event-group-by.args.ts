import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentEventWhereInput } from './csp-porter-assignment-event-where.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventOrderByWithAggregationInput } from './csp-porter-assignment-event-order-by-with-aggregation.input';
import { CspPorterAssignmentEventScalarFieldEnum } from './csp-porter-assignment-event-scalar-field.enum';
import { CspPorterAssignmentEventScalarWhereWithAggregatesInput } from './csp-porter-assignment-event-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspPorterAssignmentEventCountAggregateInput } from './csp-porter-assignment-event-count-aggregate.input';
import { CspPorterAssignmentEventAvgAggregateInput } from './csp-porter-assignment-event-avg-aggregate.input';
import { CspPorterAssignmentEventSumAggregateInput } from './csp-porter-assignment-event-sum-aggregate.input';
import { CspPorterAssignmentEventMinAggregateInput } from './csp-porter-assignment-event-min-aggregate.input';
import { CspPorterAssignmentEventMaxAggregateInput } from './csp-porter-assignment-event-max-aggregate.input';

@ArgsType()
export class CspPorterAssignmentEventGroupByArgs {

    @Field(() => CspPorterAssignmentEventWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereInput)
    where?: CspPorterAssignmentEventWhereInput;

    @Field(() => [CspPorterAssignmentEventOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspPorterAssignmentEventOrderByWithAggregationInput>;

    @Field(() => [CspPorterAssignmentEventScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspPorterAssignmentEventScalarFieldEnum>;

    @Field(() => CspPorterAssignmentEventScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspPorterAssignmentEventScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspPorterAssignmentEventCountAggregateInput, {nullable:true})
    _count?: CspPorterAssignmentEventCountAggregateInput;

    @Field(() => CspPorterAssignmentEventAvgAggregateInput, {nullable:true})
    _avg?: CspPorterAssignmentEventAvgAggregateInput;

    @Field(() => CspPorterAssignmentEventSumAggregateInput, {nullable:true})
    _sum?: CspPorterAssignmentEventSumAggregateInput;

    @Field(() => CspPorterAssignmentEventMinAggregateInput, {nullable:true})
    _min?: CspPorterAssignmentEventMinAggregateInput;

    @Field(() => CspPorterAssignmentEventMaxAggregateInput, {nullable:true})
    _max?: CspPorterAssignmentEventMaxAggregateInput;
}
