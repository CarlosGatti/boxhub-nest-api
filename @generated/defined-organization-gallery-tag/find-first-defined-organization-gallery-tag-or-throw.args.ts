import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagWhereInput } from './defined-organization-gallery-tag-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagOrderByWithRelationInput } from './defined-organization-gallery-tag-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagScalarFieldEnum } from './defined-organization-gallery-tag-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationGalleryTagOrThrowArgs {

    @Field(() => DefinedOrganizationGalleryTagWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereInput)
    where?: DefinedOrganizationGalleryTagWhereInput;

    @Field(() => [DefinedOrganizationGalleryTagOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryTagOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationGalleryTagWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationGalleryTagScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationGalleryTagScalarFieldEnum>;
}
