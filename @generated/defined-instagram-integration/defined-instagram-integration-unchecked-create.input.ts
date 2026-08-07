import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedInstagramMediaUncheckedCreateNestedManyWithoutIntegrationInput } from '../defined-instagram-media/defined-instagram-media-unchecked-create-nested-many-without-integration.input';

@InputType()
export class DefinedInstagramIntegrationUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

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

    @Field(() => Int, {nullable:true})
    connectedByUserId?: number;

    @Field(() => DefinedInstagramMediaUncheckedCreateNestedManyWithoutIntegrationInput, {nullable:true})
    media?: DefinedInstagramMediaUncheckedCreateNestedManyWithoutIntegrationInput;
}
