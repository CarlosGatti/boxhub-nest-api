import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutGalleryMediaInput } from './defined-organization-create-without-gallery-media.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutGalleryMediaInput } from './defined-organization-create-or-connect-without-gallery-media.input';
import { DefinedOrganizationUpsertWithoutGalleryMediaInput } from './defined-organization-upsert-without-gallery-media.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { DefinedOrganizationUpdateToOneWithWhereWithoutGalleryMediaInput } from './defined-organization-update-to-one-with-where-without-gallery-media.input';

@InputType()
export class DefinedOrganizationUpdateOneRequiredWithoutGalleryMediaNestedInput {

    @Field(() => DefinedOrganizationCreateWithoutGalleryMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutGalleryMediaInput)
    create?: DefinedOrganizationCreateWithoutGalleryMediaInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutGalleryMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutGalleryMediaInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutGalleryMediaInput;

    @Field(() => DefinedOrganizationUpsertWithoutGalleryMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationUpsertWithoutGalleryMediaInput)
    upsert?: DefinedOrganizationUpsertWithoutGalleryMediaInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationUpdateToOneWithWhereWithoutGalleryMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationUpdateToOneWithWhereWithoutGalleryMediaInput)
    update?: DefinedOrganizationUpdateToOneWithWhereWithoutGalleryMediaInput;
}
