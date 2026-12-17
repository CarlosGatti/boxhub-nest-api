import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';
import { Type } from 'class-transformer';
import { CspSchedulePostOrderByWithRelationInput } from './csp-schedule-post-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspSchedulePostCountAggregateInput } from './csp-schedule-post-count-aggregate.input';
import { CspSchedulePostMinAggregateInput } from './csp-schedule-post-min-aggregate.input';
import { CspSchedulePostMaxAggregateInput } from './csp-schedule-post-max-aggregate.input';

@ArgsType()
export class CspSchedulePostAggregateArgs {

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    where?: CspSchedulePostWhereInput;

    @Field(() => [CspSchedulePostOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspSchedulePostOrderByWithRelationInput>;

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspSchedulePostCountAggregateInput, {nullable:true})
    _count?: CspSchedulePostCountAggregateInput;

    @Field(() => CspSchedulePostMinAggregateInput, {nullable:true})
    _min?: CspSchedulePostMinAggregateInput;

    @Field(() => CspSchedulePostMaxAggregateInput, {nullable:true})
    _max?: CspSchedulePostMaxAggregateInput;
}
