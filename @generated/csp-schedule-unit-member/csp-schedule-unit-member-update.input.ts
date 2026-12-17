import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspScheduleUnitRoleFieldUpdateOperationsInput } from '../prisma/enum-csp-schedule-unit-role-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspScheduleUnitUpdateOneRequiredWithoutMembersNestedInput } from '../csp-schedule-unit/csp-schedule-unit-update-one-required-without-members-nested.input';
import { UserUpdateOneRequiredWithoutCspScheduleUnitMembershipsNestedInput } from '../user/user-update-one-required-without-csp-schedule-unit-memberships-nested.input';
import { Type } from 'class-transformer';
import { CspScheduleEmployeeUpdateOneWithoutMemberNestedInput } from '../csp-schedule-employee/csp-schedule-employee-update-one-without-member-nested.input';

@InputType()
export class CspScheduleUnitMemberUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspScheduleUnitRoleFieldUpdateOperationsInput, {nullable:true})
    role?: EnumCspScheduleUnitRoleFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspScheduleUnitUpdateOneRequiredWithoutMembersNestedInput, {nullable:true})
    unit?: CspScheduleUnitUpdateOneRequiredWithoutMembersNestedInput;

    @Field(() => UserUpdateOneRequiredWithoutCspScheduleUnitMembershipsNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspScheduleUnitMembershipsNestedInput)
    user?: UserUpdateOneRequiredWithoutCspScheduleUnitMembershipsNestedInput;

    @Field(() => CspScheduleEmployeeUpdateOneWithoutMemberNestedInput, {nullable:true})
    employee?: CspScheduleEmployeeUpdateOneWithoutMemberNestedInput;
}
