import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput } from './defined-organization-gallery-post-create-without-cover-media.input';

@InputType()
export class DefinedOrganizationGalleryPostCreateOrConnectWithoutCoverMediaInput {

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput)
    create!: DefinedOrganizationGalleryPostCreateWithoutCoverMediaInput;
}
