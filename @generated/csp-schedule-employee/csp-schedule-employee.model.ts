import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';
import { CspScheduleTeam } from '../csp-schedule-team/csp-schedule-team.model';
import { CspScheduleUnitMember } from '../csp-schedule-unit-member/csp-schedule-unit-member.model';
import { CspScheduleAssignment } from '../csp-schedule-assignment/csp-schedule-assignment.model';
import { CspScheduleReplacement } from '../csp-schedule-replacement/csp-schedule-replacement.model';
import { CspScheduleEmployeeCount } from './csp-schedule-employee-count.output';

@ObjectType()
export class CspScheduleEmployee {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    employeeNumber!: string;

    @Field(() => String, {nullable:true})
    badgeId!: string | null;

    @Field(() => String, {nullable:true})
    positionCode!: string | null;

    @Field(() => String, {nullable:false})
    displayName!: string;

    @Field(() => String, {nullable:true})
    teamId!: string | null;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;

    @Field(() => CspScheduleTeam, {nullable:true})
    team?: CspScheduleTeam | null;

    @Field(() => CspScheduleUnitMember, {nullable:true})
    member?: CspScheduleUnitMember | null;

    @Field(() => [CspScheduleAssignment], {nullable:true})
    assignments?: Array<CspScheduleAssignment>;

    @Field(() => [CspScheduleReplacement], {nullable:true})
    replacementsAsCover?: Array<CspScheduleReplacement>;

    @Field(() => CspScheduleEmployeeCount, {nullable:false})
    _count?: CspScheduleEmployeeCount;
}
