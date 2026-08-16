import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationGalleryPostCount {

    @Field(() => Int, {nullable:false})
    media?: number;

    @Field(() => Int, {nullable:false})
    tags?: number;
}
