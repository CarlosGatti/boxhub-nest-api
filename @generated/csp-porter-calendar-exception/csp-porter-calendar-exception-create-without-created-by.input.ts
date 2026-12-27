import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from '../prisma/csp-porter-calendar-exception-type.enum';
import { CspPorterWorkCalendarCreateNestedOneWithoutExceptionsInput } from '../csp-porter-work-calendar/csp-porter-work-calendar-create-nested-one-without-exceptions.input';

@InputType()
export class CspPorterCalendarExceptionCreateWithoutCreatedByInput {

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

    @Field(() => CspPorterWorkCalendarCreateNestedOneWithoutExceptionsInput, {nullable:false})
    calendar!: CspPorterWorkCalendarCreateNestedOneWithoutExceptionsInput;
}
