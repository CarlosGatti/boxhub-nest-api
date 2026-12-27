import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspDisplayProfile } from '../csp-display-profile/csp-display-profile.model';

@ObjectType()
export class CspDisplaySession {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    profileId!: string;

    @Field(() => String, {nullable:false})
    tokenHash!: string;

    @Field(() => Date, {nullable:false})
    expiresAt!: Date;

    @Field(() => Date, {nullable:true})
    revokedAt!: Date | null;

    @Field(() => Date, {nullable:true})
    lastSyncAt!: Date | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => CspDisplayProfile, {nullable:false})
    profile?: CspDisplayProfile;
}
