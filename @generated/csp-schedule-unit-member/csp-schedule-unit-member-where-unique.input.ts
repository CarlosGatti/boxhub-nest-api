import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberUnitIdUserIdCompoundUniqueInput } from './csp-schedule-unit-member-unit-id-user-id-compound-unique.input';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspScheduleUnitRoleFilter } from '../prisma/enum-csp-schedule-unit-role-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeNullableRelationFilter } from '../csp-schedule-employee/csp-schedule-employee-nullable-relation-filter.input';

@InputType()
export class CspScheduleUnitMemberWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    employeeId?: string;

    @Field(() => CspScheduleUnitMemberUnitIdUserIdCompoundUniqueInput, {nullable:true})
    unitId_userId?: CspScheduleUnitMemberUnitIdUserIdCompoundUniqueInput;

    @Field(() => [CspScheduleUnitMemberWhereInput], {nullable:true})
    AND?: Array<CspScheduleUnitMemberWhereInput>;

    @Field(() => [CspScheduleUnitMemberWhereInput], {nullable:true})
    OR?: Array<CspScheduleUnitMemberWhereInput>;

    @Field(() => [CspScheduleUnitMemberWhereInput], {nullable:true})
    NOT?: Array<CspScheduleUnitMemberWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    userId?: IntFilter;

    @Field(() => EnumCspScheduleUnitRoleFilter, {nullable:true})
    role?: EnumCspScheduleUnitRoleFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    user?: UserRelationFilter;

    @Field(() => CspScheduleEmployeeNullableRelationFilter, {nullable:true})
    employee?: CspScheduleEmployeeNullableRelationFilter;
}
