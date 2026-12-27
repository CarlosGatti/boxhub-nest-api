import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspFacilityRoleFieldUpdateOperationsInput } from '../prisma/enum-csp-facility-role-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { UserUpdateOneRequiredWithoutCspFacilityMembershipsNestedInput } from '../user/user-update-one-required-without-csp-facility-memberships-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class CspFacilityMemberUpdateWithoutFacilityInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspFacilityRoleFieldUpdateOperationsInput, {nullable:true})
    role?: EnumCspFacilityRoleFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => UserUpdateOneRequiredWithoutCspFacilityMembershipsNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutCspFacilityMembershipsNestedInput)
    user?: UserUpdateOneRequiredWithoutCspFacilityMembershipsNestedInput;
}
