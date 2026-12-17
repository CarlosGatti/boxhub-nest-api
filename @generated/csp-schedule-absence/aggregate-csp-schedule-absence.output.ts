import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleAbsenceCountAggregate } from './csp-schedule-absence-count-aggregate.output';
import { CspScheduleAbsenceMinAggregate } from './csp-schedule-absence-min-aggregate.output';
import { CspScheduleAbsenceMaxAggregate } from './csp-schedule-absence-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleAbsence {

    @Field(() => CspScheduleAbsenceCountAggregate, {nullable:true})
    _count?: CspScheduleAbsenceCountAggregate;

    @Field(() => CspScheduleAbsenceMinAggregate, {nullable:true})
    _min?: CspScheduleAbsenceMinAggregate;

    @Field(() => CspScheduleAbsenceMaxAggregate, {nullable:true})
    _max?: CspScheduleAbsenceMaxAggregate;
}
