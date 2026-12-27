import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayTheme } from '../prisma/csp-display-theme.enum';
import { Int } from '@nestjs/graphql';
import { CspDisplayPrivacyMode } from '../prisma/csp-display-privacy-mode.enum';

@InputType()
export class CspDisplayProfileUncheckedCreateWithoutSessionsInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => CspDisplayTheme, {nullable:true})
    theme?: keyof typeof CspDisplayTheme;

    @Field(() => String, {nullable:false})
    timezone!: string;

    @Field(() => Int, {nullable:true})
    refreshSeconds?: number;

    @Field(() => CspDisplayPrivacyMode, {nullable:true})
    privacyMode?: keyof typeof CspDisplayPrivacyMode;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
