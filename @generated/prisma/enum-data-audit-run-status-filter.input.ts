import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunStatus } from './data-audit-run-status.enum';
import { NestedEnumDataAuditRunStatusFilter } from './nested-enum-data-audit-run-status-filter.input';

@InputType()
export class EnumDataAuditRunStatusFilter {

    @Field(() => DataAuditRunStatus, {nullable:true})
    equals?: keyof typeof DataAuditRunStatus;

    @Field(() => [DataAuditRunStatus], {nullable:true})
    in?: Array<keyof typeof DataAuditRunStatus>;

    @Field(() => [DataAuditRunStatus], {nullable:true})
    notIn?: Array<keyof typeof DataAuditRunStatus>;

    @Field(() => NestedEnumDataAuditRunStatusFilter, {nullable:true})
    not?: NestedEnumDataAuditRunStatusFilter;
}
