import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationMemberListRelationFilter } from '../defined-organization-member/defined-organization-member-list-relation-filter.input';
import { DefinedClientListRelationFilter } from '../defined-client/defined-client-list-relation-filter.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedNullableRelationFilter } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-nullable-relation-filter.input';

@InputType()
export class DefinedOrganizationWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    slug?: string;

    @Field(() => [DefinedOrganizationWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationWhereInput>;

    @Field(() => [DefinedOrganizationWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationWhereInput>;

    @Field(() => [DefinedOrganizationWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    legalName?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    website?: StringNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationMemberListRelationFilter, {nullable:true})
    members?: DefinedOrganizationMemberListRelationFilter;

    @Field(() => DefinedClientListRelationFilter, {nullable:true})
    @Type(() => DefinedClientListRelationFilter)
    clients?: DefinedClientListRelationFilter;

    @Field(() => DefinedOrganizationInstagramFeedNullableRelationFilter, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedNullableRelationFilter;
}
