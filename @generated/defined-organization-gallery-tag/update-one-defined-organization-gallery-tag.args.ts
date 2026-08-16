import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagUpdateInput } from './defined-organization-gallery-tag-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationGalleryTagArgs {

    @Field(() => DefinedOrganizationGalleryTagUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagUpdateInput)
    data!: DefinedOrganizationGalleryTagUpdateInput;

    @Field(() => DefinedOrganizationGalleryTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>;
}
