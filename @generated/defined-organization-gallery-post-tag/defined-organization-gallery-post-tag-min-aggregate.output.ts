import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationGalleryPostTagMinAggregate {

    @Field(() => String, {nullable:true})
    galleryPostId?: string;

    @Field(() => String, {nullable:true})
    galleryTagId?: string;
}
