import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryPostWhereInput } from './defined-organization-gallery-post-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryPostUpdateWithoutCoverMediaInput } from './defined-organization-gallery-post-update-without-cover-media.input';

@InputType()
export class DefinedOrganizationGalleryPostUpdateToOneWithWhereWithoutCoverMediaInput {

    @Field(() => DefinedOrganizationGalleryPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryPostWhereInput)
    where?: DefinedOrganizationGalleryPostWhereInput;

    @Field(() => DefinedOrganizationGalleryPostUpdateWithoutCoverMediaInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryPostUpdateWithoutCoverMediaInput)
    data!: DefinedOrganizationGalleryPostUpdateWithoutCoverMediaInput;
}
