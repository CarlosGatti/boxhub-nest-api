import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DataAuditSnapshotCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceEndpoint?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceRecordId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sourceRecordType?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    payloadHash?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    rawPayload?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fetchedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;
}
