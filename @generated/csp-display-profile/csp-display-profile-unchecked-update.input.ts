import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCspDisplayThemeFieldUpdateOperationsInput } from '../prisma/enum-csp-display-theme-field-update-operations.input';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { EnumCspDisplayPrivacyModeFieldUpdateOperationsInput } from '../prisma/enum-csp-display-privacy-mode-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { CspDisplaySessionUncheckedUpdateManyWithoutProfileNestedInput } from '../csp-display-session/csp-display-session-unchecked-update-many-without-profile-nested.input';

@InputType()
export class CspDisplayProfileUncheckedUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    facilityId?: StringFieldUpdateOperationsInput;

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

    @Field(() => CspDisplaySessionUncheckedUpdateManyWithoutProfileNestedInput, {nullable:true})
    sessions?: CspDisplaySessionUncheckedUpdateManyWithoutProfileNestedInput;
}
