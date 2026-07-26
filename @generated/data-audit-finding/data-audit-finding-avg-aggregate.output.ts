import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DataAuditFindingAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    auditRunId?: number;

    @Field(() => Float, {nullable:true})
    profileId?: number;

    @Field(() => Float, {nullable:true})
    reviewedByUserId?: number;
}
