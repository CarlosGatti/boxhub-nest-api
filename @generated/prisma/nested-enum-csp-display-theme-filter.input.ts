import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayTheme } from './csp-display-theme.enum';

@InputType()
export class NestedEnumCspDisplayThemeFilter {

    @Field(() => CspDisplayTheme, {nullable:true})
    equals?: keyof typeof CspDisplayTheme;

    @Field(() => [CspDisplayTheme], {nullable:true})
    in?: Array<keyof typeof CspDisplayTheme>;

    @Field(() => [CspDisplayTheme], {nullable:true})
    notIn?: Array<keyof typeof CspDisplayTheme>;

    @Field(() => NestedEnumCspDisplayThemeFilter, {nullable:true})
    not?: NestedEnumCspDisplayThemeFilter;
}
