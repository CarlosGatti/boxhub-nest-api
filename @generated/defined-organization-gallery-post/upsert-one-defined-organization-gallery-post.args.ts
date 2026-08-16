import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateInput } from './defined-organization-gallery-post-create.input';
import { DefinedOrganizationGalleryPostUpdateInput } from './defined-organization-gallery-post-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationGalleryPostArgs {

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateInput)
    create!: DefinedOrganizationGalleryPostCreateInput;

    @Field(() => DefinedOrganizationGalleryPostUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateInput)
    update!: DefinedOrganizationGalleryPostUpdateInput;
}
