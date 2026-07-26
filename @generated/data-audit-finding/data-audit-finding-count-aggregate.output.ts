import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditFindingCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => Int, {nullable:false})
    profileId!: number;

    @Field(() => Int, {nullable:false})
    category!: number;

    @Field(() => Int, {nullable:false})
    severity!: number;

    @Field(() => Int, {nullable:false})
    status!: number;

    @Field(() => Int, {nullable:false})
    ruleCode!: number;

    @Field(() => Int, {nullable:false})
    title!: number;

    @Field(() => Int, {nullable:false})
    description!: number;

    @Field(() => Int, {nullable:false})
    fieldPath!: number;

    @Field(() => Int, {nullable:false})
    expectedValue!: number;

    @Field(() => Int, {nullable:false})
    actualValue!: number;

    @Field(() => Int, {nullable:false})
    evidence!: number;

    @Field(() => Int, {nullable:false})
    recommendation!: number;

    @Field(() => Int, {nullable:false})
    reviewedByUserId!: number;

    @Field(() => Int, {nullable:false})
    reviewedAt!: number;

    @Field(() => Int, {nullable:false})
    reviewNote!: number;

    @Field(() => Int, {nullable:false})
    createdAt!: number;

    @Field(() => Int, {nullable:false})
    updatedAt!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
