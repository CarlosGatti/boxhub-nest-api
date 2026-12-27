import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspPorterCalendarExceptionsInput } from './user-create-without-csp-porter-calendar-exceptions.input';

@InputType()
export class UserCreateOrConnectWithoutCspPorterCalendarExceptionsInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspPorterCalendarExceptionsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspPorterCalendarExceptionsInput)
    create!: UserCreateWithoutCspPorterCalendarExceptionsInput;
}
