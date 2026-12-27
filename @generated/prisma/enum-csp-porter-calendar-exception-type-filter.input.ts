import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from './csp-porter-calendar-exception-type.enum';
import { NestedEnumCspPorterCalendarExceptionTypeFilter } from './nested-enum-csp-porter-calendar-exception-type-filter.input';

@InputType()
export class EnumCspPorterCalendarExceptionTypeFilter {

    @Field(() => CspPorterCalendarExceptionType, {nullable:true})
    equals?: keyof typeof CspPorterCalendarExceptionType;

    @Field(() => [CspPorterCalendarExceptionType], {nullable:true})
    in?: Array<keyof typeof CspPorterCalendarExceptionType>;

    @Field(() => [CspPorterCalendarExceptionType], {nullable:true})
    notIn?: Array<keyof typeof CspPorterCalendarExceptionType>;

    @Field(() => NestedEnumCspPorterCalendarExceptionTypeFilter, {nullable:true})
    not?: NestedEnumCspPorterCalendarExceptionTypeFilter;
}
