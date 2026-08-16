import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationGalleryPostTagMaxAggregateInput {

    @Field(() => Boolean, {nullable:true})
    galleryPostId?: true;

    @Field(() => Boolean, {nullable:true})
    galleryTagId?: true;
}
