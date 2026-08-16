import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutGalleryTagsInput } from './defined-organization-create-without-gallery-tags.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutGalleryTagsInput } from './defined-organization-create-or-connect-without-gallery-tags.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutGalleryTagsInput {

    @Field(() => DefinedOrganizationCreateWithoutGalleryTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutGalleryTagsInput)
    create?: DefinedOrganizationCreateWithoutGalleryTagsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutGalleryTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutGalleryTagsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutGalleryTagsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
