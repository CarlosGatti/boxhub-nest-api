import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DataAuditSnapshotCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    auditRunId?: true;

    @Field(() => Boolean, {nullable:true})
    sourceEndpoint?: true;

    @Field(() => Boolean, {nullable:true})
    sourceRecordId?: true;

    @Field(() => Boolean, {nullable:true})
    sourceRecordType?: true;

    @Field(() => Boolean, {nullable:true})
    payloadHash?: true;

    @Field(() => Boolean, {nullable:true})
    rawPayload?: true;

    @Field(() => Boolean, {nullable:true})
    fetchedAt?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
