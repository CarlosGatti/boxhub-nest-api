import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumSocialMediaTypeWithAggregatesFilter } from '../prisma/enum-social-media-type-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class DefinedInstagramMediaScalarWhereWithAggregatesInput {

    @Field(() => [DefinedInstagramMediaScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DefinedInstagramMediaScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedInstagramMediaScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DefinedInstagramMediaScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedInstagramMediaScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DefinedInstagramMediaScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    instagramIntegrationId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    instagramMediaId?: StringWithAggregatesFilter;

    @Field(() => EnumSocialMediaTypeWithAggregatesFilter, {nullable:true})
    mediaType?: EnumSocialMediaTypeWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    mediaUrl?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    thumbnailUrl?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    permalink?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    caption?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    instagramCreatedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
