import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingSeverity } from './data-audit-finding-severity.enum';
import { NestedEnumDataAuditFindingSeverityFilter } from './nested-enum-data-audit-finding-severity-filter.input';

@InputType()
export class EnumDataAuditFindingSeverityFilter {

    @Field(() => DataAuditFindingSeverity, {nullable:true})
    equals?: keyof typeof DataAuditFindingSeverity;

    @Field(() => [DataAuditFindingSeverity], {nullable:true})
    in?: Array<keyof typeof DataAuditFindingSeverity>;

    @Field(() => [DataAuditFindingSeverity], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFindingSeverity>;

    @Field(() => NestedEnumDataAuditFindingSeverityFilter, {nullable:true})
    not?: NestedEnumDataAuditFindingSeverityFilter;
}
