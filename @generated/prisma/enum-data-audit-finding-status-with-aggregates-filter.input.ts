import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingStatus } from './data-audit-finding-status.enum';
import { NestedEnumDataAuditFindingStatusWithAggregatesFilter } from './nested-enum-data-audit-finding-status-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDataAuditFindingStatusFilter } from './nested-enum-data-audit-finding-status-filter.input';

@InputType()
export class EnumDataAuditFindingStatusWithAggregatesFilter {

    @Field(() => DataAuditFindingStatus, {nullable:true})
    equals?: keyof typeof DataAuditFindingStatus;

    @Field(() => [DataAuditFindingStatus], {nullable:true})
    in?: Array<keyof typeof DataAuditFindingStatus>;

    @Field(() => [DataAuditFindingStatus], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFindingStatus>;

    @Field(() => NestedEnumDataAuditFindingStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDataAuditFindingStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDataAuditFindingStatusFilter, {nullable:true})
    _min?: NestedEnumDataAuditFindingStatusFilter;

    @Field(() => NestedEnumDataAuditFindingStatusFilter, {nullable:true})
    _max?: NestedEnumDataAuditFindingStatusFilter;
}
