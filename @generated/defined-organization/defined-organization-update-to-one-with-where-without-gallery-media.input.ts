import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutGalleryMediaInput } from './defined-organization-update-without-gallery-media.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutGalleryMediaInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutGalleryMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutGalleryMediaInput)
    data!: DefinedOrganizationUpdateWithoutGalleryMediaInput;
}
