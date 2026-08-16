import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationGalleryMediaMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => String, {nullable:true})
    galleryPostId?: string;

    @Field(() => Int, {nullable:true})
    position?: number;

    @Field(() => String, {nullable:true})
    kind?: string;

    @Field(() => String, {nullable:true})
    alt?: string;

    @Field(() => Int, {nullable:true})
    width?: number;

    @Field(() => Int, {nullable:true})
    height?: number;

    @Field(() => Int, {nullable:true})
    bytes?: number;

    @Field(() => String, {nullable:true})
    mime?: string;

    @Field(() => String, {nullable:true})
    storageKey?: string;

    @Field(() => String, {nullable:true})
    url?: string;

    @Field(() => String, {nullable:true})
    thumbUrl?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;
}
