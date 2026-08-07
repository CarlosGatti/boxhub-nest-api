import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutDefinedInstagramIntegrationsConnectedInput } from './user-create-without-defined-instagram-integrations-connected.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutDefinedInstagramIntegrationsConnectedInput } from './user-create-or-connect-without-defined-instagram-integrations-connected.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutDefinedInstagramIntegrationsConnectedInput {

    @Field(() => UserCreateWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:true})
    @Type(() => UserCreateWithoutDefinedInstagramIntegrationsConnectedInput)
    create?: UserCreateWithoutDefinedInstagramIntegrationsConnectedInput;

    @Field(() => UserCreateOrConnectWithoutDefinedInstagramIntegrationsConnectedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutDefinedInstagramIntegrationsConnectedInput)
    connectOrCreate?: UserCreateOrConnectWithoutDefinedInstagramIntegrationsConnectedInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
