import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingSeverity } from './data-audit-finding-severity.enum';
import { NestedEnumDataAuditFindingSeverityWithAggregatesFilter } from './nested-enum-data-audit-finding-severity-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDataAuditFindingSeverityFilter } from './nested-enum-data-audit-finding-severity-filter.input';

@InputType()
export class EnumDataAuditFindingSeverityWithAggregatesFilter {

    @Field(() => DataAuditFindingSeverity, {nullable:true})
    equals?: keyof typeof DataAuditFindingSeverity;

    @Field(() => [DataAuditFindingSeverity], {nullable:true})
    in?: Array<keyof typeof DataAuditFindingSeverity>;

    @Field(() => [DataAuditFindingSeverity], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFindingSeverity>;

    @Field(() => NestedEnumDataAuditFindingSeverityWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDataAuditFindingSeverityWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDataAuditFindingSeverityFilter, {nullable:true})
    _min?: NestedEnumDataAuditFindingSeverityFilter;

    @Field(() => NestedEnumDataAuditFindingSeverityFilter, {nullable:true})
    _max?: NestedEnumDataAuditFindingSeverityFilter;
}
