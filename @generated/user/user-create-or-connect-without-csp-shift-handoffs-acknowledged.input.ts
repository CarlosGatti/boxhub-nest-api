import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspShiftHandoffsAcknowledgedInput } from './user-create-without-csp-shift-handoffs-acknowledged.input';

@InputType()
export class UserCreateOrConnectWithoutCspShiftHandoffsAcknowledgedInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspShiftHandoffsAcknowledgedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspShiftHandoffsAcknowledgedInput)
    create!: UserCreateWithoutCspShiftHandoffsAcknowledgedInput;
}
