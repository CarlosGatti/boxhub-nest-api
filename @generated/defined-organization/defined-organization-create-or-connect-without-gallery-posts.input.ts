import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutGalleryPostsInput } from './defined-organization-create-without-gallery-posts.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutGalleryPostsInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutGalleryPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutGalleryPostsInput)
    create!: DefinedOrganizationCreateWithoutGalleryPostsInput;
}
