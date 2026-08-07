import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { IntegrationOAuthProvider } from '../prisma/integration-o-auth-provider.enum';
import { Int } from '@nestjs/graphql';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';
import { User } from '../user/user.model';

@ObjectType()
export class DefinedIntegrationOAuthState {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    token!: string;

    @Field(() => IntegrationOAuthProvider, {nullable:false})
    provider!: keyof typeof IntegrationOAuthProvider;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => Date, {nullable:false})
    expiresAt!: Date;

    @Field(() => Date, {nullable:true})
    consumedAt!: Date | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;

    @Field(() => User, {nullable:false})
    user?: User;
}
