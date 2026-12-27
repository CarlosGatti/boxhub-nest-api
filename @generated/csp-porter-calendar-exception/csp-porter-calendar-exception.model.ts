import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from '../prisma/csp-porter-calendar-exception-type.enum';
import { Int } from '@nestjs/graphql';
import { CspPorterWorkCalendar } from '../csp-porter-work-calendar/csp-porter-work-calendar.model';
import { User } from '../user/user.model';

@ObjectType()
export class CspPorterCalendarException {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    calendarId!: string;

    @Field(() => Date, {nullable:false})
    date!: Date;

    @Field(() => CspPorterCalendarExceptionType, {nullable:false})
    exceptionType!: keyof typeof CspPorterCalendarExceptionType;

    @Field(() => String, {nullable:true})
    reason!: string | null;

    @Field(() => Int, {nullable:false})
    createdByUserId!: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => CspPorterWorkCalendar, {nullable:false})
    calendar?: CspPorterWorkCalendar;

    @Field(() => User, {nullable:false})
    createdBy?: User;
}
