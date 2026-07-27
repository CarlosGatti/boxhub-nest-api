import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DataAuditShareAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    auditRunId?: number;

    @Field(() => Float, {nullable:true})
    createdByUserId?: number;

    @Field(() => Float, {nullable:true})
    viewCount?: number;
}
