import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCreateManyCalendarInput } from './csp-porter-calendar-exception-create-many-calendar.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterCalendarExceptionCreateManyCalendarInputEnvelope {

    @Field(() => [CspPorterCalendarExceptionCreateManyCalendarInput], {nullable:false})
    @Type(() => CspPorterCalendarExceptionCreateManyCalendarInput)
    data!: Array<CspPorterCalendarExceptionCreateManyCalendarInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
