import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspScheduleRevision } from '../csp-schedule-revision/csp-schedule-revision.model';
import { CspScheduleAbsence } from '../csp-schedule-absence/csp-schedule-absence.model';
import { CspScheduleAssignment } from '../csp-schedule-assignment/csp-schedule-assignment.model';
import { CspScheduleEmployee } from '../csp-schedule-employee/csp-schedule-employee.model';

@ObjectType()
export class CspScheduleReplacement {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    revisionId!: string;

    @Field(() => String, {nullable:false})
    absenceId!: string;

    @Field(() => String, {nullable:false})
    originalAssignmentId!: string;

    @Field(() => String, {nullable:false})
    coverEmployeeId!: string;

    @Field(() => String, {nullable:true})
    coverAssignmentId!: string | null;

    @Field(() => String, {nullable:true})
    note!: string | null;

    @Field(() => CspScheduleRevision, {nullable:false})
    revision?: CspScheduleRevision;

    @Field(() => CspScheduleAbsence, {nullable:false})
    absence?: CspScheduleAbsence;

    @Field(() => CspScheduleAssignment, {nullable:false})
    originalAssignment?: CspScheduleAssignment;

    @Field(() => CspScheduleEmployee, {nullable:false})
    coverEmployee?: CspScheduleEmployee;
}
