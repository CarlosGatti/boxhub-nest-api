import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemCreateNestedManyWithoutFeedInput } from '../defined-organization-instagram-item/defined-organization-instagram-item-create-nested-many-without-feed.input';

@InputType()
export class DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Boolean, {nullable:true})
    homepageEnabled?: boolean;

    @Field(() => Int, {nullable:true})
    homepageLimit?: number;

    @Field(() => String, {nullable:true})
    username?: string;

    @Field(() => String, {nullable:true})
    profileUrl?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedOrganizationInstagramItemCreateNestedManyWithoutFeedInput, {nullable:true})
    items?: DefinedOrganizationInstagramItemCreateNestedManyWithoutFeedInput;
}
