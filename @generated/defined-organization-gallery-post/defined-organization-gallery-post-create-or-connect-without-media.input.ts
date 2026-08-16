import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateWithoutMediaInput } from './defined-organization-gallery-post-create-without-media.input';

@InputType()
export class DefinedOrganizationGalleryPostCreateOrConnectWithoutMediaInput {

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutMediaInput)
    create!: DefinedOrganizationGalleryPostCreateWithoutMediaInput;
}
