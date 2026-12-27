import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from './csp-porter-calendar-exception-type.enum';

@InputType()
export class NestedEnumCspPorterCalendarExceptionTypeFilter {

    @Field(() => CspPorterCalendarExceptionType, {nullable:true})
    equals?: keyof typeof CspPorterCalendarExceptionType;

    @Field(() => [CspPorterCalendarExceptionType], {nullable:true})
    in?: Array<keyof typeof CspPorterCalendarExceptionType>;

    @Field(() => [CspPorterCalendarExceptionType], {nullable:true})
    notIn?: Array<keyof typeof CspPorterCalendarExceptionType>;

    @Field(() => NestedEnumCspPorterCalendarExceptionTypeFilter, {nullable:true})
    not?: NestedEnumCspPorterCalendarExceptionTypeFilter;
}
