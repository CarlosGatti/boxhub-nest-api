import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DataAuditFindingCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    auditRunId?: true;

    @Field(() => Boolean, {nullable:true})
    profileId?: true;

    @Field(() => Boolean, {nullable:true})
    category?: true;

    @Field(() => Boolean, {nullable:true})
    severity?: true;

    @Field(() => Boolean, {nullable:true})
    status?: true;

    @Field(() => Boolean, {nullable:true})
    ruleCode?: true;

    @Field(() => Boolean, {nullable:true})
    title?: true;

    @Field(() => Boolean, {nullable:true})
    description?: true;

    @Field(() => Boolean, {nullable:true})
    fieldPath?: true;

    @Field(() => Boolean, {nullable:true})
    expectedValue?: true;

    @Field(() => Boolean, {nullable:true})
    actualValue?: true;

    @Field(() => Boolean, {nullable:true})
    evidence?: true;

    @Field(() => Boolean, {nullable:true})
    recommendation?: true;

    @Field(() => Boolean, {nullable:true})
    reviewedByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    reviewedAt?: true;

    @Field(() => Boolean, {nullable:true})
    reviewNote?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @Field(() => Boolean, {nullable:true})
    updatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
