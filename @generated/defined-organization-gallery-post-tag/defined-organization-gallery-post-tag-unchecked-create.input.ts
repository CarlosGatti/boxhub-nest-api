import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationGalleryPostTagUncheckedCreateInput {

    @Field(() => String, {nullable:false})
    galleryPostId!: string;

    @Field(() => String, {nullable:false})
    galleryTagId!: string;
}
