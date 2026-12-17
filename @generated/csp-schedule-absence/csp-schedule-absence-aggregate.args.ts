import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAbsenceWhereInput } from './csp-schedule-absence-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceOrderByWithRelationInput } from './csp-schedule-absence-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleAbsenceCountAggregateInput } from './csp-schedule-absence-count-aggregate.input';
import { CspScheduleAbsenceMinAggregateInput } from './csp-schedule-absence-min-aggregate.input';
import { CspScheduleAbsenceMaxAggregateInput } from './csp-schedule-absence-max-aggregate.input';

@ArgsType()
export class CspScheduleAbsenceAggregateArgs {

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    @Type(() => CspScheduleAbsenceWhereInput)
    where?: CspScheduleAbsenceWhereInput;

    @Field(() => [CspScheduleAbsenceOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleAbsenceOrderByWithRelationInput>;

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleAbsenceCountAggregateInput, {nullable:true})
    _count?: CspScheduleAbsenceCountAggregateInput;

    @Field(() => CspScheduleAbsenceMinAggregateInput, {nullable:true})
    _min?: CspScheduleAbsenceMinAggregateInput;

    @Field(() => CspScheduleAbsenceMaxAggregateInput, {nullable:true})
    _max?: CspScheduleAbsenceMaxAggregateInput;
}
