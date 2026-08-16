import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationGalleryPostTagUncheckedCreateWithoutPostInput {

    @Field(() => String, {nullable:false})
    galleryTagId!: string;
}
