import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayPrivacyMode } from './csp-display-privacy-mode.enum';

@InputType()
export class NestedEnumCspDisplayPrivacyModeFilter {

    @Field(() => CspDisplayPrivacyMode, {nullable:true})
    equals?: keyof typeof CspDisplayPrivacyMode;

    @Field(() => [CspDisplayPrivacyMode], {nullable:true})
    in?: Array<keyof typeof CspDisplayPrivacyMode>;

    @Field(() => [CspDisplayPrivacyMode], {nullable:true})
    notIn?: Array<keyof typeof CspDisplayPrivacyMode>;

    @Field(() => NestedEnumCspDisplayPrivacyModeFilter, {nullable:true})
    not?: NestedEnumCspDisplayPrivacyModeFilter;
}
