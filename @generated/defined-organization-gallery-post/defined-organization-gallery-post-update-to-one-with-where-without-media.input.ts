import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostUpdateWithoutMediaInput } from './defined-organization-gallery-post-update-without-media.input';

@InputType()
export class DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutMediaInput {

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => DefinedOrganizationGalleryPostUpdateWithoutMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithoutMediaInput)
    data!: DefinedOrganizationGalleryPostUpdateWithoutMediaInput;
}
