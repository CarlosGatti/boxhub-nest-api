import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentOrderByWithRelationInput } from './csp-schedule-assignment-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleAssignmentCountAggregateInput } from './csp-schedule-assignment-count-aggregate.input';
import { CspScheduleAssignmentMinAggregateInput } from './csp-schedule-assignment-min-aggregate.input';
import { CspScheduleAssignmentMaxAggregateInput } from './csp-schedule-assignment-max-aggregate.input';

@ArgsType()
export class CspScheduleAssignmentAggregateArgs {

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereInput)
    where?: CspScheduleAssignmentWhereInput;

    @Field(() => [CspScheduleAssignmentOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleAssignmentOrderByWithRelationInput>;

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleAssignmentCountAggregateInput, {nullable:true})
    _count?: CspScheduleAssignmentCountAggregateInput;

    @Field(() => CspScheduleAssignmentMinAggregateInput, {nullable:true})
    _min?: CspScheduleAssignmentMinAggregateInput;

    @Field(() => CspScheduleAssignmentMaxAggregateInput, {nullable:true})
    _max?: CspScheduleAssignmentMaxAggregateInput;
}
