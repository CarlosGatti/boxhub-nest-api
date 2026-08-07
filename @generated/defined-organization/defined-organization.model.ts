import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { DefinedOrganizationMember } from '../defined-organization-member/defined-organization-member.model';
import { DefinedClient } from '../defined-client/defined-client.model';
import { DefinedOrganizationInstagramFeed } from '../defined-organization-instagram-feed/defined-organization-instagram-feed.model';
import { DefinedOrganizationCount } from './defined-organization-count.output';

@ObjectType()
export class DefinedOrganization {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:true})
    legalName!: string | null;

    @Field(() => String, {nullable:true})
    website!: string | null;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => [DefinedOrganizationMember], {nullable:true})
    members?: Array<DefinedOrganizationMember>;

    @Field(() => [DefinedClient], {nullable:true})
    clients?: Array<DefinedClient>;

    @Field(() => DefinedOrganizationInstagramFeed, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeed | null;

    @Field(() => DefinedOrganizationCount, {nullable:false})
    _count?: DefinedOrganizationCount;
}
