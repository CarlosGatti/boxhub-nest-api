import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutGalleryMediaInput } from './defined-organization-create-without-gallery-media.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutGalleryMediaInput } from './defined-organization-create-or-connect-without-gallery-media.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutGalleryMediaInput {

    @Field(() => DefinedOrganizationCreateWithoutGalleryMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutGalleryMediaInput)
    create?: DefinedOrganizationCreateWithoutGalleryMediaInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutGalleryMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutGalleryMediaInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutGalleryMediaInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
