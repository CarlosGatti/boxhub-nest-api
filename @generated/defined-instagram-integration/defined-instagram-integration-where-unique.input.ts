import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { UserNullableRelationFilter } from '../user/user-nullable-relation-filter.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaListRelationFilter } from '../defined-instagram-media/defined-instagram-media-list-relation-filter.input';

@InputType()
export class DefinedInstagramIntegrationWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => [DefinedInstagramIntegrationWhereInput], {nullable:true})
    AND?: Array<DefinedInstagramIntegrationWhereInput>;

    @Field(() => [DefinedInstagramIntegrationWhereInput], {nullable:true})
    OR?: Array<DefinedInstagramIntegrationWhereInput>;

    @Field(() => [DefinedInstagramIntegrationWhereInput], {nullable:true})
    NOT?: Array<DefinedInstagramIntegrationWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    instagramUserId?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    username?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    profileUrl?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    accessTokenEncrypted?: StringFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    tokenExpiresAt?: DateTimeNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    enabled?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    homepageEnabled?: BoolFilter;

    @Field(() => IntFilter, {nullable:true})
    homepageLimit?: IntFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    lastSyncAt?: DateTimeNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    connectedAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    connectedByUserId?: IntNullableFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;

    @Field(() => UserNullableRelationFilter, {nullable:true})
    @Type(() => UserNullableRelationFilter)
    connectedBy?: UserNullableRelationFilter;

    @Field(() => DefinedInstagramMediaListRelationFilter, {nullable:true})
    media?: DefinedInstagramMediaListRelationFilter;
}
