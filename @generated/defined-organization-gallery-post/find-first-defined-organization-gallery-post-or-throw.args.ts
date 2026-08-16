import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostOrderByWithRelationInput } from './defined-organization-gallery-post-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostScalarFieldEnum } from './defined-organization-gallery-post-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationGalleryPostOrThrowArgs {

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => [DefinedOrganizationGalleryPostOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationGalleryPostOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationGalleryPostScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationGalleryPostScalarFieldEnum>;
}
