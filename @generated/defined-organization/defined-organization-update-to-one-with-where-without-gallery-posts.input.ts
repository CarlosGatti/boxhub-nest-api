import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutGalleryPostsInput } from './defined-organization-update-without-gallery-posts.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutGalleryPostsInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutGalleryPostsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutGalleryPostsInput)
    data!: DefinedOrganizationUpdateWithoutGalleryPostsInput;
}
