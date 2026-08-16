import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostUpdateInput } from './defined-organization-gallery-post-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationGalleryPostArgs {

    @Field(() => DefinedOrganizationGalleryPostUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateInput)
    data!: DefinedOrganizationGalleryPostUpdateInput;

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;
}
