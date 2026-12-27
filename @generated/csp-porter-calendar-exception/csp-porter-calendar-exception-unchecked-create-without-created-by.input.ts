import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from '../prisma/csp-porter-calendar-exception-type.enum';

@InputType()
export class CspPorterCalendarExceptionUncheckedCreateWithoutCreatedByInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    calendarId!: string;

    @Field(() => Date, {nullable:false})
    date!: Date | string;

    @Field(() => CspPorterCalendarExceptionType, {nullable:false})
    exceptionType!: keyof typeof CspPorterCalendarExceptionType;

    @Field(() => String, {nullable:true})
    reason?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;
}
