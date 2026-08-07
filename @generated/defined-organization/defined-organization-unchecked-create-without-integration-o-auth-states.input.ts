import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationMemberUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-organization-member/defined-organization-member-unchecked-create-nested-many-without-organization.input';
import { DefinedClientUncheckedCreateNestedManyWithoutOrganizationInput } from '../defined-client/defined-client-unchecked-create-nested-many-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationUncheckedCreateNestedOneWithoutOrganizationInput } from '../defined-instagram-integration/defined-instagram-integration-unchecked-create-nested-one-without-organization.input';

@InputType()
export class DefinedOrganizationUncheckedCreateWithoutIntegrationOAuthStatesInput {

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

    @Field(() => DefinedClientUncheckedCreateNestedManyWithoutOrganizationInput, {nullable:true})
    @Type(() => DefinedClientUncheckedCreateNestedManyWithoutOrganizationInput)
    clients?: DefinedClientUncheckedCreateNestedManyWithoutOrganizationInput;

    @Field(() => DefinedInstagramIntegrationUncheckedCreateNestedOneWithoutOrganizationInput, {nullable:true})
    instagramIntegration?: DefinedInstagramIntegrationUncheckedCreateNestedOneWithoutOrganizationInput;
}
