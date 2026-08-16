import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutGalleryTagsInput } from './defined-organization-create-without-gallery-tags.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutGalleryTagsInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutGalleryTagsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutGalleryTagsInput)
    create!: DefinedOrganizationCreateWithoutGalleryTagsInput;
}
