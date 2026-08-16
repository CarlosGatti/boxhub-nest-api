import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateInput } from './defined-organization-gallery-media-create.input';
import { DefinedOrganizationGalleryMediaUpdateInput } from './defined-organization-gallery-media-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationGalleryMediaArgs {

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;

    @Field(() => DefinedOrganizationGalleryMediaCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaCreateInput)
    create!: DefinedOrganizationGalleryMediaCreateInput;

    @Field(() => DefinedOrganizationGalleryMediaUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaUpdateInput)
    update!: DefinedOrganizationGalleryMediaUpdateInput;
}
