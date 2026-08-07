import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { EnumDefinedOrganizationRoleFieldUpdateOperationsInput } from '../prisma/enum-defined-organization-role-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';

@InputType()
export class DefinedOrganizationMemberUpdateManyMutationInput {

    @Field(() => EnumDefinedOrganizationRoleFieldUpdateOperationsInput, {nullable:true})
    role?: EnumDefinedOrganizationRoleFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;
}
