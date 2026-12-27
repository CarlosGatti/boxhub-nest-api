import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspPorterCalendarExceptionsInput } from './user-update-without-csp-porter-calendar-exceptions.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspPorterCalendarExceptionsInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspPorterCalendarExceptionsInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspPorterCalendarExceptionsInput)
    data!: UserUpdateWithoutCspPorterCalendarExceptionsInput;
}
