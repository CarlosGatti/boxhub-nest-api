import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagWhereInput } from './defined-organization-gallery-post-tag-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostTagOrderByWithRelationInput } from './defined-organization-gallery-post-tag-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostTagWhereUniqueInput } from './defined-organization-gallery-post-tag-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostTagScalarFieldEnum } from './defined-organization-gallery-post-tag-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationGalleryPostTagOrThrowArgs {

    @Field(() => DefinedOrganizationGalleryPostTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostTagWhereInput)
    where?: DefinedOrganizationGalleryPostTagWhereInput;

    @Field(() => [DefinedOrganizationGalleryPostTagOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryPostTagOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationGalleryPostTagWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationGalleryPostTagWhereUniqueInput, 'galleryPostId_galleryTagId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationGalleryPostTagScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationGalleryPostTagScalarFieldEnum>;
}
