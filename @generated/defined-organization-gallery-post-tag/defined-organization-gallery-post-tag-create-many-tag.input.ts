import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationGalleryPostTagCreateManyTagInput {

    @Field(() => String, {nullable:false})
    galleryPostId!: string;
}
