import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspScheduleUnitMember } from '../csp-schedule-unit-member/csp-schedule-unit-member.model';
import { CspScheduleEmployee } from '../csp-schedule-employee/csp-schedule-employee.model';
import { CspScheduleTeam } from '../csp-schedule-team/csp-schedule-team.model';
import { CspSchedulePost } from '../csp-schedule-post/csp-schedule-post.model';
import { CspScheduleShiftTemplate } from '../csp-schedule-shift-template/csp-schedule-shift-template.model';
import { CspScheduleCode } from '../csp-schedule-code/csp-schedule-code.model';
import { CspScheduleRotation } from '../csp-schedule-rotation/csp-schedule-rotation.model';
import { CspCoverageRule } from '../csp-coverage-rule/csp-coverage-rule.model';
import { CspScheduleMonth } from '../csp-schedule-month/csp-schedule-month.model';
import { CspScheduleImportBatch } from '../csp-schedule-import-batch/csp-schedule-import-batch.model';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { CspScheduleUnitCount } from './csp-schedule-unit-count.output';

@ObjectType()
export class CspScheduleUnit {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false,defaultValue:'America/Denver'})
    timezone!: string;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    allowAdjacentShifts!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => [CspScheduleUnitMember], {nullable:true})
    members?: Array<CspScheduleUnitMember>;

    @Field(() => [CspScheduleEmployee], {nullable:true})
    employees?: Array<CspScheduleEmployee>;

    @Field(() => [CspScheduleTeam], {nullable:true})
    teams?: Array<CspScheduleTeam>;

    @Field(() => [CspSchedulePost], {nullable:true})
    posts?: Array<CspSchedulePost>;

    @Field(() => [CspScheduleShiftTemplate], {nullable:true})
    shiftTemplates?: Array<CspScheduleShiftTemplate>;

    @Field(() => [CspScheduleCode], {nullable:true})
    scheduleCodes?: Array<CspScheduleCode>;

    @Field(() => [CspScheduleRotation], {nullable:true})
    rotations?: Array<CspScheduleRotation>;

    @Field(() => [CspCoverageRule], {nullable:true})
    coverageRules?: Array<CspCoverageRule>;

    @Field(() => [CspScheduleMonth], {nullable:true})
    months?: Array<CspScheduleMonth>;

    @Field(() => [CspScheduleImportBatch], {nullable:true})
    importBatches?: Array<CspScheduleImportBatch>;

    @Field(() => CspOperationsFacility, {nullable:true})
    operationsFacility?: CspOperationsFacility | null;

    @Field(() => CspScheduleUnitCount, {nullable:false})
    _count?: CspScheduleUnitCount;
}
