import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DefinedOrganizationGalleryMediaScalarWhereInput {

    @Field(() => [DefinedOrganizationGalleryMediaScalarWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryMediaScalarWhereInput>;

    @Field(() => [DefinedOrganizationGalleryMediaScalarWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryMediaScalarWhereInput>;

    @Field(() => [DefinedOrganizationGalleryMediaScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryMediaScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    galleryPostId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    position?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    kind?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    alt?: StringNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    width?: IntNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    height?: IntNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    bytes?: IntNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    mime?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    storageKey?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    url?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    thumbUrl?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;
}
