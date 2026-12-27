import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDisplayTheme } from '../prisma/csp-display-theme.enum';
import { Int } from '@nestjs/graphql';
import { CspDisplayPrivacyMode } from '../prisma/csp-display-privacy-mode.enum';
import { CspDisplayProfileCountAggregate } from './csp-display-profile-count-aggregate.output';
import { CspDisplayProfileAvgAggregate } from './csp-display-profile-avg-aggregate.output';
import { CspDisplayProfileSumAggregate } from './csp-display-profile-sum-aggregate.output';
import { CspDisplayProfileMinAggregate } from './csp-display-profile-min-aggregate.output';
import { CspDisplayProfileMaxAggregate } from './csp-display-profile-max-aggregate.output';

@ObjectType()
export class CspDisplayProfileGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => CspDisplayTheme, {nullable:false})
    theme!: keyof typeof CspDisplayTheme;

    @Field(() => String, {nullable:false})
    timezone!: string;

    @Field(() => Int, {nullable:false})
    refreshSeconds!: number;

    @Field(() => CspDisplayPrivacyMode, {nullable:false})
    privacyMode!: keyof typeof CspDisplayPrivacyMode;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CspDisplayProfileCountAggregate, {nullable:true})
    _count?: CspDisplayProfileCountAggregate;

    @Field(() => CspDisplayProfileAvgAggregate, {nullable:true})
    _avg?: CspDisplayProfileAvgAggregate;

    @Field(() => CspDisplayProfileSumAggregate, {nullable:true})
    _sum?: CspDisplayProfileSumAggregate;

    @Field(() => CspDisplayProfileMinAggregate, {nullable:true})
    _min?: CspDisplayProfileMinAggregate;

    @Field(() => CspDisplayProfileMaxAggregate, {nullable:true})
    _max?: CspDisplayProfileMaxAggregate;
}
