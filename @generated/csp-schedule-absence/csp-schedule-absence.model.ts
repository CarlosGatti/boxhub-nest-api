import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspAbsenceType } from '../prisma/csp-absence-type.enum';
import { CspScheduleRevision } from '../csp-schedule-revision/csp-schedule-revision.model';
import { CspScheduleAssignment } from '../csp-schedule-assignment/csp-schedule-assignment.model';
import { CspScheduleReplacement } from '../csp-schedule-replacement/csp-schedule-replacement.model';
import { CspScheduleAbsenceCount } from './csp-schedule-absence-count.output';

@ObjectType()
export class CspScheduleAbsence {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    revisionId!: string;

    @Field(() => String, {nullable:false})
    assignmentId!: string;

    @Field(() => CspAbsenceType, {nullable:false,defaultValue:'CALL_OFF'})
    absenceType!: keyof typeof CspAbsenceType;

    @Field(() => String, {nullable:true})
    note!: string | null;

    @Field(() => CspScheduleRevision, {nullable:false})
    revision?: CspScheduleRevision;

    @Field(() => CspScheduleAssignment, {nullable:false})
    assignment?: CspScheduleAssignment;

    @Field(() => [CspScheduleReplacement], {nullable:true})
    replacements?: Array<CspScheduleReplacement>;

    @Field(() => CspScheduleAbsenceCount, {nullable:false})
    _count?: CspScheduleAbsenceCount;
}
