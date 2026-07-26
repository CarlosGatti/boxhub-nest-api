import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DataAuditProfileSumAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    auditRunId?: number;

    @Field(() => Float, {nullable:true})
    yearsInBusiness?: number;

    @Field(() => Float, {nullable:true})
    yearsInArea?: number;

    @Field(() => Float, {nullable:true})
    contractsCompleted?: number;

    @Field(() => Int, {nullable:true})
    documentReferenceCount?: number;

    @Field(() => Float, {nullable:true})
    profileCompleteness?: number;
}
