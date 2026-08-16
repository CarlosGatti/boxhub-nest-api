import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDefinedOrganizationGalleryTagOrThrowArgs {

    @Field(() => DefinedOrganizationGalleryTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>;
}
