import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberOrderByWithRelationInput } from './csp-schedule-unit-member-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitMemberCountAggregateInput } from './csp-schedule-unit-member-count-aggregate.input';
import { CspScheduleUnitMemberAvgAggregateInput } from './csp-schedule-unit-member-avg-aggregate.input';
import { CspScheduleUnitMemberSumAggregateInput } from './csp-schedule-unit-member-sum-aggregate.input';
import { CspScheduleUnitMemberMinAggregateInput } from './csp-schedule-unit-member-min-aggregate.input';
import { CspScheduleUnitMemberMaxAggregateInput } from './csp-schedule-unit-member-max-aggregate.input';

@ArgsType()
export class CspScheduleUnitMemberAggregateArgs {

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereInput)
    where?: CspScheduleUnitMemberWhereInput;

    @Field(() => [CspScheduleUnitMemberOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspScheduleUnitMemberOrderByWithRelationInput>;

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspScheduleUnitMemberCountAggregateInput, {nullable:true})
    _count?: CspScheduleUnitMemberCountAggregateInput;

    @Field(() => CspScheduleUnitMemberAvgAggregateInput, {nullable:true})
    _avg?: CspScheduleUnitMemberAvgAggregateInput;

    @Field(() => CspScheduleUnitMemberSumAggregateInput, {nullable:true})
    _sum?: CspScheduleUnitMemberSumAggregateInput;

    @Field(() => CspScheduleUnitMemberMinAggregateInput, {nullable:true})
    _min?: CspScheduleUnitMemberMinAggregateInput;

    @Field(() => CspScheduleUnitMemberMaxAggregateInput, {nullable:true})
    _max?: CspScheduleUnitMemberMaxAggregateInput;
}
