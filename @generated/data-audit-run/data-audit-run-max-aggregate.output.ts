import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DataAuditRunStatus } from '../prisma/data-audit-run-status.enum';

@ObjectType()
export class DataAuditRunMaxAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => DataAuditRunStatus, {nullable:true})
    status?: keyof typeof DataAuditRunStatus;

    @Field(() => String, {nullable:true})
    source?: string;

    @Field(() => String, {nullable:true})
    sourceBaseUrl?: string;

    @Field(() => Date, {nullable:true})
    startedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    completedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    failedAt?: Date | string;

    @Field(() => Int, {nullable:true})
    requestedByUserId?: number;

    @Field(() => Int, {nullable:true})
    requestCount?: number;

    @Field(() => Int, {nullable:true})
    profileCount?: number;

    @Field(() => Int, {nullable:true})
    agentCount?: number;

    @Field(() => Int, {nullable:true})
    lenderCount?: number;

    @Field(() => Int, {nullable:true})
    newProfileCount?: number;

    @Field(() => Int, {nullable:true})
    changedProfileCount?: number;

    @Field(() => Int, {nullable:true})
    removedProfileCount?: number;

    @Field(() => Int, {nullable:true})
    discrepancyCount?: number;

    @Field(() => Int, {nullable:true})
    exposureFindingCount?: number;

    @Field(() => Int, {nullable:true})
    schemaFieldCount?: number;

    @Field(() => String, {nullable:true})
    errorMessage?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
