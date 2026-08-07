import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { EnumDefinedOrganizationRoleFieldUpdateOperationsInput } from '../prisma/enum-defined-organization-role-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { UserUpdateOneRequiredWithoutDefinedOrganizationMembershipsNestedInput } from '../user/user-update-one-required-without-defined-organization-memberships-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationMemberUpdateWithoutOrganizationInput {

    @Field(() => EnumDefinedOrganizationRoleFieldUpdateOperationsInput, {nullable:true})
    role?: EnumDefinedOrganizationRoleFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => UserUpdateOneRequiredWithoutDefinedOrganizationMembershipsNestedInput, {nullable:true})
    @Type(() => UserUpdateOneRequiredWithoutDefinedOrganizationMembershipsNestedInput)
    user?: UserUpdateOneRequiredWithoutDefinedOrganizationMembershipsNestedInput;
}
