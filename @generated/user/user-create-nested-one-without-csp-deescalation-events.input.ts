import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspDeescalationEventsInput } from './user-create-without-csp-deescalation-events.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspDeescalationEventsInput } from './user-create-or-connect-without-csp-deescalation-events.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspDeescalationEventsInput {

    @Field(() => UserCreateWithoutCspDeescalationEventsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspDeescalationEventsInput)
    create?: UserCreateWithoutCspDeescalationEventsInput;

    @Field(() => UserCreateOrConnectWithoutCspDeescalationEventsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspDeescalationEventsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspDeescalationEventsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
