import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspPorterCalendarExceptionsInput } from './user-update-without-csp-porter-calendar-exceptions.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspPorterCalendarExceptionsInput } from './user-create-without-csp-porter-calendar-exceptions.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspPorterCalendarExceptionsInput {

    @Field(() => UserUpdateWithoutCspPorterCalendarExceptionsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspPorterCalendarExceptionsInput)
    update!: UserUpdateWithoutCspPorterCalendarExceptionsInput;

    @Field(() => UserCreateWithoutCspPorterCalendarExceptionsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspPorterCalendarExceptionsInput)
    create!: UserCreateWithoutCspPorterCalendarExceptionsInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
