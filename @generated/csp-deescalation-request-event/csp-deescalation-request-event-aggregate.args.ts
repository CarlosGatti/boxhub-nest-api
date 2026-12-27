import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspDeescalationRequestEventWhereInput } from './csp-deescalation-request-event-where.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventOrderByWithRelationInput } from './csp-deescalation-request-event-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspDeescalationRequestEventCountAggregateInput } from './csp-deescalation-request-event-count-aggregate.input';
import { CspDeescalationRequestEventAvgAggregateInput } from './csp-deescalation-request-event-avg-aggregate.input';
import { CspDeescalationRequestEventSumAggregateInput } from './csp-deescalation-request-event-sum-aggregate.input';
import { CspDeescalationRequestEventMinAggregateInput } from './csp-deescalation-request-event-min-aggregate.input';
import { CspDeescalationRequestEventMaxAggregateInput } from './csp-deescalation-request-event-max-aggregate.input';

@ArgsType()
export class CspDeescalationRequestEventAggregateArgs {

    @Field(() => CspDeescalationRequestEventWhereInput, {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereInput)
    where?: CspDeescalationRequestEventWhereInput;

    @Field(() => [CspDeescalationRequestEventOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspDeescalationRequestEventOrderByWithRelationInput>;

    @Field(() => CspDeescalationRequestEventWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspDeescalationRequestEventCountAggregateInput, {nullable:true})
    _count?: CspDeescalationRequestEventCountAggregateInput;

    @Field(() => CspDeescalationRequestEventAvgAggregateInput, {nullable:true})
    _avg?: CspDeescalationRequestEventAvgAggregateInput;

    @Field(() => CspDeescalationRequestEventSumAggregateInput, {nullable:true})
    _sum?: CspDeescalationRequestEventSumAggregateInput;

    @Field(() => CspDeescalationRequestEventMinAggregateInput, {nullable:true})
    _min?: CspDeescalationRequestEventMinAggregateInput;

    @Field(() => CspDeescalationRequestEventMaxAggregateInput, {nullable:true})
    _max?: CspDeescalationRequestEventMaxAggregateInput;
}
