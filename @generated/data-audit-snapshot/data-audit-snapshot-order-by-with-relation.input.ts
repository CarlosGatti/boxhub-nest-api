import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditRunOrderByWithRelationInput } from '../data-audit-run/data-audit-run-order-by-with-relation.input';

@InputType()
export class DataAuditSnapshotOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceEndpoint?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    sourceRecordId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    sourceRecordType?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    payloadHash?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    rawPayload?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fetchedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => DataAuditRunOrderByWithRelationInput, {nullable:true})
    auditRun?: DataAuditRunOrderByWithRelationInput;
}
