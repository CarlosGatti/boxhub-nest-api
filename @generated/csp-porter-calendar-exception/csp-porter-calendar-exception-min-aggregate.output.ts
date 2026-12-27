import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from '../prisma/csp-porter-calendar-exception-type.enum';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspPorterCalendarExceptionMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    calendarId?: string;

    @Field(() => Date, {nullable:true})
    date?: Date | string;

    @Field(() => CspPorterCalendarExceptionType, {nullable:true})
    exceptionType?: keyof typeof CspPorterCalendarExceptionType;

    @Field(() => String, {nullable:true})
    reason?: string;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;
}
