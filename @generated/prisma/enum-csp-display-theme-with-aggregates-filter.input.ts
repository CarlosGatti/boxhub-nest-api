import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayTheme } from './csp-display-theme.enum';
import { NestedEnumCspDisplayThemeWithAggregatesFilter } from './nested-enum-csp-display-theme-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspDisplayThemeFilter } from './nested-enum-csp-display-theme-filter.input';

@InputType()
export class EnumCspDisplayThemeWithAggregatesFilter {

    @Field(() => CspDisplayTheme, {nullable:true})
    equals?: keyof typeof CspDisplayTheme;

    @Field(() => [CspDisplayTheme], {nullable:true})
    in?: Array<keyof typeof CspDisplayTheme>;

    @Field(() => [CspDisplayTheme], {nullable:true})
    notIn?: Array<keyof typeof CspDisplayTheme>;

    @Field(() => NestedEnumCspDisplayThemeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspDisplayThemeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspDisplayThemeFilter, {nullable:true})
    _min?: NestedEnumCspDisplayThemeFilter;

    @Field(() => NestedEnumCspDisplayThemeFilter, {nullable:true})
    _max?: NestedEnumCspDisplayThemeFilter;
}
