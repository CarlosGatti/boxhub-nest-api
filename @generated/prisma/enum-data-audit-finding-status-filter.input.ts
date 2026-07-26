import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingStatus } from './data-audit-finding-status.enum';
import { NestedEnumDataAuditFindingStatusFilter } from './nested-enum-data-audit-finding-status-filter.input';

@InputType()
export class EnumDataAuditFindingStatusFilter {

    @Field(() => DataAuditFindingStatus, {nullable:true})
    equals?: keyof typeof DataAuditFindingStatus;

    @Field(() => [DataAuditFindingStatus], {nullable:true})
    in?: Array<keyof typeof DataAuditFindingStatus>;

    @Field(() => [DataAuditFindingStatus], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFindingStatus>;

    @Field(() => NestedEnumDataAuditFindingStatusFilter, {nullable:true})
    not?: NestedEnumDataAuditFindingStatusFilter;
}
