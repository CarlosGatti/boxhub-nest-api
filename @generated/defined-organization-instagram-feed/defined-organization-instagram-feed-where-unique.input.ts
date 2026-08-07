import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { DefinedOrganizationInstagramItemListRelationFilter } from '../defined-organization-instagram-item/defined-organization-instagram-item-list-relation-filter.input';

@InputType()
export class DefinedOrganizationInstagramFeedWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => [DefinedOrganizationInstagramFeedWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationInstagramFeedWhereInput>;

    @Field(() => [DefinedOrganizationInstagramFeedWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationInstagramFeedWhereInput>;

    @Field(() => [DefinedOrganizationInstagramFeedWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationInstagramFeedWhereInput>;

    @Field(() => BoolFilter, {nullable:true})
    homepageEnabled?: BoolFilter;

    @Field(() => IntFilter, {nullable:true})
    homepageLimit?: IntFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    username?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    profileUrl?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;

    @Field(() => DefinedOrganizationInstagramItemListRelationFilter, {nullable:true})
    items?: DefinedOrganizationInstagramItemListRelationFilter;
}
