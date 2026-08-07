import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationCreateNestedOneWithoutInstagramIntegrationInput } from '../defined-organization/defined-organization-create-nested-one-without-instagram-integration.input';
import { UserCreateNestedOneWithoutDefinedInstagramIntegrationsConnectedInput } from '../user/user-create-nested-one-without-defined-instagram-integrations-connected.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaCreateNestedManyWithoutIntegrationInput } from '../defined-instagram-media/defined-instagram-media-create-nested-many-without-integration.input';

@InputType()
export class DefinedInstagramIntegrationCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    instagramUserId!: string;

    @Field(() => String, {nullable:true})
    username?: string;

    @Field(() => String, {nullable:true})
    profileUrl?: string;

    @Field(() => String, {nullable:false})
    accessTokenEncrypted!: string;

    @Field(() => Date, {nullable:true})
    tokenExpiresAt?: Date | string;

    @Field(() => Boolean, {nullable:true})
    enabled?: boolean;

    @Field(() => Boolean, {nullable:true})
    homepageEnabled?: boolean;

    @Field(() => Int, {nullable:true})
    homepageLimit?: number;

    @Field(() => Date, {nullable:true})
    lastSyncAt?: Date | string;

    @Field(() => Date, {nullable:true})
    connectedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedOrganizationCreateNestedOneWithoutInstagramIntegrationInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutInstagramIntegrationInput;

    @Field(() => UserCreateNestedOneWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:true})
    @Type(() => UserCreateNestedOneWithoutDefinedInstagramIntegrationsConnectedInput)
    connectedBy?: UserCreateNestedOneWithoutDefinedInstagramIntegrationsConnectedInput;

    @Field(() => DefinedInstagramMediaCreateNestedManyWithoutIntegrationInput, {nullable:true})
    media?: DefinedInstagramMediaCreateNestedManyWithoutIntegrationInput;
}
