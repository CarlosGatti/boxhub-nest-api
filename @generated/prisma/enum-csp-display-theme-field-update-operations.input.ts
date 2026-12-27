import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayTheme } from './csp-display-theme.enum';

@InputType()
export class EnumCspDisplayThemeFieldUpdateOperationsInput {

    @Field(() => CspDisplayTheme, {nullable:true})
    set?: keyof typeof CspDisplayTheme;
}
