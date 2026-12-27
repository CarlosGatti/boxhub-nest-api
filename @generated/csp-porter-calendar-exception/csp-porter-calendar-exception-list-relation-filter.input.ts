import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionWhereInput } from './csp-porter-calendar-exception-where.input';

@InputType()
export class CspPorterCalendarExceptionListRelationFilter {

    @Field(() => CspPorterCalendarExceptionWhereInput, {nullable:true})
    every?: CspPorterCalendarExceptionWhereInput;

    @Field(() => CspPorterCalendarExceptionWhereInput, {nullable:true})
    some?: CspPorterCalendarExceptionWhereInput;

    @Field(() => CspPorterCalendarExceptionWhereInput, {nullable:true})
    none?: CspPorterCalendarExceptionWhereInput;
}
