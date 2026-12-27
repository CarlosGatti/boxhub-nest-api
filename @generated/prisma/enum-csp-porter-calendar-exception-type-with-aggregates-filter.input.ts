import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionType } from './csp-porter-calendar-exception-type.enum';
import { NestedEnumCspPorterCalendarExceptionTypeWithAggregatesFilter } from './nested-enum-csp-porter-calendar-exception-type-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspPorterCalendarExceptionTypeFilter } from './nested-enum-csp-porter-calendar-exception-type-filter.input';

@InputType()
export class EnumCspPorterCalendarExceptionTypeWithAggregatesFilter {

    @Field(() => CspPorterCalendarExceptionType, {nullable:true})
    equals?: keyof typeof CspPorterCalendarExceptionType;

    @Field(() => [CspPorterCalendarExceptionType], {nullable:true})
    in?: Array<keyof typeof CspPorterCalendarExceptionType>;

    @Field(() => [CspPorterCalendarExceptionType], {nullable:true})
    notIn?: Array<keyof typeof CspPorterCalendarExceptionType>;

    @Field(() => NestedEnumCspPorterCalendarExceptionTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspPorterCalendarExceptionTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspPorterCalendarExceptionTypeFilter, {nullable:true})
    _min?: NestedEnumCspPorterCalendarExceptionTypeFilter;

    @Field(() => NestedEnumCspPorterCalendarExceptionTypeFilter, {nullable:true})
    _max?: NestedEnumCspPorterCalendarExceptionTypeFilter;
}
