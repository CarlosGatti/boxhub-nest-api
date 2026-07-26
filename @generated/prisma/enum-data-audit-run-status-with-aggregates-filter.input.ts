import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunStatus } from './data-audit-run-status.enum';
import { NestedEnumDataAuditRunStatusWithAggregatesFilter } from './nested-enum-data-audit-run-status-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDataAuditRunStatusFilter } from './nested-enum-data-audit-run-status-filter.input';

@InputType()
export class EnumDataAuditRunStatusWithAggregatesFilter {

    @Field(() => DataAuditRunStatus, {nullable:true})
    equals?: keyof typeof DataAuditRunStatus;

    @Field(() => [DataAuditRunStatus], {nullable:true})
    in?: Array<keyof typeof DataAuditRunStatus>;

    @Field(() => [DataAuditRunStatus], {nullable:true})
    notIn?: Array<keyof typeof DataAuditRunStatus>;

    @Field(() => NestedEnumDataAuditRunStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDataAuditRunStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDataAuditRunStatusFilter, {nullable:true})
    _min?: NestedEnumDataAuditRunStatusFilter;

    @Field(() => NestedEnumDataAuditRunStatusFilter, {nullable:true})
    _max?: NestedEnumDataAuditRunStatusFilter;
}
