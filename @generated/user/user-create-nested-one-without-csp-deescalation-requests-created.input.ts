import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspDeescalationRequestsCreatedInput } from './user-create-without-csp-deescalation-requests-created.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspDeescalationRequestsCreatedInput } from './user-create-or-connect-without-csp-deescalation-requests-created.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspDeescalationRequestsCreatedInput {

    @Field(() => UserCreateWithoutCspDeescalationRequestsCreatedInput, {nullable:true})
    @Type(() => UserCreateWithoutCspDeescalationRequestsCreatedInput)
    create?: UserCreateWithoutCspDeescalationRequestsCreatedInput;

    @Field(() => UserCreateOrConnectWithoutCspDeescalationRequestsCreatedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspDeescalationRequestsCreatedInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspDeescalationRequestsCreatedInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
