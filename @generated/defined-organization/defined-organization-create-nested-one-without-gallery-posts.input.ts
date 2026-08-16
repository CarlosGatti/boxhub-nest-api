import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutGalleryPostsInput } from './defined-organization-create-without-gallery-posts.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutGalleryPostsInput } from './defined-organization-create-or-connect-without-gallery-posts.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutGalleryPostsInput {

    @Field(() => DefinedOrganizationCreateWithoutGalleryPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutGalleryPostsInput)
    create?: DefinedOrganizationCreateWithoutGalleryPostsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutGalleryPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutGalleryPostsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutGalleryPostsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
