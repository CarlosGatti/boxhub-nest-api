import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationOAuthProvider } from '../prisma/integration-o-auth-provider.enum';
import { Int } from '@nestjs/graphql';

@InputType()
export class DefinedIntegrationOAuthStateUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    token!: string;

    @Field(() => IntegrationOAuthProvider, {nullable:false})
    provider!: keyof typeof IntegrationOAuthProvider;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => Date, {nullable:false})
    expiresAt!: Date | string;

    @Field(() => Date, {nullable:true})
    consumedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;
}
