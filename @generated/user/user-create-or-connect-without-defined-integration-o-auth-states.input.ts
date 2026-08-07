import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutDefinedIntegrationOAuthStatesInput } from './user-create-without-defined-integration-o-auth-states.input';

@InputType()
export class UserCreateOrConnectWithoutDefinedIntegrationOAuthStatesInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutDefinedIntegrationOAuthStatesInput, {nullable:false})
    @Type(() => UserCreateWithoutDefinedIntegrationOAuthStatesInput)
    create!: UserCreateWithoutDefinedIntegrationOAuthStatesInput;
}
