import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffRequestWhereInput } from './csp-shift-handoff-request-where.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestOrderByWithRelationInput } from './csp-shift-handoff-request-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspShiftHandoffRequestCountAggregateInput } from './csp-shift-handoff-request-count-aggregate.input';
import { CspShiftHandoffRequestMinAggregateInput } from './csp-shift-handoff-request-min-aggregate.input';
import { CspShiftHandoffRequestMaxAggregateInput } from './csp-shift-handoff-request-max-aggregate.input';

@ArgsType()
export class CspShiftHandoffRequestAggregateArgs {

    @Field(() => CspShiftHandoffRequestWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereInput)
    where?: CspShiftHandoffRequestWhereInput;

    @Field(() => [CspShiftHandoffRequestOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspShiftHandoffRequestOrderByWithRelationInput>;

    @Field(() => CspShiftHandoffRequestWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>;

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
