import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspPorterCalendarExceptionsInput } from './user-create-without-csp-porter-calendar-exceptions.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspPorterCalendarExceptionsInput } from './user-create-or-connect-without-csp-porter-calendar-exceptions.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspPorterCalendarExceptionsInput {

    @Field(() => UserCreateWithoutCspPorterCalendarExceptionsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspPorterCalendarExceptionsInput)
    create?: UserCreateWithoutCspPorterCalendarExceptionsInput;

    @Field(() => UserCreateOrConnectWithoutCspPorterCalendarExceptionsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspPorterCalendarExceptionsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspPorterCalendarExceptionsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
