import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDefinedOrganizationGalleryMediaOrThrowArgs {

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;
}
