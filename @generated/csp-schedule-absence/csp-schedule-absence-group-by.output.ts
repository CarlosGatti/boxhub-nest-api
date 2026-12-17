import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspAbsenceType } from '../prisma/csp-absence-type.enum';
import { CspScheduleAbsenceCountAggregate } from './csp-schedule-absence-count-aggregate.output';
import { CspScheduleAbsenceMinAggregate } from './csp-schedule-absence-min-aggregate.output';
import { CspScheduleAbsenceMaxAggregate } from './csp-schedule-absence-max-aggregate.output';

@ObjectType()
export class CspScheduleAbsenceGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    revisionId!: string;

    @Field(() => String, {nullable:false})
    assignmentId!: string;

    @Field(() => CspAbsenceType, {nullable:false})
    absenceType!: keyof typeof CspAbsenceType;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspScheduleAbsenceCountAggregate, {nullable:true})
    _count?: CspScheduleAbsenceCountAggregate;

    @Field(() => CspScheduleAbsenceMinAggregate, {nullable:true})
    _min?: CspScheduleAbsenceMinAggregate;

    @Field(() => CspScheduleAbsenceMaxAggregate, {nullable:true})
    _max?: CspScheduleAbsenceMaxAggregate;
}
