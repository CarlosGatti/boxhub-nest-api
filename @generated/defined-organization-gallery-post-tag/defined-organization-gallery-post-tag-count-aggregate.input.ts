import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationGalleryPostTagCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    galleryPostId?: true;

    @Field(() => Boolean, {nullable:true})
    galleryTagId?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
