import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleEmployeeCountAggregate } from './csp-schedule-employee-count-aggregate.output';
import { CspScheduleEmployeeMinAggregate } from './csp-schedule-employee-min-aggregate.output';
import { CspScheduleEmployeeMaxAggregate } from './csp-schedule-employee-max-aggregate.output';

@ObjectType()
export class CspScheduleEmployeeGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    employeeNumber!: string;

    @Field(() => String, {nullable:true})
    badgeId?: string;

    @Field(() => String, {nullable:true})
    positionCode?: string;

    @Field(() => String, {nullable:false})
    displayName!: string;

    @Field(() => String, {nullable:true})
    teamId?: string;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

    @Field(() => CspScheduleEmployeeCountAggregate, {nullable:true})
    _count?: CspScheduleEmployeeCountAggregate;

    @Field(() => CspScheduleEmployeeMinAggregate, {nullable:true})
    _min?: CspScheduleEmployeeMinAggregate;

    @Field(() => CspScheduleEmployeeMaxAggregate, {nullable:true})
    _max?: CspScheduleEmployeeMaxAggregate;
}
