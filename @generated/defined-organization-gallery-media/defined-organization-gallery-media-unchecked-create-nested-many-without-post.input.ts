import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaCreateWithoutPostInput } from './defined-organization-gallery-media-create-without-post.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaCreateOrConnectWithoutPostInput } from './defined-organization-gallery-media-create-or-connect-without-post.input';
import { DefinedOrganizationGalleryMediaCreateManyPostInputEnvelope } from './defined-organization-gallery-media-create-many-post-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryMediaWhereUniqueInput } from './defined-organization-gallery-media-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryMediaUncheckedCreateNestedManyWithoutPostInput {

    @Field(() => [DefinedOrganizationGalleryMediaCreateWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateWithoutPostInput)
    create?: Array<DefinedOrganizationGalleryMediaCreateWithoutPostInput>;

    @Field(() => [DefinedOrganizationGalleryMediaCreateOrConnectWithoutPostInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateOrConnectWithoutPostInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryMediaCreateOrConnectWithoutPostInput>;

    @Field(() => DefinedOrganizationGalleryMediaCreateManyPostInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaCreateManyPostInputEnvelope)
    createMany?: DefinedOrganizationGalleryMediaCreateManyPostInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryMediaWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryMediaWhereUniqueInput, 'id' | 'galleryPostId_position'>>;
}
