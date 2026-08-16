import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaWhereInput } from './defined-organization-gallery-media-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaOrderByWithRelationInput } from './defined-organization-gallery-media-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaScalarFieldEnum } from './defined-organization-gallery-media-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationGalleryMediaOrThrowArgs {

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereInput)
    where?: DefinedOrganizationGalleryMediaWhereInput;

    @Field(() => [DefinedOrganizationGalleryMediaOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryMediaOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationGalleryMediaWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationGalleryMediaScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationGalleryMediaScalarFieldEnum>;
}
