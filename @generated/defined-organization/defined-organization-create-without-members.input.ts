import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedClientCreateNestedManyWithoutOrganizationInput } from '../defined-client/defined-client-create-nested-many-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateNestedOneWithoutOrganizationInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-create-nested-one-without-organization.input';

@InputType()
export class DefinedOrganizationCreateWithoutMembersInput {

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:true})
    legalName?: string;

    @Field(() => String, {nullable:true})
    website?: string;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedClientCreateNestedManyWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedClientCreateNestedManyWithoutOrganizationInput)
    clients?: DefinedClientCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedCreateNestedOneWithoutOrganizationInput, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedCreateNestedOneWithoutOrganizationInput;
}
