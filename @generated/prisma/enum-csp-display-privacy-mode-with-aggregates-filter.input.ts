import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayPrivacyMode } from './csp-display-privacy-mode.enum';
import { NestedEnumCspDisplayPrivacyModeWithAggregatesFilter } from './nested-enum-csp-display-privacy-mode-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspDisplayPrivacyModeFilter } from './nested-enum-csp-display-privacy-mode-filter.input';

@InputType()
export class EnumCspDisplayPrivacyModeWithAggregatesFilter {

    @Field(() => CspDisplayPrivacyMode, {nullable:true})
    equals?: keyof typeof CspDisplayPrivacyMode;

    @Field(() => [CspDisplayPrivacyMode], {nullable:true})
    in?: Array<keyof typeof CspDisplayPrivacyMode>;

    @Field(() => [CspDisplayPrivacyMode], {nullable:true})
    notIn?: Array<keyof typeof CspDisplayPrivacyMode>;

    @Field(() => NestedEnumCspDisplayPrivacyModeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspDisplayPrivacyModeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspDisplayPrivacyModeFilter, {nullable:true})
    _min?: NestedEnumCspDisplayPrivacyModeFilter;

    @Field(() => NestedEnumCspDisplayPrivacyModeFilter, {nullable:true})
    _max?: NestedEnumCspDisplayPrivacyModeFilter;
}
