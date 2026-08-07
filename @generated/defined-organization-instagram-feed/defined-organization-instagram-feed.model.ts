import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';
import { DefinedOrganizationInstagramItem } from '../defined-organization-instagram-item/defined-organization-instagram-item.model';
import { DefinedOrganizationInstagramFeedCount } from './defined-organization-instagram-feed-count.output';

@ObjectType()
export class DefinedOrganizationInstagramFeed {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    homepageEnabled!: boolean;

    @Field(() => Int, {nullable:false,defaultValue:6})
    homepageLimit!: number;

    @Field(() => String, {nullable:true})
    username!: string | null;

    @Field(() => String, {nullable:true})
    profileUrl!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;

    @Field(() => [DefinedOrganizationInstagramItem], {nullable:true})
    items?: Array<DefinedOrganizationInstagramItem>;

    @Field(() => DefinedOrganizationInstagramFeedCount, {nullable:false})
    _count?: DefinedOrganizationInstagramFeedCount;
}
