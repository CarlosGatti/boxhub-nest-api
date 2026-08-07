import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-organization-member/defined-organization-member-unchecked-create-nested-many-without-organization.input';
import { DefinedOrganizationInstagramFeedUncheckedCreateNestedOneWithoutOrganizationInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-unchecked-create-nested-one-without-organization.input';

@InputType()
export class DefinedOrganizationUncheckedCreateWithoutClientsInput {

    @Field(() => Int, {nullable:true})
    id?: number;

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

    @Field(() => DefinedOrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    members?: DefinedOrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedUncheckedCreateNestedOneWithoutOrganizationInput, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedUncheckedCreateNestedOneWithoutOrganizationInput;
}
