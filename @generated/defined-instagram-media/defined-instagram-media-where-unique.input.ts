import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramMediaInstagramIntegrationIdInstagramMediaIdCompoundUniqueInput } from './defined-instagram-media-instagram-integration-id-instagram-media-id-compound-unique.input';
import { DefinedInstagramMediaWhereInput } from './defined-instagram-media-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumSocialMediaTypeFilter } from '../prisma/enum-social-media-type-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedInstagramIntegrationRelationFilter } from '../defined-instagram-integration/defined-instagram-integration-relation-filter.input';

@InputType()
export class DefinedInstagramMediaWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => DefinedInstagramMediaInstagramIntegrationIdInstagramMediaIdCompoundUniqueInput, {nullable:true})
    instagramIntegrationId_instagramMediaId?: DefinedInstagramMediaInstagramIntegrationIdInstagramMediaIdCompoundUniqueInput;

    @Field(() => [DefinedInstagramMediaWhereInput], {nullable:true})
    AND?: Array<DefinedInstagramMediaWhereInput>;

    @Field(() => [DefinedInstagramMediaWhereInput], {nullable:true})
    OR?: Array<DefinedInstagramMediaWhereInput>;

    @Field(() => [DefinedInstagramMediaWhereInput], {nullable:true})
    NOT?: Array<DefinedInstagramMediaWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    instagramIntegrationId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    instagramMediaId?: StringFilter;

    @Field(() => EnumSocialMediaTypeFilter, {nullable:true})
    mediaType?: EnumSocialMediaTypeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    mediaUrl?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    thumbnailUrl?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    permalink?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    caption?: StringNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    instagramCreatedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedInstagramIntegrationRelationFilter, {nullable:true})
    integration?: DefinedInstagramIntegrationRelationFilter;
}
