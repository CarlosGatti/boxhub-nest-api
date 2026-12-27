import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from '../prisma/csp-porter-calendar-exception-type.enum';
import { UserCreateNestedOneWithoutCspPorterCalendarExceptionsInput } from '../user/user-create-nested-one-without-csp-porter-calendar-exceptions.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterCalendarExceptionCreateWithoutCalendarInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Date, {nullable:false})
    date!: Date | string;

    @Field(() => CspPorterCalendarExceptionType, {nullable:false})
    exceptionType!: keyof typeof CspPorterCalendarExceptionType;

    @Field(() => String, {nullable:true})
    reason?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => UserCreateNestedOneWithoutCspPorterCalendarExceptionsInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutCspPorterCalendarExceptionsInput)
    createdBy!: UserCreateNestedOneWithoutCspPorterCalendarExceptionsInput;
}
