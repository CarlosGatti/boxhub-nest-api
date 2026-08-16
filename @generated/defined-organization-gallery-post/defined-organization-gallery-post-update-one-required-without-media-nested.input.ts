import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutMediaInput } from './defined-organization-gallery-post-create-without-media.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutMediaInput } from './defined-organization-gallery-post-create-or-connect-without-media.input';
import { DefinedOrganizationGalleryPostUpsertWithoutMediaInput } from './defined-organization-gallery-post-upsert-without-media.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';
import { DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutMediaInput } from './defined-organization-gallery-post-update-to-one-with-where-without-media.input';

@InputType()
export class DefinedOrganizationGalleryPostUpdateOneRequiredWithoutMediaNestedInput {

    @Field(() => DefinedOrganizationGalleryPostCreateWithoutMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutMediaInput)
    create?: DefinedOrganizationGalleryPostCreateWithoutMediaInput;

    @Field(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutMediaInput)
    connectOrCreate?: DefinedOrganizationGalleryPostCreateOrConnectWithoutMediaInput;

    @Field(() => DefinedOrganizationGalleryPostUpsertWithoutMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpsertWithoutMediaInput)
    upsert?: DefinedOrganizationGalleryPostUpsertWithoutMediaInput;

    @Field(() => DefinedOrganizationGalleryPostWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>;

    @Field(() => DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutMediaInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutMediaInput)
    update?: DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutMediaInput;
}
