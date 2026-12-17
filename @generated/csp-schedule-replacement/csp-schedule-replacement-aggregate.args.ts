import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleReplacementWhereInput } from './csp-schedule-replacement-where.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementOrderByWithRelationInput } from './csp-schedule-replacement-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleReplacementCountAggregateInput } from './csp-schedule-replacement-count-aggregate.input';
import { CspScheduleReplacementMinAggregateInput } from './csp-schedule-replacement-min-aggregate.input';
import { CspScheduleReplacementMaxAggregateInput } from './csp-schedule-replacement-max-aggregate.input';

@ArgsType()
export class CspScheduleReplacementAggregateArgs {

    @Field(() => CspScheduleReplacementWhereInput, {nullable:true})
    @Type(() => CspScheduleReplacementWhereInput)
    where?: CspScheduleReplacementWhereInput;

    @Field(() => [CspScheduleReplacementOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleReplacementOrderByWithRelationInput>;

    @Field(() => CspScheduleReplacementWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleReplacementCountAggregateInput, {nullable:true})
    _count?: CspScheduleReplacementCountAggregateInput;

    @Field(() => CspScheduleReplacementMinAggregateInput, {nullable:true})
    _min?: CspScheduleReplacementMinAggregateInput;

    @Field(() => CspScheduleReplacementMaxAggregateInput, {nullable:true})
    _max?: CspScheduleReplacementMaxAggregateInput;
}
