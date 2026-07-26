import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSnapshotWhereInput } from './data-audit-snapshot-where.input';

@InputType()
export class DataAuditSnapshotListRelationFilter {

    @Field(() => DataAuditSnapshotWhereInput, {nullable:true})
    every?: DataAuditSnapshotWhereInput;

    @Field(() => DataAuditSnapshotWhereInput, {nullable:true})
    some?: DataAuditSnapshotWhereInput;

    @Field(() => DataAuditSnapshotWhereInput, {nullable:true})
    none?: DataAuditSnapshotWhereInput;
}
