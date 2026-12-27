import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { CspDeescalationRequestUpdateOneRequiredWithoutHandoffLinksNestedInput } from '../csp-deescalation-request/csp-deescalation-request-update-one-required-without-handoff-links-nested.input';

@InputType()
export class CspShiftHandoffRequestUpdateWithoutHandoffInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => CspDeescalationRequestUpdateOneRequiredWithoutHandoffLinksNestedInput, {nullable:true})
    request?: CspDeescalationRequestUpdateOneRequiredWithoutHandoffLinksNestedInput;
}
