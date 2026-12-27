import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspFacilityRoleFieldUpdateOperationsInput } from '../prisma/enum-csp-facility-role-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspOperationsFacilityUpdateOneRequiredWithoutMembersNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-members-nested.input';

@InputType()
export class CspFacilityMemberUpdateWithoutUserInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspFacilityRoleFieldUpdateOperationsInput, {nullable:true})
    role?: EnumCspFacilityRoleFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutMembersNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutMembersNestedInput;
}
