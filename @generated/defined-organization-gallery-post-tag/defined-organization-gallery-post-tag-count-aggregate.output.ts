import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationGalleryPostTagCountAggregate {

    @Field(() => Int, {nullable:false})
    galleryPostId!: number;

    @Field(() => Int, {nullable:false})
    galleryTagId!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
