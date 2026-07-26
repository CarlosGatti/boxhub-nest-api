import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DataAuditRunCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    status?: true;

    @Field(() => Boolean, {nullable:true})
    source?: true;

    @Field(() => Boolean, {nullable:true})
    sourceBaseUrl?: true;

    @Field(() => Boolean, {nullable:true})
    startedAt?: true;

    @Field(() => Boolean, {nullable:true})
    completedAt?: true;

    @Field(() => Boolean, {nullable:true})
    failedAt?: true;

    @Field(() => Boolean, {nullable:true})
    requestedByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    requestCount?: true;

    @Field(() => Boolean, {nullable:true})
    profileCount?: true;

    @Field(() => Boolean, {nullable:true})
    agentCount?: true;

    @Field(() => Boolean, {nullable:true})
    lenderCount?: true;

    @Field(() => Boolean, {nullable:true})
    newProfileCount?: true;

    @Field(() => Boolean, {nullable:true})
    changedProfileCount?: true;

    @Field(() => Boolean, {nullable:true})
    removedProfileCount?: true;

    @Field(() => Boolean, {nullable:true})
    discrepancyCount?: true;

    @Field(() => Boolean, {nullable:true})
    exposureFindingCount?: true;

    @Field(() => Boolean, {nullable:true})
    schemaFieldCount?: true;

    @Field(() => Boolean, {nullable:true})
    errorMessage?: true;

    @Field(() => Boolean, {nullable:true})
    overviewMetrics?: true;

    @Field(() => Boolean, {nullable:true})
    contentInsights?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @Field(() => Boolean, {nullable:true})
    updatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
