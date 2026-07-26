import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DataAuditRunSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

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
}
