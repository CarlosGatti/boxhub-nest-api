import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DataAuditProfileAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    auditRunId?: number;

    @Field(() => Float, {nullable:true})
    yearsInBusiness?: number;

    @Field(() => Float, {nullable:true})
    yearsInArea?: number;

    @Field(() => Float, {nullable:true})
    contractsCompleted?: number;

    @Field(() => Float, {nullable:true})
    documentReferenceCount?: number;

    @Field(() => Float, {nullable:true})
    profileCompleteness?: number;
}
