import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from './csp-schedule-revision-status.enum';
import { NestedEnumCspScheduleRevisionStatusWithAggregatesFilter } from './nested-enum-csp-schedule-revision-status-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspScheduleRevisionStatusFilter } from './nested-enum-csp-schedule-revision-status-filter.input';

@InputType()
export class EnumCspScheduleRevisionStatusWithAggregatesFilter {

    @Field(() => CspScheduleRevisionStatus, {nullable:true})
    equals?: keyof typeof CspScheduleRevisionStatus;

    @Field(() => [CspScheduleRevisionStatus], {nullable:true})
    in?: Array<keyof typeof CspScheduleRevisionStatus>;

    @Field(() => [CspScheduleRevisionStatus], {nullable:true})
    notIn?: Array<keyof typeof CspScheduleRevisionStatus>;

    @Field(() => NestedEnumCspScheduleRevisionStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspScheduleRevisionStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspScheduleRevisionStatusFilter, {nullable:true})
    _min?: NestedEnumCspScheduleRevisionStatusFilter;

    @Field(() => NestedEnumCspScheduleRevisionStatusFilter, {nullable:true})
    _max?: NestedEnumCspScheduleRevisionStatusFilter;
}
