import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagCreateWithoutPostsInput } from './defined-organization-gallery-tag-create-without-posts.input';

@InputType()
export class DefinedOrganizationGalleryTagCreateOrConnectWithoutPostsInput {

    @Field(() => DefinedOrganizationGalleryTagWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => DefinedOrganizationGalleryTagCreateWithoutPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryTagCreateWithoutPostsInput)
    create!: DefinedOrganizationGalleryTagCreateWithoutPostsInput;
}
