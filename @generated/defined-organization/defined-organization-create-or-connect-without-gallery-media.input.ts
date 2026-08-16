import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutGalleryMediaInput } from './defined-organization-create-without-gallery-media.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutGalleryMediaInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutGalleryMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutGalleryMediaInput)
    create!: DefinedOrganizationCreateWithoutGalleryMediaInput;
}
