import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput } from './defined-organization-gallery-post-create-without-cover-media.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutCoverMediaInput } from './defined-organization-gallery-post-create-or-connect-without-cover-media.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryPostUncheckedCreateNestedOneWithoutCoverMediaInput {

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput)
    create?: DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput;

    @Field(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutCoverMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutCoverMediaInput)
    connectOrCreate?: DefinedOrganizationGalleryPostCreateOrConnectWithoutCoverMediaInput;

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;
}
