import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationGalleryPostTagUncheckedCreateWithoutTagInput {

    @Field(() => String, {nullable:false})
    galleryPostId!: string;
}
