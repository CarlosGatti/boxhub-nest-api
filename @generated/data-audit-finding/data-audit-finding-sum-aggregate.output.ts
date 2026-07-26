import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditFindingSumAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    auditRunId?: number;

    @Field(() => Int, {nullable:true})
    profileId?: number;

    @Field(() => Int, {nullable:true})
    reviewedByUserId?: number;
}
