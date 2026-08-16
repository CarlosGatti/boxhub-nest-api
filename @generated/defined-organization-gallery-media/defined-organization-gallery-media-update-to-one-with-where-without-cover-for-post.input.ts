import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationGalleryMediaWhereInput } from './defined-organization-gallery-media-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationGalleryMediaUpdateWithoutCoverForPostInput } from './defined-organization-gallery-media-update-without-cover-for-post.input';

@InputType()
export class DefinedOrganizationGalleryMediaUpdateToOneWithWhereWithoutCoverForPostInput {

    @Field(() => DefinedOrganizationGalleryMediaWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationGalleryMediaWhereInput)
    where?: DefinedOrganizationGalleryMediaWhereInput;

    @Field(() => DefinedOrganizationGalleryMediaUpdateWithoutCoverForPostInput, {nullable:false})
    @Type(() => DefinedOrganizationGalleryMediaUpdateWithoutCoverForPostInput)
    data!: DefinedOrganizationGalleryMediaUpdateWithoutCoverForPostInput;
}
