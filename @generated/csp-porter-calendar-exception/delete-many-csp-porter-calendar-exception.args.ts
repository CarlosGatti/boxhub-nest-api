import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionWhereInput } from './csp-porter-calendar-exception-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspPorterCalendarExceptionArgs {

    @Field(() => CspPorterCalendarExceptionWhereInput, {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereInput)
    where?: CspPorterCalendarExceptionWhereInput;
}
