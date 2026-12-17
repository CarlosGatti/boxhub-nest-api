import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspAssignmentType } from '../prisma/csp-assignment-type.enum';
import { CspScheduleRevision } from '../csp-schedule-revision/csp-schedule-revision.model';
import { CspScheduleEmployee } from '../csp-schedule-employee/csp-schedule-employee.model';
import { CspSchedulePost } from '../csp-schedule-post/csp-schedule-post.model';
import { CspScheduleShiftTemplate } from '../csp-schedule-shift-template/csp-schedule-shift-template.model';
import { CspScheduleAbsence } from '../csp-schedule-absence/csp-schedule-absence.model';
import { CspScheduleReplacement } from '../csp-schedule-replacement/csp-schedule-replacement.model';
import { CspScheduleAssignmentCount } from './csp-schedule-assignment-count.output';

@ObjectType()
export class CspScheduleAssignment {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    revisionId!: string;

    @Field(() => String, {nullable:false})
    employeeId!: string;

    @Field(() => Date, {nullable:false})
    operationalDate!: Date;

    @Field(() => Date, {nullable:false})
    startsAt!: Date;

    @Field(() => Date, {nullable:false})
    endsAt!: Date;

    @Field(() => String, {nullable:true})
    postId!: string | null;

    @Field(() => String, {nullable:false})
    shiftTemplateId!: string;

    @Field(() => CspAssignmentType, {nullable:false,defaultValue:'REGULAR'})
    assignmentType!: keyof typeof CspAssignmentType;

    @Field(() => String, {nullable:true})
    scheduleCode!: string | null;

    @Field(() => CspScheduleRevision, {nullable:false})
    revision?: CspScheduleRevision;

    @Field(() => CspScheduleEmployee, {nullable:false})
    employee?: CspScheduleEmployee;

    @Field(() => CspSchedulePost, {nullable:true})
    post?: CspSchedulePost | null;

    @Field(() => CspScheduleShiftTemplate, {nullable:false})
    shiftTemplate?: CspScheduleShiftTemplate;

    @Field(() => [CspScheduleAbsence], {nullable:true})
    absences?: Array<CspScheduleAbsence>;

    @Field(() => [CspScheduleReplacement], {nullable:true})
    replacementsAsOriginal?: Array<CspScheduleReplacement>;

    @Field(() => CspScheduleAssignmentCount, {nullable:false})
    _count?: CspScheduleAssignmentCount;
}
