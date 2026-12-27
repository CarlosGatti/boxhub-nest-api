import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspShiftHandoffsAcknowledgedInput } from './user-create-without-csp-shift-handoffs-acknowledged.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspShiftHandoffsAcknowledgedInput } from './user-create-or-connect-without-csp-shift-handoffs-acknowledged.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspShiftHandoffsAcknowledgedInput {

    @Field(() => UserCreateWithoutCspShiftHandoffsAcknowledgedInput, {nullable:true})
    @Type(() => UserCreateWithoutCspShiftHandoffsAcknowledgedInput)
    create?: UserCreateWithoutCspShiftHandoffsAcknowledgedInput;

    @Field(() => UserCreateOrConnectWithoutCspShiftHandoffsAcknowledgedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspShiftHandoffsAcknowledgedInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspShiftHandoffsAcknowledgedInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
