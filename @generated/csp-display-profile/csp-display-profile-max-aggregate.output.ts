import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDisplayTheme } from '../prisma/csp-display-theme.enum';
import { Int } from '@nestjs/graphql';
import { CspDisplayPrivacyMode } from '../prisma/csp-display-privacy-mode.enum';

@ObjectType()
export class CspDisplayProfileMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    facilityId?: string;

    @Field(() => String, {nullable:true})
    code?: string;

    @Field(() => String, {nullable:true})
    name?: string;

    @Field(() => CspDisplayTheme, {nullable:true})
    theme?: keyof typeof CspDisplayTheme;

    @Field(() => String, {nullable:true})
    timezone?: string;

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
