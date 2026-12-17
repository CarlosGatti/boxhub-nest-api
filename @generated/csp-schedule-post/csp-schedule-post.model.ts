import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';
import { CspCoverageRule } from '../csp-coverage-rule/csp-coverage-rule.model';
import { CspScheduleAssignment } from '../csp-schedule-assignment/csp-schedule-assignment.model';
import { CspSchedulePostCount } from './csp-schedule-post-count.output';

@ObjectType()
export class CspSchedulePost {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;

    @Field(() => [CspCoverageRule], {nullable:true})
    coverageRules?: Array<CspCoverageRule>;

    @Field(() => [CspScheduleAssignment], {nullable:true})
    assignments?: Array<CspScheduleAssignment>;

    @Field(() => CspSchedulePostCount, {nullable:false})
    _count?: CspSchedulePostCount;
}
