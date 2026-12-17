import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';
import { CspScheduleEmployee } from '../csp-schedule-employee/csp-schedule-employee.model';
import { CspScheduleTeamCount } from './csp-schedule-team-count.output';

@ObjectType()
export class CspScheduleTeam {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:false,defaultValue:0})
    sortOrder!: number;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;

    @Field(() => [CspScheduleEmployee], {nullable:true})
    employees?: Array<CspScheduleEmployee>;

    @Field(() => CspScheduleTeamCount, {nullable:false})
    _count?: CspScheduleTeamCount;
}
