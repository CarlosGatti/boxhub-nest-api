import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayPrivacyMode } from './csp-display-privacy-mode.enum';

@InputType()
export class EnumCspDisplayPrivacyModeFieldUpdateOperationsInput {

    @Field(() => CspDisplayPrivacyMode, {nullable:true})
    set?: keyof typeof CspDisplayPrivacyMode;
}
