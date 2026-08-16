import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput } from './defined-organization-gallery-post-create-without-cover-media.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutCoverMediaInput } from './defined-organization-gallery-post-create-or-connect-without-cover-media.input';
import { DefinedOrganizationGalleryPostUpsertWithoutCoverMediaInput } from './defined-organization-gallery-post-upsert-without-cover-media.input';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutCoverMediaInput } from './defined-organization-gallery-post-update-to-one-with-where-without-cover-media.input';

@InputType()
export class DefinedOrganizationGalleryPostUncheckedUpdateOneWithoutCoverMediaNestedInput {

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput)
    create?: DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput;

    @Field(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutCoverMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutCoverMediaInput)
    connectOrCreate?: DefinedOrganizationGalleryPostCreateOrConnectWithoutCoverMediaInput;

    @Field(() => DefinedOrganizationGalleryPostUpsertWithoutCoverMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpsertWithoutCoverMediaInput)
    upsert?: DefinedOrganizationGalleryPostUpsertWithoutCoverMediaInput;

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    disconnect?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    delete?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutCoverMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutCoverMediaInput)
    update?: DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutCoverMediaInput;
}
