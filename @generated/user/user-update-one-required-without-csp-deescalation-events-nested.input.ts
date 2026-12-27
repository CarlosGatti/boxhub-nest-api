import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspDeescalationEventsInput } from './user-create-without-csp-deescalation-events.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspDeescalationEventsInput } from './user-create-or-connect-without-csp-deescalation-events.input';
import { UserUpsertWithoutCspDeescalationEventsInput } from './user-upsert-without-csp-deescalation-events.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutCspDeescalationEventsInput } from './user-update-to-one-with-where-without-csp-deescalation-events.input';

@InputType()
export class UserUpdateOneRequiredWithoutCspDeescalationEventsNestedInput {

    @Field(() => UserCreateWithoutCspDeescalationEventsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspDeescalationEventsInput)
    create?: UserCreateWithoutCspDeescalationEventsInput;

    @Field(() => UserCreateOrConnectWithoutCspDeescalationEventsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspDeescalationEventsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspDeescalationEventsInput;

    @Field(() => UserUpsertWithoutCspDeescalationEventsInput, {nullable:true})
    @Type(() => UserUpsertWithoutCspDeescalationEventsInput)
    upsert?: UserUpsertWithoutCspDeescalationEventsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutCspDeescalationEventsInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutCspDeescalationEventsInput)
    update?: UserUpdateToOneWithWhereWithoutCspDeescalationEventsInput;
}
