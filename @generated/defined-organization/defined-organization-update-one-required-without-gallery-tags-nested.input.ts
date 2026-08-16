import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutGalleryTagsInput } from './defined-organization-create-without-gallery-tags.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutGalleryTagsInput } from './defined-organization-create-or-connect-without-gallery-tags.input';
import { DefinedOrganizationUpsertWithoutGalleryTagsInput } from './defined-organization-upsert-without-gallery-tags.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { DefinedOrganizationUpdateToOneWithWhereWithoutGalleryTagsInput } from './defined-organization-update-to-one-with-where-without-gallery-tags.input';

@InputType()
export class DefinedOrganizationUpdateOneRequiredWithoutGalleryTagsNestedInput {

    @Field(() => DefinedOrganizationCreateWithoutGalleryTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutGalleryTagsInput)
    create?: DefinedOrganizationCreateWithoutGalleryTagsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutGalleryTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutGalleryTagsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutGalleryTagsInput;

    @Field(() => DefinedOrganizationUpsertWithoutGalleryTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpsertWithoutGalleryTagsInput)
    upsert?: DefinedOrganizationUpsertWithoutGalleryTagsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationUpdateToOneWithWhereWithoutGalleryTagsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpdateToOneWithWhereWithoutGalleryTagsInput)
    update?: DefinedOrganizationUpdateToOneWithWhereWithoutGalleryTagsInput;
}
