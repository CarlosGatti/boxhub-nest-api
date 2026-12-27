import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspShiftHandoffsAcknowledgedInput } from './user-create-without-csp-shift-handoffs-acknowledged.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspShiftHandoffsAcknowledgedInput } from './user-create-or-connect-without-csp-shift-handoffs-acknowledged.input';
import { UserUpsertWithoutCspShiftHandoffsAcknowledgedInput } from './user-upsert-without-csp-shift-handoffs-acknowledged.input';
import { UserWhereInput } from './user-where.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutCspShiftHandoffsAcknowledgedInput } from './user-update-to-one-with-where-without-csp-shift-handoffs-acknowledged.input';

@InputType()
export class UserUpdateOneWithoutCspShiftHandoffsAcknowledgedNestedInput {

    @Field(() => UserCreateWithoutCspShiftHandoffsAcknowledgedInput, {nullable:true})
    @Type(() => UserCreateWithoutCspShiftHandoffsAcknowledgedInput)
    create?: UserCreateWithoutCspShiftHandoffsAcknowledgedInput;

    @Field(() => UserCreateOrConnectWithoutCspShiftHandoffsAcknowledgedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspShiftHandoffsAcknowledgedInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspShiftHandoffsAcknowledgedInput;

    @Field(() => UserUpsertWithoutCspShiftHandoffsAcknowledgedInput, {nullable:true})
    @Type(() => UserUpsertWithoutCspShiftHandoffsAcknowledgedInput)
    upsert?: UserUpsertWithoutCspShiftHandoffsAcknowledgedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    disconnect?: UserWhereInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    delete?: UserWhereInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutCspShiftHandoffsAcknowledgedInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutCspShiftHandoffsAcknowledgedInput)
    update?: UserUpdateToOneWithWhereWithoutCspShiftHandoffsAcknowledgedInput;
}
