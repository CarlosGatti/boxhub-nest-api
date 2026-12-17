import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleEmployeeCountAggregate } from './csp-schedule-employee-count-aggregate.output';
import { CspScheduleEmployeeMinAggregate } from './csp-schedule-employee-min-aggregate.output';
import { CspScheduleEmployeeMaxAggregate } from './csp-schedule-employee-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleEmployee {

    @Field(() => CspScheduleEmployeeCountAggregate, {nullable:true})
    _count?: CspScheduleEmployeeCountAggregate;

    @Field(() => CspScheduleEmployeeMinAggregate, {nullable:true})
    _min?: CspScheduleEmployeeMinAggregate;

    @Field(() => CspScheduleEmployeeMaxAggregate, {nullable:true})
    _max?: CspScheduleEmployeeMaxAggregate;
}
