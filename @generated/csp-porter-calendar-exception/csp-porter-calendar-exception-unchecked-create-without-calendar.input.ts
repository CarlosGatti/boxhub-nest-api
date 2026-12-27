import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from '../prisma/csp-porter-calendar-exception-type.enum';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspPorterCalendarExceptionUncheckedCreateWithoutCalendarInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Date, {nullable:false})
    date!: Date | string;

    @Field(() => CspPorterCalendarExceptionType, {nullable:false})
    exceptionType!: keyof typeof CspPorterCalendarExceptionType;

    @Field(() => String, {nullable:true})
    reason?: string;

    @Field(() => Int, {nullable:false})
    createdByUserId!: number;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;
}
