import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRotationWhereInput } from './csp-schedule-rotation-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationOrderByWithRelationInput } from './csp-schedule-rotation-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRotationWhereUniqueInput } from './csp-schedule-rotation-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleRotationCountAggregateInput } from './csp-schedule-rotation-count-aggregate.input';
import { CspScheduleRotationAvgAggregateInput } from './csp-schedule-rotation-avg-aggregate.input';
import { CspScheduleRotationSumAggregateInput } from './csp-schedule-rotation-sum-aggregate.input';
import { CspScheduleRotationMinAggregateInput } from './csp-schedule-rotation-min-aggregate.input';
import { CspScheduleRotationMaxAggregateInput } from './csp-schedule-rotation-max-aggregate.input';

@ArgsType()
export class CspScheduleRotationAggregateArgs {

    @Field(() => CspScheduleRotationWhereInput, {nullable:true})
    @Type(() => CspScheduleRotationWhereInput)
    where?: CspScheduleRotationWhereInput;

    @Field(() => [CspScheduleRotationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleRotationOrderByWithRelationInput>;

    @Field(() => CspScheduleRotationWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleRotationCountAggregateInput, {nullable:true})
    _count?: CspScheduleRotationCountAggregateInput;

    @Field(() => CspScheduleRotationAvgAggregateInput, {nullable:true})
    _avg?: CspScheduleRotationAvgAggregateInput;

    @Field(() => CspScheduleRotationSumAggregateInput, {nullable:true})
    _sum?: CspScheduleRotationSumAggregateInput;

    @Field(() => CspScheduleRotationMinAggregateInput, {nullable:true})
    _min?: CspScheduleRotationMinAggregateInput;

    @Field(() => CspScheduleRotationMaxAggregateInput, {nullable:true})
    _max?: CspScheduleRotationMaxAggregateInput;
}
