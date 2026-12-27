import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateRecordStatus } from './csp-inmate-record-status.enum';
import { NestedEnumCspInmateRecordStatusWithAggregatesFilter } from './nested-enum-csp-inmate-record-status-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspInmateRecordStatusFilter } from './nested-enum-csp-inmate-record-status-filter.input';

@InputType()
export class EnumCspInmateRecordStatusWithAggregatesFilter {

    @Field(() => CspInmateRecordStatus, {nullable:true})
    equals?: keyof typeof CspInmateRecordStatus;

    @Field(() => [CspInmateRecordStatus], {nullable:true})
    in?: Array<keyof typeof CspInmateRecordStatus>;

    @Field(() => [CspInmateRecordStatus], {nullable:true})
    notIn?: Array<keyof typeof CspInmateRecordStatus>;

    @Field(() => NestedEnumCspInmateRecordStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspInmateRecordStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspInmateRecordStatusFilter, {nullable:true})
    _min?: NestedEnumCspInmateRecordStatusFilter;

    @Field(() => NestedEnumCspInmateRecordStatusFilter, {nullable:true})
    _max?: NestedEnumCspInmateRecordStatusFilter;
}
