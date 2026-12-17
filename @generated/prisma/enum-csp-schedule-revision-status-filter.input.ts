import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from './csp-schedule-revision-status.enum';
import { NestedEnumCspScheduleRevisionStatusFilter } from './nested-enum-csp-schedule-revision-status-filter.input';

@InputType()
export class EnumCspScheduleRevisionStatusFilter {

    @Field(() => CspScheduleRevisionStatus, {nullable:true})
    equals?: keyof typeof CspScheduleRevisionStatus;

    @Field(() => [CspScheduleRevisionStatus], {nullable:true})
    in?: Array<keyof typeof CspScheduleRevisionStatus>;

    @Field(() => [CspScheduleRevisionStatus], {nullable:true})
    notIn?: Array<keyof typeof CspScheduleRevisionStatus>;

    @Field(() => NestedEnumCspScheduleRevisionStatusFilter, {nullable:true})
    not?: NestedEnumCspScheduleRevisionStatusFilter;
}
