import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostCreateWithoutOrganizationInput } from './defined-organization-gallery-post-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostCreateOrConnectWithoutOrganizationInput } from './defined-organization-gallery-post-create-or-connect-without-organization.input';
import { DefinedOrganizationGalleryPostCreateManyOrganizationInputEnvelope } from './defined-organization-gallery-post-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationGalleryPostWhereUniqueInput } from './defined-organization-gallery-post-where-unique.input';

@InputType()
export class DefinedOrganizationGalleryPostUncheckedCreateNestedManyWithoutOrganizationInput {

    @Field(() => [DefinedOrganizationGalleryPostCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationGalleryPostCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationGalleryPostCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationGalleryPostCreateOrConnectWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationGalleryPostCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationGalleryPostCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedOrganizationGalleryPostWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationGalleryPostWhereUniqueInput, 'id' | 'coverMediaId'>>;
}
