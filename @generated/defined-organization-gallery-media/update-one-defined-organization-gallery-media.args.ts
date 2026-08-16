import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaUpdateInput } from './defined-organization-gallery-media-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationGalleryMediaArgs {

    @Field(() => DefinedOrganizationGalleryMediaUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaUpdateInput)
    data!: DefinedOrganizationGalleryMediaUpdateInput;

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;
}
