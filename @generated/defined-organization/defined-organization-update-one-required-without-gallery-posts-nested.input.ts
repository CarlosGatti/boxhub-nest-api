import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutGalleryPostsInput } from './defined-organization-create-without-gallery-posts.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutGalleryPostsInput } from './defined-organization-create-or-connect-without-gallery-posts.input';
import { DefinedOrganizationUpsertWithoutGalleryPostsInput } from './defined-organization-upsert-without-gallery-posts.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { DefinedOrganizationUpdateToOneWithWhereWithoutGalleryPostsInput } from './defined-organization-update-to-one-with-where-without-gallery-posts.input';

@InputType()
export class DefinedOrganizationUpdateOneRequiredWithoutGalleryPostsNestedInput {

    @Field(() => DefinedOrganizationCreateWithoutGalleryPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutGalleryPostsInput)
    create?: DefinedOrganizationCreateWithoutGalleryPostsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutGalleryPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutGalleryPostsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutGalleryPostsInput;

    @Field(() => DefinedOrganizationUpsertWithoutGalleryPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpsertWithoutGalleryPostsInput)
    upsert?: DefinedOrganizationUpsertWithoutGalleryPostsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationUpdateToOneWithWhereWithoutGalleryPostsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpdateToOneWithWhereWithoutGalleryPostsInput)
    update?: DefinedOrganizationUpdateToOneWithWhereWithoutGalleryPostsInput;
}
