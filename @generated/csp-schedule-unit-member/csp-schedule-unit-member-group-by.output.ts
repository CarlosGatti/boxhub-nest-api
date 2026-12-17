import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitRole } from '../prisma/csp-schedule-unit-role.enum';
import { CspScheduleUnitMemberCountAggregate } from './csp-schedule-unit-member-count-aggregate.output';
import { CspScheduleUnitMemberAvgAggregate } from './csp-schedule-unit-member-avg-aggregate.output';
import { CspScheduleUnitMemberSumAggregate } from './csp-schedule-unit-member-sum-aggregate.output';
import { CspScheduleUnitMemberMinAggregate } from './csp-schedule-unit-member-min-aggregate.output';
import { CspScheduleUnitMemberMaxAggregate } from './csp-schedule-unit-member-max-aggregate.output';

@ObjectType()
export class CspScheduleUnitMemberGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => CspScheduleUnitRole, {nullable:false})
    role!: keyof typeof CspScheduleUnitRole;

    @Field(() => String, {nullable:true})
    employeeId?: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CspScheduleUnitMemberCountAggregate, {nullable:true})
    _count?: CspScheduleUnitMemberCountAggregate;

    @Field(() => CspScheduleUnitMemberAvgAggregate, {nullable:true})
    _avg?: CspScheduleUnitMemberAvgAggregate;

    @Field(() => CspScheduleUnitMemberSumAggregate, {nullable:true})
    _sum?: CspScheduleUnitMemberSumAggregate;

    @Field(() => CspScheduleUnitMemberMinAggregate, {nullable:true})
    _min?: CspScheduleUnitMemberMinAggregate;

    @Field(() => CspScheduleUnitMemberMaxAggregate, {nullable:true})
    _max?: CspScheduleUnitMemberMaxAggregate;
}
