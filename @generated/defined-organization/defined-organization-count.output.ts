import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationCount {

    @Field(() => Int, {nullable:false})
    members?: number;

    @Field(() => Int, {nullable:false})
    clients?: number;

    @Field(() => Int, {nullable:false})
    blogPosts?: number;

    @Field(() => Int, {nullable:false})
    galleryPosts?: number;

    @Field(() => Int, {nullable:false})
    galleryTags?: number;

    @Field(() => Int, {nullable:false})
    galleryMedia?: number;

    @Field(() => Int, {nullable:false})
    formDefinitions?: number;

    @Field(() => Int, {nullable:false})
    formSubmissions?: number;
}
