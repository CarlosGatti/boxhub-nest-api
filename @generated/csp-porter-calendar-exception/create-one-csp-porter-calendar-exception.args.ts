import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCreateInput } from './csp-porter-calendar-exception-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspPorterCalendarExceptionArgs {

    @Field(() => CspPorterCalendarExceptionCreateInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionCreateInput)
    data!: CspPorterCalendarExceptionCreateInput;
}
