import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutGalleryMediaInput } from './defined-organization-update-without-gallery-media.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutGalleryMediaInput } from './defined-organization-create-without-gallery-media.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutGalleryMediaInput {

    @Field(() => DefinedOrganizationUpdateWithoutGalleryMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutGalleryMediaInput)
    update!: DefinedOrganizationUpdateWithoutGalleryMediaInput;

    @Field(() => DefinedOrganizationCreateWithoutGalleryMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutGalleryMediaInput)
    create!: DefinedOrganizationCreateWithoutGalleryMediaInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
