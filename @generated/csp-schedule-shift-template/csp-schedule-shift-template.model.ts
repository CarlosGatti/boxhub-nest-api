import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';
import { CspCoverageRule } from '../csp-coverage-rule/csp-coverage-rule.model';
import { CspScheduleAssignment } from '../csp-schedule-assignment/csp-schedule-assignment.model';
import { CspScheduleShiftTemplateCount } from './csp-schedule-shift-template-count.output';

@ObjectType()
export class CspScheduleShiftTemplate {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => String, {nullable:false})
    startTimeLocal!: string;

    @Field(() => String, {nullable:false})
    endTimeLocal!: string;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    crossesMidnight!: boolean;

    @Field(() => Int, {nullable:false,defaultValue:0})
    sortOrder!: number;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;

    @Field(() => [CspCoverageRule], {nullable:true})
    coverageRules?: Array<CspCoverageRule>;

    @Field(() => [CspScheduleAssignment], {nullable:true})
    assignments?: Array<CspScheduleAssignment>;

    @Field(() => CspScheduleShiftTemplateCount, {nullable:false})
    _count?: CspScheduleShiftTemplateCount;
}
