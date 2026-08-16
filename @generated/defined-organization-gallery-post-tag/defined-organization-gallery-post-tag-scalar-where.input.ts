import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';

@InputType()
export class DefinedOrganizationGalleryPostTagScalarWhereInput {

    @Field(() => [DefinedOrganizationGalleryPostTagScalarWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationGalleryPostTagScalarWhereInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagScalarWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationGalleryPostTagScalarWhereInput>;

    @Field(() => [DefinedOrganizationGalleryPostTagScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationGalleryPostTagScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    galleryPostId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    galleryTagId?: StringFilter;
}
