import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutMediaInput } from './defined-organization-gallery-post-create-without-media.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutMediaInput } from './defined-organization-gallery-post-create-or-connect-without-media.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryPostCreateNestedOneWithoutMediaInput {

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutMediaInput)
    create?: DefinedOrganizationGalleryPostCreateWithoutMediaInput;

    @Field(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutMediaInput)
    connectOrCreate?: DefinedOrganizationGalleryPostCreateOrConnectWithoutMediaInput;

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;
}
