import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumSocialMediaTypeFilter } from '../prisma/enum-social-media-type-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DefinedInstagramMediaScalarWhereInput {

    @Field(() => [DefinedInstagramMediaScalarWhereInput], {nullable:true})
    AND?: Array<DefinedInstagramMediaScalarWhereInput>;

    @Field(() => [DefinedInstagramMediaScalarWhereInput], {nullable:true})
    OR?: Array<DefinedInstagramMediaScalarWhereInput>;

    @Field(() => [DefinedInstagramMediaScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedInstagramMediaScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}
