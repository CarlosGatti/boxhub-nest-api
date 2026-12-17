import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionStatus } from './csp-schedule-revision-status.enum';

@InputType()
export class NestedEnumCspScheduleRevisionStatusFilter {

    @Field(() => CspScheduleRevisionStatus, {nullable:true})
    equals?: keyof typeof CspScheduleRevisionStatus;

    @Field(() => [CspScheduleRevisionStatus], {nullable:true})
    in?: Array<keyof typeof CspScheduleRevisionStatus>;

    @Field(() => [CspScheduleRevisionStatus], {nullable:true})
    notIn?: Array<keyof typeof CspScheduleRevisionStatus>;

    @Field(() => NestedEnumCspScheduleRevisionStatusFilter, {nullable:true})
    not?: NestedEnumCspScheduleRevisionStatusFilter;
}
