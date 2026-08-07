import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';
import { User } from '../user/user.model';
import { DefinedInstagramMedia } from '../defined-instagram-media/defined-instagram-media.model';
import { DefinedInstagramIntegrationCount } from './defined-instagram-integration-count.output';

@ObjectType()
export class DefinedInstagramIntegration {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    instagramUserId!: string;

    @Field(() => String, {nullable:true})
    username!: string | null;

    @Field(() => String, {nullable:true})
    profileUrl!: string | null;

    @Field(() => String, {nullable:false})
    accessTokenEncrypted!: string;

    @Field(() => Date, {nullable:true})
    tokenExpiresAt!: Date | null;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    enabled!: boolean;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    homepageEnabled!: boolean;

    @Field(() => Int, {nullable:false,defaultValue:6})
    homepageLimit!: number;

    @Field(() => Date, {nullable:true})
    lastSyncAt!: Date | null;

    @Field(() => Date, {nullable:false})
    connectedAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => Int, {nullable:true})
    connectedByUserId!: number | null;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;

    @Field(() => User, {nullable:true})
    connectedBy?: User | null;

    @Field(() => [DefinedInstagramMedia], {nullable:true})
    media?: Array<DefinedInstagramMedia>;

    @Field(() => DefinedInstagramIntegrationCount, {nullable:false})
    _count?: DefinedInstagramIntegrationCount;
}
