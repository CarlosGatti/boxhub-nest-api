import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingStatus } from './data-audit-finding-status.enum';

@InputType()
export class NestedEnumDataAuditFindingStatusFilter {

    @Field(() => DataAuditFindingStatus, {nullable:true})
    equals?: keyof typeof DataAuditFindingStatus;

    @Field(() => [DataAuditFindingStatus], {nullable:true})
    in?: Array<keyof typeof DataAuditFindingStatus>;

    @Field(() => [DataAuditFindingStatus], {nullable:true})
    notIn?: Array<keyof typeof DataAuditFindingStatus>;

    @Field(() => NestedEnumDataAuditFindingStatusFilter, {nullable:true})
    not?: NestedEnumDataAuditFindingStatusFilter;
}
