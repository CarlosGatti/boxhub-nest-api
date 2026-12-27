import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspDisplayThemeFieldUpdateOperationsInput } from '../prisma/enum-csp-display-theme-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { EnumCspDisplayPrivacyModeFieldUpdateOperationsInput } from '../prisma/enum-csp-display-privacy-mode-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspOperationsFacilityUpdateOneRequiredWithoutDisplayProfilesNestedInput } from '../csp-operations-facility/csp-operations-facility-update-one-required-without-display-profiles-nested.input';
import { CspDisplaySessionUpdateManyWithoutProfileNestedInput } from '../csp-display-session/csp-display-session-update-many-without-profile-nested.input';

@InputType()
export class CspDisplayProfileUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    code?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => EnumCspDisplayThemeFieldUpdateOperationsInput, {nullable:true})
    theme?: EnumCspDisplayThemeFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    timezone?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    refreshSeconds?: IntFieldUpdateOperationsInput;

    @Field(() => EnumCspDisplayPrivacyModeFieldUpdateOperationsInput, {nullable:true})
    privacyMode?: EnumCspDisplayPrivacyModeFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    active?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => CspOperationsFacilityUpdateOneRequiredWithoutDisplayProfilesNestedInput, {nullable:true})
    facility?: CspOperationsFacilityUpdateOneRequiredWithoutDisplayProfilesNestedInput;

    @Field(() => CspDisplaySessionUpdateManyWithoutProfileNestedInput, {nullable:true})
    sessions?: CspDisplaySessionUpdateManyWithoutProfileNestedInput;
}
