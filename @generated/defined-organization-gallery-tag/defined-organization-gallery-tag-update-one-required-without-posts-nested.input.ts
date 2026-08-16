import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryTagCreateWithoutPostsInput } from './defined-organization-gallery-tag-create-without-posts.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryTagCreateOrConnectWithoutPostsInput } from './defined-organization-gallery-tag-create-or-connect-without-posts.input';
import { DefinedOrganizationGalleryTagUpsertWithoutPostsInput } from './defined-organization-gallery-tag-upsert-without-posts.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryTagWhereUniqueInput } from './defined-organization-gallery-tag-where-unique.input';
import { DefinedOrganizationGalleryTagUpdateToOneWithWhereWithoutPostsInput } from './defined-organization-gallery-tag-update-to-one-with-where-without-posts.input';

@InputType()
export class DefinedOrganizationGalleryTagUpdateOneRequiredWithoutPostsNestedInput {

    @Field(() => DefinedOrganizationGalleryTagCreateWithoutPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagCreateWithoutPostsInput)
    create?: DefinedOrganizationGalleryTagCreateWithoutPostsInput;

    @Field(() => DefinedOrganizationGalleryTagCreateOrConnectWithoutPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagCreateOrConnectWithoutPostsInput)
    connectOrCreate?: DefinedOrganizationGalleryTagCreateOrConnectWithoutPostsInput;

    @Field(() => DefinedOrganizationGalleryTagUpsertWithoutPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagUpsertWithoutPostsInput)
    upsert?: DefinedOrganizationGalleryTagUpsertWithoutPostsInput;

    @Field(() => DefinedOrganizationGalleryTagWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationGalleryTagWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => DefinedOrganizationGalleryTagUpdateToOneWithWhereWithoutPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryTagUpdateToOneWithWhereWithoutPostsInput)
    update?: DefinedOrganizationGalleryTagUpdateToOneWithWhereWithoutPostsInput;
}
