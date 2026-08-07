import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationCreateNestedOneWithoutInstagramFeedInput } from '../defined-organization/defined-organization-create-nested-one-without-instagram-feed.input';

@InputType()
export class DefinedOrganizationInstagramFeedCreateWithoutItemsInput {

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

    @Field(() => DefinedOrganizationCreateNestedOneWithoutInstagramFeedInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutInstagramFeedInput;
}
