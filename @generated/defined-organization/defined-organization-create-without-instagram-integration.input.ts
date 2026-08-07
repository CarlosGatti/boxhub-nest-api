import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateNestedManyWithoutOrganizationInput } from '../defined-organization-member/defined-organization-member-create-nested-many-without-organization.input';
import { DefinedClientCreateNestedManyWithoutOrganizationInput } from '../defined-client/defined-client-create-nested-many-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedIntegrationOAuthStateCreateNestedManyWithoutOrganizationInput } from '../defined-integration-o-auth-state/defined-integration-o-auth-state-create-nested-many-without-organization.input';

@InputType()
export class DefinedOrganizationCreateWithoutInstagramIntegrationInput {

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

    @Field(() => DefinedOrganizationMemberCreateNestedManyWithoutOrganizationInput, {nullable:true})
    members?: DefinedOrganizationMemberCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedClientCreateNestedManyWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedClientCreateNestedManyWithoutOrganizationInput)
    clients?: DefinedClientCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedIntegrationOAuthStateCreateNestedManyWithoutOrganizationInput, {nullable:true})
    integrationOAuthStates?: DefinedIntegrationOAuthStateCreateNestedManyWithoutOrganizationInput;
}
