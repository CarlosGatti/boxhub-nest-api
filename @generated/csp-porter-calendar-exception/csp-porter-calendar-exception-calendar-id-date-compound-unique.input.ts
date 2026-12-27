import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspPorterCalendarExceptionCalendarIdDateCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    calendarId!: string;

    @Field(() => Date, {nullable:false})
    date!: Date | string;
}
