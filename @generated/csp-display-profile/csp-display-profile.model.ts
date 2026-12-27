import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspDisplayTheme } from '../prisma/csp-display-theme.enum';
import { Int } from '@nestjs/graphql';
import { CspDisplayPrivacyMode } from '../prisma/csp-display-privacy-mode.enum';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { CspDisplaySession } from '../csp-display-session/csp-display-session.model';
import { CspDisplayProfileCount } from './csp-display-profile-count.output';

@ObjectType()
export class CspDisplayProfile {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => CspDisplayTheme, {nullable:false,defaultValue:'DARK'})
    theme!: keyof typeof CspDisplayTheme;

    @Field(() => String, {nullable:false})
    timezone!: string;

    @Field(() => Int, {nullable:false,defaultValue:30})
    refreshSeconds!: number;

    @Field(() => CspDisplayPrivacyMode, {nullable:false,defaultValue:'AGGREGATE_ONLY'})
    privacyMode!: keyof typeof CspDisplayPrivacyMode;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => [CspDisplaySession], {nullable:true})
    sessions?: Array<CspDisplaySession>;

    @Field(() => CspDisplayProfileCount, {nullable:false})
    _count?: CspDisplayProfileCount;
}
