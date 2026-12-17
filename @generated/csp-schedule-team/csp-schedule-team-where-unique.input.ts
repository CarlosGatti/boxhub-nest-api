import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleTeamUnitIdCodeCompoundUniqueInput } from './csp-schedule-team-unit-id-code-compound-unique.input';
import { CspScheduleTeamWhereInput } from './csp-schedule-team-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';
import { CspScheduleEmployeeListRelationFilter } from '../csp-schedule-employee/csp-schedule-employee-list-relation-filter.input';

@InputType()
export class CspScheduleTeamWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspScheduleTeamUnitIdCodeCompoundUniqueInput, {nullable:true})
    unitId_code?: CspScheduleTeamUnitIdCodeCompoundUniqueInput;

    @Field(() => [CspScheduleTeamWhereInput], {nullable:true})
    AND?: Array<CspScheduleTeamWhereInput>;

    @Field(() => [CspScheduleTeamWhereInput], {nullable:true})
    OR?: Array<CspScheduleTeamWhereInput>;

    @Field(() => [CspScheduleTeamWhereInput], {nullable:true})
    NOT?: Array<CspScheduleTeamWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;

    @Field(() => CspScheduleEmployeeListRelationFilter, {nullable:true})
    employees?: CspScheduleEmployeeListRelationFilter;
}
