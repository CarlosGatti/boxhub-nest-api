import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterAssignmentEventWhereInput } from './csp-porter-assignment-event-where.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventOrderByWithRelationInput } from './csp-porter-assignment-event-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspPorterAssignmentEventCountAggregateInput } from './csp-porter-assignment-event-count-aggregate.input';
import { CspPorterAssignmentEventAvgAggregateInput } from './csp-porter-assignment-event-avg-aggregate.input';
import { CspPorterAssignmentEventSumAggregateInput } from './csp-porter-assignment-event-sum-aggregate.input';
import { CspPorterAssignmentEventMinAggregateInput } from './csp-porter-assignment-event-min-aggregate.input';
import { CspPorterAssignmentEventMaxAggregateInput } from './csp-porter-assignment-event-max-aggregate.input';

@ArgsType()
export class CspPorterAssignmentEventAggregateArgs {

    @Field(() => CspPorterAssignmentEventWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereInput)
    where?: CspPorterAssignmentEventWhereInput;

    @Field(() => [CspPorterAssignmentEventOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspPorterAssignmentEventOrderByWithRelationInput>;

    @Field(() => CspPorterAssignmentEventWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>;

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
